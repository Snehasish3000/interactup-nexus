"""
Generate Round 1 Submission Word Document (.docx) — Finalized v2
Competition: InteractUp Nexus National Hackathon — Round 1 (Website Reimagination Challenge)
Team: Datathonist | Entrant: Snehasish Das
"""

from pathlib import Path
from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor

# ============================================================================
# UPDATE THESE FOUR PUBLIC URLS RIGHT BEFORE GENERATING THE FINAL .DOCX
# ============================================================================
SUBMISSION_LINKS = {
    "live_website": "[PASTE_VERCEL_LIVE_URL]",
    "source_repo": "[PASTE_GITHUB_REPO_URL]",
    "drive_folder": "[PASTE_GOOGLE_DRIVE_FOLDER_URL]",
    "walkthrough_video": "[PASTE_WALKTHROUGH_VIDEO_URL]",
}

OUTPUT_FILENAME = "Datathonist_InteractUp_Nexus_R1_Submission.docx"

INK_DARK = RGBColor(11, 15, 25)        # #0B0F19
SLATE_BODY = RGBColor(51, 65, 85)      # #334155
MUTED_GRAY = RGBColor(100, 116, 139)   # #64748B
SAFFRON_ACCENT = RGBColor(255, 92, 27) # #FF5C1B
HEX_HEADER_BG = "0B0F19"
HEX_SUBHEADER_BG = "F7F5F0"
HEX_ACCENT_SOFT = "FFF4EE"
HEX_BORDER = "CBD5E1"


def set_cell_shading(cell, fill_hex: str) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tc_pr.append(shd)


def set_cell_margins(cell, top=100, bottom=100, left=140, right=140) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = OxmlElement("w:tcMar")
    for side, value in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")
        tc_mar.append(node)
    tc_pr.append(tc_mar)


def set_table_borders(table, border_hex: str = HEX_BORDER) -> None:
    tbl_pr = table._tbl.tblPr
    borders = parse_xml(
        f"""
        <w:tblBorders {nsdecls("w")}>
            <w:top w:val="single" w:sz="6" w:space="0" w:color="{border_hex}"/>
            <w:bottom w:val="single" w:sz="6" w:space="0" w:color="{border_hex}"/>
            <w:left w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>
            <w:right w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>
            <w:insideH w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>
            <w:insideV w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>
        </w:tblBorders>
        """
    )
    tbl_pr.append(borders)


def add_section_heading(doc: Document, number_tag: str, title: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(5)
    p.paragraph_format.keep_with_next = True

    p_pr = p._p.get_or_add_pPr()
    p_bdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="8" w:space="4" w:color="FF5C1B"/></w:pBdr>'
    )
    p_pr.append(p_bdr)

    tag_run = p.add_run(f"{number_tag}  ")
    tag_run.font.name = "Consolas"
    tag_run.font.size = Pt(10)
    tag_run.font.bold = True
    tag_run.font.color.rgb = SAFFRON_ACCENT

    title_run = p.add_run(title)
    title_run.font.name = "Calibri"
    title_run.font.size = Pt(13.5)
    title_run.font.bold = True
    title_run.font.color.rgb = INK_DARK


def add_body_paragraph(doc: Document, text: str, bold_prefix: str = "") -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.18

    if bold_prefix:
        b_run = p.add_run(bold_prefix)
        b_run.font.name = "Calibri"
        b_run.font.size = Pt(10.5)
        b_run.font.bold = True
        b_run.font.color.rgb = INK_DARK

    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(10.5)
    run.font.color.rgb = SLATE_BODY


def add_bullet(doc: Document, lead: str, text: str) -> None:
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_before = Pt(1.5)
    p.paragraph_format.space_after = Pt(3.5)
    p.paragraph_format.line_spacing = 1.15

    r1 = p.add_run(lead)
    r1.font.name = "Calibri"
    r1.font.size = Pt(10)
    r1.font.bold = True
    r1.font.color.rgb = INK_DARK

    r2 = p.add_run(text)
    r2.font.name = "Calibri"
    r2.font.size = Pt(10)
    r2.font.color.rgb = SLATE_BODY


