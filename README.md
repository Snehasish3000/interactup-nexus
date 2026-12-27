# InteractUp Nexus — National Youth Leadership, Speaking & Innovation Platform

> Round 1: Website Reimagination Challenge  
> **Team:** Datathonist | **Entrant:** Snehasish Das (B.Tech CSE — AI & ML, GKCIET Malda)

Adaptive multi-stakeholder platform for **InteractUp** (`www.interactup.in`), supporting **Students & Builders**, **Colleges & Campuses**, **Brands & Partners**, and **Communities & Founders**.

## Key Capabilities
- **Quad-Lens Adaptive Interface (`?lens=students|colleges|brands|founders`)**: Dynamic role morphing, shareable deep-links, floating lens dock, and Daylight Ivory / Obsidian Night themes.
- **Spatial Youth Constellation (`src/components/NexusConstellation.tsx`)**: Interactive HTML5 Canvas orbital map across Indian metros, Tier-2/3 bridges, and global summit hubs.
- **Streak Arena Studio (`src/components/StreakArenaStudio.tsx`)**: Hexagonal frontier map, 1v1 territory transfer simulation, searchable leaderboard, and exact-ID certificate verification.
- **30-Second Speaker Booth & Live Audits (`src/components/SignatureLabsStrip.tsx`)**: Web Audio waveform visualizer, browser speech-to-text pacing/filler diagnostics, scorecard export, and pan-India audit tracks.
- **Programs, 9-Channel Portal & Live Formats (`src/components/ProgramsExplorer.tsx`)**: Filterable program dossiers, personal shortlist bookmarking, centralized channels, and session formats.
- **Single-File CMS Config (`src/data/nexusConfig.ts`)**: Centralized configuration for lenses, nodes, programs, channels, arena records, announcements, and committee directories.

## Local Setup
```bash
npm install
npm run dev      # Development server
npm run build    # Type-check and production build
npm run preview  # Preview production build