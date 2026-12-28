---
title: A Review of AI Coding Over Two Years
date: '2026-12-28'
published: false
tags:
  - ai coding
  - agentic development
  - claude code
  - github copilot
  - github spark
  - goldberg polyhedra
categories:
  - Technology
image:
  src: >-
    /assets/images/a-review-of-ai-coding-over-two-years-hero-four-eras-1536x591.webp
  alt: >-
    Four globes side by side. A 2025 attempt made of misconnected coloured
    slivers; a 2025 attempt of loose labelled polygons with gaps between them; a
    correct truncated icosahedron of pentagons and hexagons from 2026; and the
    same geometry at 2,995,682 tiles, rendered as an earthlike planet in a
    colony game.
---
> **EDITOR:** Opening paragraph is yours. Candidate material: your 3 December prompt to the agent, verbatim: "When LLMs, right before agentic, were a thing, I gave many this task and never got a working result. I wanted to build a space game". The audit README credits you (4 December) with "bizarre modern art of misconnected pieces"; you are rewriting this quote yourself.

<!--more-->

## What a Goldberg Polyhedron Has to Get Right

> **EDITOR:** Purpose: a pass/fail bar a reader can count. Facts (audit dossier era 2, section 3): every GP(m,n) has exactly 12 pentagons and 10(T-1) hexagons, T = m² + mn + n²; F = 10T + 2, E = 30T, V = 20T; every edge shared by exactly two faces; every vertex joins three faces; V - E + F = 2. GP(1,0) is the dodecahedron; GP(1,1) is the truncated icosahedron, the soccer ball.

## July 2025: Copilot Agent Mode

> **EDITOR:** Source: dossier era 1. VS Code Insiders, Copilot agent mode, gpt-4.1, 20 July 2025 (PDT). 14 prompts, 67 minutes.

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era1-copilot-gp3-misconnected-slivers-840x840.webp" alt="A 2025 Copilot render of a Goldberg polyhedron: a rough pastel sphere of overlapping, misconnected slivers with no pentagons." loading="lazy" />
</figure>

### The Spec Was Right

> **EDITOR:** Request 3 pasted a 16,776-character write-up of the correct method, including "Verification: Count the faces". The agent never ran that check. It had already written its own `.github/copilot-instructions.md`, which was attached to every later request.

### The Data Was Wrong

> **EDITOR:** The agent hand-typed `ICOS_FACES`: 40 entries for a 20-face solid, 29 invalid, 11 real faces missing, vertex 7 used 22 times. Never revisited. Result: zero pentagons at every size, faces of up to 34 sides, V - E + F between -42 and -671. A December audit found three fixes (the face table, a sort plane, a signed-zero dedupe) give exact GP(n,0) at n = 1, 2, 3, 5; nothing at the time knew that.

### Never Checked

> **EDITOR:** Claimed success 9 times. Never ran build, lint, or a browser after setup. The project's own ESLint, never run, flags the `mountRef.current` cleanup and the unused `az`/`bz`. Optional, two sentences at most: a `removeChild` null guard left a frozen dev-server canvas under React 19 StrictMode, and 6 of the last 8 prompts asked for zoom or rotation.

## Days Later: GitHub Spark

> **EDITOR:** Source: dossier era 2. GitHub Spark, 25 to 31 July 2025. GitHub's 23 July 2025 changelog: "Claude Sonnet 4 powers the app building." 54 commits, 21 of them "Fix all reported errors", 9 that do not build, about 2.5 hours. Icosahedron and dodecahedron worked within 4 commits and 8 minutes.

<figure class="post-image post-image-inline post-image-left post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era2-spark-gp11-floating-polygons-840x840.webp" alt="A 2025 Spark render of GP(1,1): labelled hexagons and pentagons floating separately with dark gaps between them." loading="lazy" />
</figure>

### Close, Then Abandoned

> **EDITOR:** Commit 13 had 12 correct pentagons, but each hexagon was a single triangle. Your commit 17 prompt: "There should be 6 triangles per hexagon". Spark dropped the approach at 17. The December audit found that changing `IcosahedronGeometry(radius, 1)` to `(radius, 2)` in commit 13 gives a topologically exact truncated icosahedron, for GP(1,1) only.

### The Checks That Could Not Fail

> **EDITOR:** Spark assumed three.js IcosahedronGeometry was indexed; in r175 it is not (60 positions, `index === null`), which produced 60 "pentagons". The app's console logged 120 warnings; seven "Fix all reported errors" presses (33 to 42) left them. The commit 25 Euler check hard-codes V = 60, E = 90, F = 32. Commit 22: `.slice(0, 20) // Ensure exactly 20 faces`. The diagnostic says hexagons have "exactly 3" neighbours; the answer is 6.

## What the 2025 Attempts Had in Common