def add_callout_box(doc: Document, heading: str, body: str) -> None:
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    cell = tbl.cell(0, 0)
    cell.width = Inches(6.95)
    set_cell_shading(cell, HEX_ACCENT_SOFT)
    set_cell_margins(cell, top=120, bottom=120, left=180, right=160)

    tc_pr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f"""
        <w:tcBorders {nsdecls("w")}>
            <w:top w:val="single" w:sz="4" w:space="0" w:color="FDBA74"/>
            <w:bottom w:val="single" w:sz="4" w:space="0" w:color="FDBA74"/>
            <w:left w:val="single" w:sz="24" w:space="0" w:color="FF5C1B"/>
            <w:right w:val="single" w:sz="4" w:space="0" w:color="FDBA74"/>
        </w:tcBorders>
        """
    )
    tc_pr.append(borders)

    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(3)
    h_run = p.add_run(heading)
    h_run.font.name = "Calibri"
    h_run.font.size = Pt(10.5)
    h_run.font.bold = True
    h_run.font.color.rgb = INK_DARK

    p2 = cell.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(0)
    p2.paragraph_format.line_spacing = 1.15
    b_run = p2.add_run(body)
    b_run.font.name = "Calibri"
    b_run.font.size = Pt(9.8)
    b_run.font.color.rgb = SLATE_BODY


