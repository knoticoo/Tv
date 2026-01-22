# webOS IPTV App (2026) — Spec + Roadmap + Starter

This repo will become a **webOS TV IPTV player** with a modern 10‑foot UI, fast channel zapping, robust HLS playback, and EPG-first browsing.

## One-page spec (MVP-first)

### Product goals
- **Instant to use**: import a playlist and start watching within 60 seconds.
- **Remote-first**: reliable focus, predictable Back behavior, fast lists/grids.
- **Resilient playback**: recover from stalls, retries, clear errors, diagnostics.
- **EPG-first**: fast “Now/Next”, responsive EPG grid, play from EPG.

### Non-goals (for publishability)
- No bundled/pirated content.
- No scraping or “free IPTV” catalogs.
- User provides their own sources (M3U/M3U8 + XMLTV; Xtream later).

### Data sources (Phase 1–4)
- **M3U/M3U8 playlists**: channels + groups, optional logos.
- **XMLTV**: program guide mapping by channel id/name.
- **(Phase 3+) Xtream Codes API**: optional add-on provider.

### Core screens (navigation map)

**Global rules**
- **Back**: close overlays → go back one screen → exit app from Home.
- **OK**: primary action (play/select/open).
- **Long-press OK**: open context actions.
- **Channel +/-** (if available): next/previous channel while in Player.
- **0–9**: numeric channel jump overlay (Player + Channel List).

**Screens**
- **Home**
  - Entry points: Live TV, EPG, Favorites, Settings
- **Live TV (Channel List)**
  - Group selector (left) + virtualized channel list (right)
  - Search, Favorites toggle, Recent section
  - OK plays selected channel (goes to Player)
- **Player**
  - Video + minimal overlay (channel name, now/next, progress if VOD later)
  - Quick actions: audio track, subtitles, aspect/zoom, add/remove favorite
  - Error + recovery UI (retry / switch source later)
- **EPG**
  - Now/Next list and **EPG Grid v1** (day/time navigation)
  - OK: play channel; later: reminders
- **Favorites**
- **Settings**
  - Sources (playlist + epg), Playback, Parental PIN, UI, About/Diagnostics
- **Diagnostics**
  - Stream info, buffering/error history, export logs (v2)

### MVP feature checklist (ship first)
- Playlist import: **URL + paste**, validation, persistence
- Channel list: groups, favorites, recent, search
- Player: HLS playback (native first), errors + retries + stall recovery (v1)
- EPG: XMLTV ingest + caching + Now/Next + EPG Grid v1
- Parental controls v1: PIN lock + hide/lock groups
- Diagnostics v1: basic playback info + last error

### Architecture (modular)
- **Providers**: `M3UProvider`, `XmlTvProvider` (later `XtreamProvider`)
- **Domain models**: `Channel`, `ChannelGroup`, `Program`, `SourceConfig`, `Profile`
- **Services**:
  - `PlaybackService` (load/play/switch/recover/metrics)
  - `EpgService` (fetch/parse/cache/query)
  - `StorageService` (IndexedDB wrapper + migrations)
- **UI**: 10‑foot components + focus management + overlay system

### Performance principles
- Virtualize long lists/grids.
- Parse large M3U/XMLTV off the main thread (Worker) where feasible.
- Cache aggressively (ETag/Last-Modified when available; otherwise TTL).

## Repo structure (planned)
```
src/
  app/                 # app shell, routing, global providers
  features/
    live/              # channel list, groups, search
    player/            # playback screen + overlays
    epg/               # epg grid, now/next, epg querying
    favorites/
    settings/
    diagnostics/
  core/
    models/            # domain types
    providers/         # M3U/XMLTV/Xtream adapters
    services/          # playback, epg, storage
    utils/
  ui/                  # 10-foot UI primitives (focusable, list, dialogs)
public/
  appinfo.json         # webOS metadata
```

## Dev (will be filled after scaffold lands)
- Install: `npm install`
- Run: `npm run dev`
- Build: `npm run build`
 
## UI framework choice
This project uses **Enact Sandstone** (LG webOS-friendly 10‑foot UI) with **Spotlight** for remote focus/navigation.

## Roadmap (high level)
- **Phase 1**: foundation (project + focus + storage)
- **Phase 2**: playback MVP (import + channel list + player)
- **Phase 3**: EPG MVP (XMLTV + grid)
- **Phase 4**: pro features (favorites/recent/numeric zap/PIN)
- **Phase 5**: differentiators (failover, per-channel prefs, profiles, backup)