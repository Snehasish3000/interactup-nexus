# InteractUp Nexus — National Youth Leadership, Speaking & Innovation Platform

> **InteractUp Nexus National Hackathon — Round 1: Website Reimagination Challenge**  
> **Team:** Datathonist | **Entrant:** Snehasish Das (B.Tech CSE — AI & ML, GKCIET Malda)

---

## Live Submission Links

| Resource | Public URL |
| :--- | :--- |
| **Live Deployed Website** | `[PASTE_VERCEL_LIVE_URL]` |
| **Source Code Repository** | `[PASTE_GITHUB_REPO_URL]` |
| **Walkthrough Video (2m 15s)** | `[PASTE_WALKTHROUGH_VIDEO_URL]` |
| **Google Drive Submission Folder** | `[PASTE_GOOGLE_DRIVE_FOLDER_URL]` |

---

## Reimagination Thesis: "The Living Nexus"

**InteractUp Nexus** transforms `www.interactup.in` from a static sidebar portal into an **Adaptive Multi-Stakeholder Civic-Tech Flagship** preserving 100% of InteractUp's real identity (`6,000+` members, `45+` campuses, `120+` showcases, `15,000+` peer connections, Streak Arena, 30-Second Speaker Booth, New Delhi University Immersion, Mind Nutrients, Blueprint Syndicate, Weirdo Theatre Collective, Connect Circles, and Pan-India Corporate Audits).

### Architectural Highlights
- **Quad-Lens Adaptive Interface + Floating Lens Dock:** Real-time role morphing (`Students`, `Colleges`, `Brands`, `Founders`) synced with shareable campaign deep-links (`?lens=colleges`, `?lens=brands`, etc.) and RGB-channel Tailwind alpha theming (Daylight Ivory + Obsidian Night).
- **Interactive Spatial Youth Constellation (`NexusConstellation.tsx`):** Custom 60fps HTML5 Canvas 2.5D/3D orbital map plotting Indian metros, Tier-2/3 bridges (Malda, Bhubaneswar, Jaipur, Guwahati), and global summit nodes (Singapore, Dubai, London, Geneva).
- **Interactive Streak Arena Frontier Map + Conquest Leaderboard + HR Verifier (`StreakArenaStudio.tsx`):** Procedural 28-hex SVG landmass showing ownership frontiers and unclaimed coast, live **Simulate 1v1 Block Transfer** engine, searchable/sortable leaderboard, and exact-ID Recruiter Certificate Verifier synced to map highlights.
- **30-Second Speaker Booth with Acoustic & Speech Diagnostics (`SignatureLabsStrip.tsx`):** Web Audio API live frequency spectrum + progressive Web Speech API transcript, WPM calculation, filler-word counter (`um/uh/like`), downloadable `.TXT` scorecard, and automatic silent cadence fallback.
- **4 Working Stakeholder Utility Engines (`StakeholderWorkspace.tsx`):** Student Pathfinder, dual-mode College MoU & New Delhi University Immersion Builder (3/5/7-day itinerary + printable Dean brief), Brand Field Audit Configurator, and Founder Launchpad Readiness Studio.
- **Flagship Catalog + 9-Channel Community Portal + Live Session Formats (`ProgramsExplorer.tsx`):** Filterable programs with shortlist bookmarking, all 9 centralized community channels, and minute-by-minute session breakdowns.
- **Single-File Production CMS (`src/data/nexusConfig.ts`) + Handoff Modal (`CmsSchemaModal.tsx`):** 5-minute content updates, Portal Upgrade Matrix, and JSON config snapshot export.

---

## Local Setup & Production Build

```bash
npm install
npm run dev      # Local dev server (http://localhost:5173)
npm run build    # Strict TypeScript check + production build
npm run preview  # Serve production build locally
```

## Rebuild Submission Word Document (.docx)

```bash
pip install python-docx
python scripts/generate_submission_docx.py
```
