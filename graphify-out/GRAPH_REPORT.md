# Graph Report - undangan_tasia_arlen_full revisi  (2026-12-29)

## Corpus Check
- Corpus is ~6,478 words - fits in a single context window. You may not need a graph.

## Summary
- 58 nodes · 62 edges · 11 communities (3 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Audio & Countdown Logic
- Audio & Countdown Logic
- Audio & Countdown Logic
- Project Module 4

## God Nodes (most connected - your core abstractions)
1. `playMusic()` - 4 edges
2. `isMusicPlaying()` - 3 edges
3. `syncMusicToggle()` - 3 edges
4. `requestInvitationMusic()` - 3 edges
5. `seekToMusicStart()` - 2 edges
6. `fetchWithTimeout()` - 2 edges
7. `loadMessages()` - 2 edges
8. `Code.gs (Google Apps Script RSVP backend)` - 2 edges
9. `opening` - 1 edges
10. `mainContent` - 1 edges

## Surprising Connections (you probably didn't know these)
- `undangan_tasia_arlen/index.html (duplicate copy)` --duplicate_of--> `index.html (root)`  [EXTRACTED]
  undangan_tasia_arlen/index.html → index.html

## Import Cycles
- None detected.

## Communities (11 total, 8 thin omitted)

### Community 0 - "Audio & Countdown Logic"
Cohesion: 0.07
Nodes (23): backToTop, copyAddress, guestbookCount, guestbookDialog, guestbookMessages, guestbookSummary, mainContent, music (+15 more)

### Community 2 - "Audio & Countdown Logic"
Cohesion: 0.29
Nodes (3): Code.gs (Google Apps Script RSVP backend), index.html (root), undangan_tasia_arlen/index.html (duplicate copy)

### Community 3 - "Audio & Countdown Logic"
Cohesion: 0.50
Nodes (5): isMusicPlaying(), playMusic(), requestInvitationMusic(), seekToMusicStart(), syncMusicToggle()

## Knowledge Gaps
- **24 isolated node(s):** `opening`, `mainContent`, `music`, `musicToggle`, `revealTargets` (+19 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 45 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html (root)` connect `Audio & Countdown Logic` to `Audio & Countdown Logic`, `Styling & Media Assets`?**
  _High betweenness centrality (0.208) - this node is a cross-community bridge._
- **What connects `opening`, `mainContent`, `music` to the rest of the system?**
  _24 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Audio & Countdown Logic` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Why does `playMusic()` connect `Audio & Countdown Logic` to `Audio & Countdown Logic`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Why does `isMusicPlaying()` connect `Audio & Countdown Logic` to `Audio & Countdown Logic`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._