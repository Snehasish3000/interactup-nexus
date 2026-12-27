import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Download,
  Mic,
  RefreshCw,
  Square,
} from 'lucide-react';
import { LIVE_PROJECT_TRACKS, SPEAKER_BOOTH_TOPICS } from '../data/nexusConfig';
import { InquiryContext } from '../types/nexus';

interface SignatureLabsStripProps {
  accentHex: string;
  onOpenInquiry: (ctx: InquiryContext) => void;
}

interface DiagnosticResult {
  paceBand: string;
  energyScore: number;
  wordCount: number;
  wpm: number | null;
  fillerCount: number;
  transcriptSnippet: string;
  clarityNote: string;
  durationSec: number;
  modeUsed: 'live-mic' | 'practice-sim';
}

interface BrowserSpeechEvent {
  results: {
    length: number;
    [index: number]: {
      [altIndex: number]: { transcript: string };
    };
  };
}

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: BrowserSpeechEvent) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const FILLER_REGEX = /\b(um+|uh+|er+|ah+|like|actually|basically|literally|you know|sort of)\b/gi;

export const SignatureLabsStrip: React.FC<SignatureLabsStripProps> = ({
  accentHex,
  onOpenInquiry,
}) => {
  const [topicIndex, setTopicIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [micMode, setMicMode] = useState<'idle' | 'live-mic' | 'practice-sim'>('idle');
  const [bars, setBars] = useState<number[]>(() => Array.from({ length: 28 }, () => 14));
  const [liveTranscript, setLiveTranscript] = useState('');
  const [diagnostic, setDiagnostic] = useState<DiagnosticResult | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const speechRef = useRef<BrowserSpeechRecognition | null>(null);
  const transcriptRef = useRef<string>('');
  const rafRef = useRef<number>(0);
  const energySamplesRef = useRef<number[]>([]);
  const startTimestampRef = useRef<number>(0);

  const stopAudioPipeline = useCallback(() => {
    window.cancelAnimationFrame(rafRef.current);
    if (speechRef.current) {
      try {
        speechRef.current.stop();
      } catch {
        // Ignore stop errors if recognition never started
      }
      speechRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopAudioPipeline();
    };
  }, [stopAudioPipeline]);

  const finishBoothSession = useCallback(
    (modeUsed: 'live-mic' | 'practice-sim') => {
      stopAudioPipeline();
      setIsRecording(false);

      const elapsed = Math.max(
        1,
        Math.min(30, Math.round((Date.now() - startTimestampRef.current) / 1000))
      );
      const samples = energySamplesRef.current;
      const avgEnergy =
        samples.length > 0
          ? samples.reduce((acc, v) => acc + v, 0) / samples.length
          : 48;

      const spoken = transcriptRef.current.trim();
      const words = spoken ? spoken.split(/\s+/).filter(Boolean) : [];
      const wordCount = words.length;
      const fillerMatches = spoken ? spoken.match(FILLER_REGEX) : null;
      const fillerCount = fillerMatches ? fillerMatches.length : 0;
      const wpm = wordCount >= 4 ? Math.round((wordCount / elapsed) * 60) : null;

      const fillerPenalty = Math.min(18, fillerCount * 3);
      const normalizedScore = Math.min(
        96,
        Math.max(58, Math.round(62 + avgEnergy * 0.42 - fillerPenalty))
      );

      let paceBand = elapsed >= 22 ? 'Composed Full-Arc Delivery' : 'Concise Sprint Delivery';
      if (wpm !== null) {
        if (wpm < 105) paceBand = `Measured Deliberate Pace (${wpm} WPM)`;
        else if (wpm <= 165) paceBand = `Executive Optimal Pace (${wpm} WPM)`;
        else paceBand = `High-Tempo Rapid Delivery (${wpm} WPM)`;
      }

      const clarityNote =
        modeUsed === 'live-mic'
          ? wordCount > 0
            ? fillerCount === 0
              ? 'Clean verbal structure with zero detected filler words. Ready for weekend parliamentary showcases.'
              : `Detected ${fillerCount} filler cue${fillerCount > 1 ? 's' : ''} ("um/uh/like"). Replace fillers with a deliberate 1-second breath pause.`
            : 'Live acoustic projection recorded. Speak close to the microphone in Chrome/Edge to enable live WPM and filler-word transcription.'
          : 'Silent cadence practice completed. Join InteractUp weekend active debates for live human speech coaching.';

      setDiagnostic({
        paceBand,
        energyScore: normalizedScore,
        wordCount,
        wpm,
        fillerCount,
        transcriptSnippet: spoken,
        clarityNote,
        durationSec: elapsed,
        modeUsed,
      });
      setBars(Array.from({ length: 28 }, () => 14));
    },
    [stopAudioPipeline]
  );

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  useEffect(() => {
    if (isRecording && secondsLeft === 0) {
      finishBoothSession(micMode === 'live-mic' ? 'live-mic' : 'practice-sim');
    }
  }, [isRecording, secondsLeft, micMode, finishBoothSession]);

  const startSpeakerChallenge = async () => {
    setDiagnostic(null);
    setLiveTranscript('');
    transcriptRef.current = '';
    setSecondsLeft(30);
    setTopicIndex((prev) => (prev + 1) % SPEAKER_BOOTH_TOPICS.length);
    energySamplesRef.current = [];
    startTimestampRef.current = Date.now();

    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);

        // Optional browser speech recognition for live filler-word & WPM diagnostics
        const speechWindow = window as unknown as {
          SpeechRecognition?: new () => BrowserSpeechRecognition;
          webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
        };
        const SpeechCtor = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
        if (SpeechCtor) {
          try {
            const recognition = new SpeechCtor();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-IN';
            recognition.onresult = (event: BrowserSpeechEvent) => {
              let full = '';
              for (let i = 0; i < event.results.length; i++) {
                full += event.results[i][0].transcript + ' ';
              }
              transcriptRef.current = full.trim();
              setLiveTranscript(full.trim());
            };
            recognition.onerror = () => undefined;
            recognition.start();
            speechRef.current = recognition;
          } catch {
            // Continue cleanly with acoustic-only waveform analysis
          }
        }

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        setMicMode('live-mic');
        setIsRecording(true);

        const tick = () => {
          analyser.getByteFrequencyData(dataArray);
          const nextBars: number[] = [];
          let frameSum = 0;
          for (let i = 0; i < 28; i++) {
            const val = dataArray[i % dataArray.length] || 0;
            frameSum += val;
            nextBars.push(Math.max(12, Math.min(100, Math.round((val / 255) * 100))));
          }
          energySamplesRef.current.push((frameSum / 28 / 255) * 100);
          setBars(nextBars);
          rafRef.current = window.requestAnimationFrame(tick);
        };
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }
    } catch {
      // Fallback cleanly to practice timer mode when microphone is unavailable or denied
    }

    setMicMode('practice-sim');
    setIsRecording(true);
    let phase = 0;
    const tickSim = () => {
      phase += 0.14;
      const nextBars = Array.from({ length: 28 }, (_, idx) => {
        const wave = Math.sin(phase + idx * 0.42) * 0.5 + 0.5;
        return Math.round(18 + wave * 64);
      });
      energySamplesRef.current.push(56);
      setBars(nextBars);
      rafRef.current = window.requestAnimationFrame(tickSim);
    };
    rafRef.current = window.requestAnimationFrame(tickSim);
  };

  const downloadScorecard = () => {
    if (!diagnostic) return;
    const report = [
      'INTERACTUP NEXUS — 30-SECOND SPEAKER BOOTH DIAGNOSTIC SCORECARD',
      `Prompt: "${SPEAKER_BOOTH_TOPICS[topicIndex]}"`,
      `Duration: ${diagnostic.durationSec}s (${diagnostic.modeUsed === 'live-mic' ? 'Live Mic' : 'Cadence Practice'})`,
      `Confidence Index: ${diagnostic.energyScore}/100`,
      `Pace Readout: ${diagnostic.paceBand}`,
      `Filler Words Detected: ${diagnostic.fillerCount}`,
      diagnostic.transcriptSnippet ? `\nCaptured Transcript:\n${diagnostic.transcriptSnippet}` : '',
      `\nCoaching Note:\n${diagnostic.clarityNote}`,
    ].join('\n');

    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'InteractUp_Speaker_Booth_Scorecard.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  /* ---------------- PAN-INDIA LIVE PROJECTS SWITCHBOARD ---------------- */
  const [activeTrackId, setActiveTrackId] = useState(LIVE_PROJECT_TRACKS[0].id);
  const activeTrack =
    LIVE_PROJECT_TRACKS.find((t) => t.id === activeTrackId) || LIVE_PROJECT_TRACKS[0];

  return (
    <section id="labs" className="border-b hairline bg-elevated/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="mb-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-subtle">
            03 · Signature Flagship Labs (Voice Diagnostics &amp; Pan-India Execution)
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Conquer stage fear in 30 seconds, then inspect real corporate field tracks.
          </h2>
        </div>

        {/* 30-Second Speaker Booth — Full-Width Precision Studio */}
        <div className="rounded-3xl border hairline bg-surface p-6 sm:p-7 shadow-architect">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider lens-badge">
                    <Mic className="h-3 w-3" />
                    30-Second Speaker Booth · Web Audio + Speech Diagnostics
                  </span>
                  <span className="font-mono text-xs font-bold text-ink">
                    {isRecording
                      ? `LIVE · 00:${String(secondsLeft).padStart(2, '0')}`
                      : 'READY · 30s'}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                  Stage Anxiety Diagnostic Studio
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted">
                  Draw a spontaneous topic, speak for 30 seconds with live acoustic waveform
                  visualization and browser speech-to-text filler/WPM tracking (or silent cadence
                  practice if mic is unavailable).
                </p>

                <div className="mt-4 rounded-2xl border hairline bg-canvas p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                      Impromptu Prompt #{topicIndex + 1}
                    </span>
                    <button
                      type="button"
                      disabled={isRecording}
                      onClick={() =>
                        setTopicIndex((prev) => (prev + 1) % SPEAKER_BOOTH_TOPICS.length)
                      }
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-muted hover:text-ink disabled:opacity-40"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Shuffle Topic
                    </button>
                  </div>
                  <p className="mt-1.5 font-display text-base sm:text-lg font-semibold text-ink leading-snug">
                    “{SPEAKER_BOOTH_TOPICS[topicIndex]}”
                  </p>
                </div>

                <div className="mt-4 flex h-16 items-end justify-between gap-1 rounded-2xl border hairline bg-canvas px-4 py-3">
                  {bars.map((heightPct, idx) => (
                    <span
                      key={idx}
                      className="w-full rounded-full transition-all duration-75"
                      style={{
                        height: `${heightPct}%`,
                        backgroundColor: isRecording ? accentHex : 'var(--border-strong)',
                        opacity: isRecording ? 0.92 : 0.42,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {!isRecording ? (
                  <button
                    type="button"
                    onClick={startSpeakerChallenge}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: accentHex }}
                  >
                    <Mic className="h-3.5 w-3.5" />
                    <span>Start 30s Challenge</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      finishBoothSession(micMode === 'live-mic' ? 'live-mic' : 'practice-sim')
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-canvas"
                  >
                    <Square className="h-3.5 w-3.5" />
                    <span>Finish &amp; Diagnose</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry({
                      lens: 'students',
                      subject: 'Weekend Active Debates & Certified Showcases',
                      prefilledNotes: `Completed 30-Second Speaker Booth warm-up on topic: "${SPEAKER_BOOTH_TOPICS[topicIndex]}". Requesting slot in upcoming weekend active debates.`,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-xl border hairline-strong bg-canvas px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
                >
                  <span>Join Weekend Live Debates</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Panel: Live Transcript & Diagnostic Scorecard */}
            <div className="lg:col-span-5 rounded-2xl border hairline bg-canvas p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
                  Live Speech Telemetry &amp; Scorecard
                </span>
                {diagnostic && (
                  <button
                    type="button"
                    onClick={downloadScorecard}
                    className="inline-flex items-center gap-1 rounded-lg border hairline bg-surface px-2 py-1 font-mono text-[10px] font-semibold text-ink hover:hairline-strong"
                  >
                    <Download className="h-3 w-3" />
                    <span>Export .TXT</span>
                  </button>
                )}
              </div>

              {isRecording ? (
                <div className="space-y-3">
                  <div className="rounded-xl border hairline bg-surface p-3.5 text-xs text-muted min-h-[112px]">
                    <span className="block font-mono text-[10px] uppercase text-subtle mb-1">
                      {micMode === 'live-mic'
                        ? 'Live Transcript Stream (If Browser Supports Speech API)'
                        : 'Silent Cadence Practice Mode'}
                    </span>
                    <p className="text-ink leading-relaxed">
                      {liveTranscript ||
                        (micMode === 'live-mic'
                          ? 'Listening to vocal frequency… keep speaking clearly for 30 seconds.'
                          : 'Structure your 30s response: 1. Core Thesis (8s) → 2. Concrete Example (14s) → 3. Closing Takeaway (8s).')}
                    </p>
                  </div>
                </div>
              ) : diagnostic ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl border hairline bg-surface p-3">
                      <span className="font-mono text-[9px] uppercase text-subtle">Confidence</span>
                      <div
                        className="mt-0.5 font-display text-xl font-bold"
                        style={{ color: accentHex }}
                      >
                        {diagnostic.energyScore}/100
                      </div>
                    </div>
                    <div className="rounded-xl border hairline bg-surface p-3">
                      <span className="font-mono text-[9px] uppercase text-subtle">Speed</span>
                      <div className="mt-0.5 font-display text-xl font-bold text-ink">
                        {diagnostic.wpm !== null ? `${diagnostic.wpm}` : `${diagnostic.durationSec}s`}
                      </div>
                      <span className="font-mono text-[9px] text-subtle">
                        {diagnostic.wpm !== null ? 'WPM' : 'Elapsed'}
                      </span>
                    </div>
                    <div className="rounded-xl border hairline bg-surface p-3">
                      <span className="font-mono text-[9px] uppercase text-subtle">Fillers</span>
                      <div className="mt-0.5 font-display text-xl font-bold text-ink">
                        {diagnostic.fillerCount}
                      </div>
                      <span className="font-mono text-[9px] text-subtle">um/uh/like</span>
                    </div>
                  </div>

                  <div className="rounded-xl border hairline bg-surface p-3.5">
                    <div className="text-xs font-bold text-ink">{diagnostic.paceBand}</div>
                    <p className="mt-1 text-xs text-muted leading-relaxed">
                      {diagnostic.clarityNote}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border hairline bg-surface p-4 text-xs text-muted leading-relaxed space-y-2">
                  <p className="font-semibold text-ink">How the 30-Second Diagnostic works:</p>
                  <p>1. Click <strong>Start 30s Challenge</strong> to draw a fresh Gen-Z or leadership prompt.</p>
                  <p>2. Speak naturally while the acoustic waveform monitors vocal steadiness and browser speech diagnostics count filler cues.</p>
                  <p>3. Export your scorecard or step straight into InteractUp’s free weekend debate rooms.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Pan-India Live Projects & Field Audits Explorer */}
        <div className="rounded-3xl border hairline bg-surface p-6 shadow-architect">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 border-b hairline">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-subtle">
                <Briefcase className="h-3.5 w-3.5" style={{ color: accentHex }} />
                Hands-On Live Projects Beyond Textbooks · 45+ Cities
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                Pan-India Corporate Audits &amp; Field Execution Tracks
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenInquiry({
                  lens: 'brands',
                  subject: `Live Project Inquiry — ${activeTrack.title}`,
                  prefilledNotes: `Exploring InteractUp pan-India execution track: ${activeTrack.title} (${activeTrack.scope}).`,
                })
              }
              className="self-start md:self-auto inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
              style={{ backgroundColor: accentHex }}
            >
              <span>Collaborate on {activeTrack.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {LIVE_PROJECT_TRACKS.map((track) => {
                const selected = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setActiveTrackId(track.id)}
                    className={`rounded-xl border p-3.5 text-left transition-all ${
                      selected
                        ? 'bg-canvas shadow-sm'
                        : 'bg-surface hairline hover:bg-canvas/70'
                    }`}
                    style={selected ? { borderColor: accentHex } : undefined}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-ink">
                        {track.title}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-subtle">
                        {track.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted line-clamp-1">{track.scope}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-2xl border hairline bg-canvas p-5 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold lens-badge">
                    {activeTrack.tag}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-subtle">
                    Pan-India Multidisciplinary Cohort
                  </span>
                </div>

                <h4 className="mt-3 font-display text-2xl font-bold text-ink">
                  {activeTrack.title}
                </h4>
                <p className="mt-2 text-sm text-muted leading-relaxed">{activeTrack.description}</p>

                <div className="mt-5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Standard Deliverables
                  </span>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {activeTrack.deliverables.map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border hairline bg-surface p-3 text-xs font-medium text-ink"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t hairline">
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  Active Execution Footprint
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeTrack.citiesCovered.map((city) => (
                    <span
                      key={city}
                      className="rounded-md border hairline bg-surface px-2.5 py-1 font-mono text-[10px] text-ink"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