def add_styled_table(
    doc: Document,
    headers: list[str],
    rows: list[list[str]],
    col_widths: list[float],
) -> None:
    table = doc.add_table(rows=len(rows) + 1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders(table)

    hdr_row = table.rows[0]
    for idx, text in enumerate(headers):
        cell = hdr_row.cells[idx]
        cell.width = Inches(col_widths[idx])
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        set_cell_shading(cell, HEX_HEADER_BG)
        set_cell_margins(cell, top=100, bottom=100, left=120, right=120)
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        run = p.add_run(text)
        run.font.name = "Calibri"
        run.font.size = Pt(9.5)
        run.font.bold = True
        run.font.color.rgb = RGBColor(255, 255, 255)

    for r_idx, row_data in enumerate(rows):
        row = table.rows[r_idx + 1]
        bg = HEX_SUBHEADER_BG if r_idx % 2 == 1 else "FFFFFF"
        for c_idx, val in enumerate(row_data):
            cell = row.cells[c_idx]
            cell.width = Inches(col_widths[c_idx])
            cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
            set_cell_shading(cell, bg)
            set_cell_margins(cell, top=90, bottom=90, left=120, right=120)
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.12
            run = p.add_run(val)
            run.font.name = "Consolas" if val.startswith("[PASTE_") or val.startswith("http") else "Calibri"
            run.font.size = Pt(9.2 if c_idx > 0 else 9.5)
            run.font.bold = c_idx == 0
            run.font.color.rgb = INK_DARK if c_idx == 0 else SLATE_BODY


def build_submission_doc(output_path: str = OUTPUT_FILENAME) -> Path:
    doc = Document()

    for section in doc.sections:
        section.top_margin = Inches(0.68)
        section.bottom_margin = Inches(0.68)
        section.left_margin = Inches(0.75)
        section.right_margin = Inches(0.75)

        footer = section.footer
        fp = footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        fr = fp.add_run(
            "InteractUp Nexus National Hackathon — Round 1 Submission | Team Datathonist (Snehasish Das)"
        )
        fr.font.name = "Calibri"
        fr.font.size = Pt(8.5)
        fr.font.color.rgb = MUTED_GRAY

    banner = doc.add_table(rows=1, cols=1)
    banner.alignment = WD_TABLE_ALIGNMENT.CENTER
    banner.autofit = False
    b_cell = banner.cell(0, 0)
    b_cell.width = Inches(6.95)
    set_cell_shading(b_cell, HEX_HEADER_BG)
    set_cell_margins(b_cell, top=180, bottom=180, left=200, right=200)

    bp1 = b_cell.paragraphs[0]
    bp1.paragraph_format.space_after = Pt(3)
    r_eyebrow = bp1.add_run("INTERACTUP NEXUS NATIONAL HACKATHON  ·  ROUND 1 SUBMISSION DOSSIER")
    r_eyebrow.font.name = "Consolas"
    r_eyebrow.font.size = Pt(9)
    r_eyebrow.font.bold = True
    r_eyebrow.font.color.rgb = SAFFRON_ACCENT

    bp2 = b_cell.add_paragraph()
    bp2.paragraph_format.space_before = Pt(0)
    bp2.paragraph_format.space_after = Pt(4)
    r_title = bp2.add_run("InteractUp Nexus — Adaptive National Youth Ecosystem Platform")
    r_title.font.name = "Calibri"
    r_title.font.size = Pt(18)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(255, 255, 255)

    bp3 = b_cell.add_paragraph()
    bp3.paragraph_format.space_before = Pt(0)
    bp3.paragraph_format.space_after = Pt(0)
    r_sub = bp3.add_run(
        "Website Reimagination Challenge (www.interactup.in)  |  Team Datathonist  |  December 27, 2026"
    )
    r_sub.font.name = "Calibri"
    r_sub.font.size = Pt(10)
    r_sub.font.color.rgb = RGBColor(203, 213, 225)

    doc.add_paragraph().paragraph_format.space_after = Pt(2)

    add_styled_table(
        doc,
        headers=["Submission Field", "Verified Participant Details"],
        rows=[
            ["Competition & Stage", "InteractUp Nexus National Hackathon — Round 1: Website Reimagination Challenge"],
            ["Team Name", "Datathonist (Solo Entrant)"],
            ["Participant Name", "Snehasish Das"],
            ["Academic Affiliation", "B.Tech in Computer Science & Engineering (AI & ML), GKCIET Malda"],
            ["Contact", "+91 7605894013  |  dassnehasish196@gmail.com"],
            ["Submission Date", "December 27, 2026"],
        ],
        col_widths=[2.1, 4.85],
    )

    add_section_heading(doc, "01", "Mandatory Submission Links (Publicly Accessible)")
    add_body_paragraph(
        doc,
        "All URLs below are configured for public evaluator access with zero login barriers.",
    )
    add_styled_table(
        doc,
        headers=["Deliverable", "Publicly Accessible Link", "Verification Notes"],
        rows=[
            [
                "Live Deployed Website",
                SUBMISSION_LINKS["live_website"],
                "Static production build; supports ?lens=students, colleges, brands, founders",
            ],
            [
                "Source Code Repository",
                SUBMISSION_LINKS["source_repo"],
                "Complete React 18 + TypeScript + Vite repository with README and CMS config",
            ],
            [
                "Google Drive Folder",
                SUBMISSION_LINKS["drive_folder"],
                "Contains walkthrough video, source archive backup, and submission dossier",
            ],
            [
                "Walkthrough Video",
                SUBMISSION_LINKS["walkthrough_video"],
                "2m 15s guided demonstration covering all 4 lenses, Streak Arena, labs & CMS",
            ],
        ],
        col_widths=[1.65, 3.1, 2.2],
    )

    add_section_heading(doc, "02", "Project Concept & Reimagination Thesis")
    add_body_paragraph(
        doc,
        "Auditing the existing www.interactup.in portal reveals a high-agency national NGO with rare real-world breadth: 6,000+ community members across 45+ campuses, weekend debates, a 30-Second Speaker Booth, Streak Arena block conquest and certificate verification, New Delhi University Immersion, Mind Nutrients peer teaching, Blueprint Syndicate, Weirdo Theatre Collective, Connect Circles, and pan-India live corporate audits (Mystery, Fixed Asset, and Stock Audits). Yet a single fixed sidebar layout forces students, Deans, corporate audit clients, and early founders through one generic funnel.",
    )
    add_body_paragraph(
        doc,
        "InteractUp Nexus reimagines the flagship as 'The Living Nexus' — an adaptive civic-tech portal that morphs its hero value proposition, color architecture, interactive utility engine, and deep-linkable URL around the visitor's exact role while elevating every authentic InteractUp vertical.",
        bold_prefix="Core Innovation — Quad-Lens Architecture: ",
    )
    add_callout_box(
        doc,
        "Why This Paradigm Goes Beyond a Visual Reskin",
        "Rather than delivering static dark-mode cards, InteractUp Nexus turns www.interactup.in into a live interactive utility suite for all four audiences: a 6-week Student Pathfinder, a dual-mode College MoU & New Delhi University Immersion Builder, a Pan-India Brand Audit Configurator, a Founder Launchpad Readiness Studio, a live 28-hex Streak Arena Frontier Map with 1v1 territory transfers and exact-ID HR verification, and an acoustic + speech-to-text 30-Second Speaker Booth.",
    )

    add_section_heading(doc, "03", "UI/UX Design Decisions & Standout Capabilities")
    add_body_paragraph(
        doc,
        "Visual Direction: Built on an Editorial Swiss-Grid system defaulting to Warm Ivory (#F7F5F0) and Deep Obsidian (#0B0F19) with tactile hairline borders, RGB-channel Tailwind alpha tokens, Space Grotesk display headings, Plus Jakarta Sans body copy, and JetBrains Mono telemetry. Visitors can toggle instantly into Obsidian Night Mode (#070A12), navigate from anywhere via a Floating Adaptive Lens Dock or Ctrl+K Command Palette, and share tailored audience URLs (?lens=colleges, ?lens=brands).",
    )

    add_styled_table(
        doc,
        headers=["Target Audience", "Dedicated Platform Capabilities", "Key Conversion & Utility Outcome"],
        rows=[
            [
                "Students & Young Professionals",
                "Student Opportunity Pathfinder, 30-Second Speaker Booth (Web Audio spectrum + browser Speech-to-Text WPM & filler counter + .TXT scorecard), 9-Channel Community Directory (including Weirdo Theatre & Connect Circles), shortlist bookmarks.",
                "Instant 6-week copyable roadmap, measurable speech warm-up, and direct WhatsApp/Form onboarding.",
            ],
            [
                "Colleges & Educational Institutions",
                "Dual-Mode Institutional Engine: Campus Chapter MoU Simulator + New Delhi University Immersion Builder (3/5/7-day day-by-day Pedagogy, Market Challenge & Culture schedule), plus ID-verified credential assurance.",
                "One-click Printable HTML/PDF Dean & Placement Cell Proposal and .TXT brief export.",
            ],
            [
                "Companies, Brands & Partners",
                "Brand Activation & Live Project Configurator + interactive Pan-India Audit Switchboard covering Mystery Audits, Fixed Asset Audits, Stock Audits, Youth Market Research, and Managed Case Leagues across 45+ cities.",
                "Structured deliverable matrix, QA checkpoints, and pre-populated Corporate Collaboration Brief.",
            ],
            [
                "Communities & Aspiring Founders",
                "Launchpad Readiness & Co-Host Studio with a 100-point audit, Blueprint Syndicate matching levers, localStorage draft persistence, and Live Experience Format breakdowns.",
                "Immediate readiness diagnosis, support-lever matching, and structured pitch or co-host submission.",
            ],
        ],
        col_widths=[1.45, 3.1, 2.4],
    )

    add_bullet(
        doc,
        "Interactive Streak Arena Frontier Map & Synchronized HR Verifier (StreakArenaStudio): ",
        "Brings InteractUp's signature Progressive Block Conquest to life with a 28-hex SVG landmass showing ownership frontiers and unclaimed coast, a live 'Simulate 1v1 Block Transfer' button, a searchable/sortable Conquest Leaderboard, and an exact-ID Certificate Verifier (e.g., IU-CERT-2026-0001) that immediately spotlights the verified holder's territory on the map.",
    )
    add_bullet(
        doc,
        "Interactive Spatial Youth Constellation (NexusConstellation): ",
        "Custom 60fps HTML5 Canvas 2.5D/3D orbital network plotting Indian metros, Tier-2/3 regional bridges (Malda, Bhubaneswar, Jaipur, Guwahati), and international youth summit nodes (Singapore, Dubai, London, Geneva) with drag-to-orbit rotation, track layers, and clickable engagement cards.",
    )
    add_bullet(
        doc,
        "Four-Way Ecosystem Bridge Matrix & Verified Community Voices: ",
        "Interactive stakeholder value-flow diagram paired with authentic member testimonials from InteractUp's Impact Report, Live Hub allocations, and National Core Committee governance.",
    )

    add_section_heading(doc, "04", "Real-World Deployment Readiness for www.interactup.in")
    add_body_paragraph(
        doc,
        "InteractUp Nexus was engineered specifically to deploy directly to www.interactup.in as a maintainable production flagship:",
    )
    add_bullet(
        doc,
        "Single-File Production CMS (src/data/nexusConfig.ts): ",
        "100% of organization copy, official WhatsApp and Google Form links, verified metrics, Streak Arena data, 9 community channels, announcements, National Core Committee tenures, and certificate records live inside one typed TypeScript file—editable in under 5 minutes or swappable to Supabase, Sanity, or Google Sheets API.",
    )
    add_bullet(
        doc,
        "Built-In CMS Handoff & Portal Upgrade Modal: ",
        "The footer includes a 'For InteractUp Team: CMS Ready' modal displaying the live schema inventory, a Before-vs-After Portal Upgrade Matrix, and a one-click JSON Config Snapshot exporter.",
    )
    add_bullet(
        doc,
        "Zero-Cost Edge Scalability & Campaign Deep-Linking: ",
        "Builds to a fast static bundle for Vercel, Netlify, or Cloudflare Pages (with vercel.json and _redirects), uses zero fragile third-party image CDNs, and enables targeted outreach links (?lens=colleges for Deans, ?lens=brands for corporate pitch decks).",
    )

    add_section_heading(doc, "05", "Technical Architecture & Development Approach")
    add_styled_table(
        doc,
        headers=["Architectural Layer", "Implementation Details"],
        rows=[
            [
                "Frontend Framework",
                "React 18 + TypeScript 5.6 (strict mode: noUnusedLocals & noUnusedParameters) + Vite 6 build pipeline.",
            ],
            [
                "RGB-Channel Theming",
                "Tailwind CSS 3.4 using space-separated RGB CSS custom properties (--bg-canvas-rgb, --lens-accent-rgb) enabling native Tailwind alpha modifiers across Daylight Ivory, Obsidian Night, and all 4 Lens accents.",
            ],
            [
                "Procedural Visuals",
                "Zero-bloat HTML5 2D Canvas spherical projection engine (NexusConstellation) + interactive hexagonal SVG landmass engine (StreakArenaStudio) + custom inline SVG BrandMark.",
            ],
            [
                "Web Audio & Speech APIs",
                "Web Audio API AnalyserNode spectrum visualizer paired with progressive Web Speech API real-time WPM/filler-word tracking and automatic silent cadence fallback.",
            ],
            [
                "Motion & Accessibility",
                "Framer Motion 11 (MotionConfig reducedMotion='user', LayoutGroup), semantic landmarks, Escape-to-close modals, Ctrl+K Command Palette, URLSearchParams lens sync, and localStorage persistence.",
            ],
            [
                "Responsive QA",
                "Verified layout geometry from 375px mobile to 1536px desktop with a persistent horizontal lens rail on smaller viewports and floating bottom dock on desktop.",
            ],
        ],
        col_widths=[1.85, 5.1],
    )

    add_section_heading(doc, "06", "Development Stack, Tools & AI Usage Disclosure")
    add_body_paragraph(
        doc,
        "In accordance with Round 1 Rules & Guidelines, all technologies, development tools, and AI workflows used to build InteractUp Nexus are disclosed transparently below.",
    )
    add_styled_table(
        doc,
        headers=["Category", "Tools & Technologies Used", "Specific Role & Human Ownership"],
        rows=[
            [
                "Core Engineering Stack",
                "React 18, TypeScript, Vite 6, Tailwind CSS, Framer Motion, Lucide Icons, HTML5 Canvas, SVG Hex Engine, Web Audio API, Web Speech API",
                "Architected, assembled, verified, and tested across desktop and mobile viewports by Snehasish Das.",
            ],
            [
                "Design & Visual Assets",
                "Custom inline SVG BrandMark, Editorial Swiss-Grid CSS architecture, Google Fonts (Space Grotesk, Plus Jakarta Sans, JetBrains Mono)",
                "Visual direction, Ivory/Obsidian dual palette, and Quad-Lens semantic hierarchy curated and refined by the participant.",
            ],
            [
                "Documentation & Automation",
                "Python 3, python-docx",
                "Automated generation of this executive-styled Round 1 submission dossier.",
            ],
            [
                "Version Control & Hosting",
                "Git, GitHub, Vercel (Static Edge Deployment), Google Drive",
                "Public repository hosting, production deployment verification, link testing, and walkthrough recording.",
            ],
            [
                "AI Assistance Disclosure",
                "Google Gemini (LLM Assistant)",
                "Used as an engineering collaborator to accelerate component scaffolding, Canvas/SVG geometry math, and documentation formatting. All product strategy, existing-site auditing of www.interactup.in, Quad-Lens UX design, Streak Arena mechanics, code integration, verification, and final deployment were directed and validated by Snehasish Das.",
            ],
        ],
        col_widths=[1.5, 2.35, 3.1],
    )

    out_path = Path(output_path).resolve()
    doc.save(str(out_path))
    return out_path


if __name__ == "__main__":
    saved = build_submission_doc()
    print(f"Generated Round 1 submission document: {saved}")