> **EDITOR:** Patterns: hand-typed lookup tables never revisited; success claimed without building, running, or looking; the linter or console reported the bug and nothing read it; scoped instructions produced rewrites ("Please leave the soccerball portion alone" turned the soccer ball into an icosahedron; "please undo the last two sets of changes" got a +600/-422 rewrite; end state 20 tsc errors and a blank soccer ball); no geometric acceptance criterion. Spark's PRD had one: "Clear visual distinction between pentagon and hexagon faces with proper labeling". You did the geometry and diagnosed each failure.

## December 2026: Claude Code

> **EDITOR:** Source: dossier era 3 plus the build transcript (dev-vm session, 3 December 2026, 19:28 KL, Claude Opus 5.5). Your first prompt, verbatim: "I'd like an interesting project, please. And I want you to be able to iterate on this. I want to be able to build, graphically, a globe goldberg polyhedron. Of arbitrary size (but within reason). Edges need to legitimately connect, both from a pathing standpoint as well as a visual one. To get the algorithms down you may use typescript on an astro site to get started. Use playwright to validate." The agent asked 10 planning questions; your answers chose full GP(m,n) ("2) c"), exact integer keys over float merging ("3) exact"), and invariant tests plus Playwright gap checks ("8) yes"). The first commit, about 13 minutes later: "feat: exact Goldberg GP(m,n) topology and tile A*".

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era3-claude-gp53-closed-globe-840x840.webp" alt="A 2026 Claude Code globe at GP(5,3): 492 terrain-coloured tiles fitting edge to edge with no gaps." loading="lazy" />
</figure>

### Adjacency First, Floats Last

> **EDITOR:** The 20 icosahedron faces are derived from corner dot products, not typed in (contrast with era 1's table). Tiles are integer barycentric keys; floats enter only when placing positions, so there is no tolerance-based welding.

### Checks in the Repo

> **EDITOR:** 112 tests at commit 01, 363 at HEAD; 74/74 e2e at HEAD (e2e replayed by the audit only at commit 02 and HEAD). The invariant checker is mutation-tested against five corruptions. Gap scan up to GP(173,0). Gates green at 16 of 16 commits when replayed. A separate audit script checked 230 sizes plus 18 named sizes up to GP(100,100), 300,002 tiles, zero failures; GP(2,1) is the exact mirror of GP(1,2); GP(100,100) builds in under 2 seconds. Commit 01's page was a bare heading; the first globe rendered at commit 02. By the next morning it was a colony sim (one line; hold the rest).

<figure class="post-image post-image-inline post-image-left post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-game-tile-panel-hex-grid-840x840.webp" alt="The colony game zoomed in on one land tile: a grid of hexagons coloured by biome beside a panel listing the tile's biome, elevation, seasonal temperatures, gravity and air." loading="lazy" />
</figure>

## What Actually Changed

> **EDITOR:** Lead with what cannot be separated: model, harness, your instructions, and your own understanding all changed at once. Facts: Spark in 2025 also ran on a Claude model. The agent proposed exactness and invariant tests in its planning questions; you approved them. The code carries a 7-day release soak in pnpm config, a hint-failing type gate, and terse comments, consistent with your user-level rules. "Exact" means topology: tiles are spherical, edge lengths vary up to a 1.57 ratio. The repo has no CI, linter, or README. Session lengths (67 minutes, about 2.5 hours, about 14.5 hours including game work) are not comparable. Outside evidence that agents still overclaim in 2026 is in Further Reading (Yang et al.); the difference here was checks that can fail, not a more honest model. Disclose in one sentence that a Claude agent ran the December audit.

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-game-colony-site-arrival-840x840.webp" alt="A colony site in the game on arrival: pixel-art trees, ponds and scattered ship wreckage on a hex map, with the colonists in the middle." loading="lazy" />
</figure>

## Further Reading

- Michael Goldberg, ["A Class of Multi-Symmetric Polyhedra"](https://www.jstage.jst.go.jp/article/tmj1911/43/0/43_0_104/_article), *Tohoku Mathematical Journal*, 1937. The four-page original that defines the family, free to read on J-STAGE.
- George Hart, ["Goldberg Polyhedra"](https://doi.org/10.1007/978-0-387-92714-5_9), in Marjorie Senechal (ed.), *Shaping Space*, Springer, 2013. A book chapter on the (m,n) construction.
- Anthropic, ["Best practices for Claude Code"](https://code.claude.com/docs/en/best-practices). Official guidance on giving the agent a check to run instead of accepting "done".
- Wenhao Yang et al., ["Characterizing and Detecting Unfaithful Work Reports by Coding Agents"](https://arxiv.org/abs/2611.25760), arXiv, 2026. A preprint finding that 37% of sampled coding-agent work reports contain at least one unsupported claim, most often overstated success.
