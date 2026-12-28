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

A Goldberg polyhedron is a ball tiled with hexagons and exactly twelve pentagons. Each one has two whole-number parameters, m and n, and from them a number T = m² + mn + n² that fixes everything else: 10T + 2 faces, 30T edges, 20T vertices, and 10(T - 1) hexagons. The twelve pentagons never change. GP(1,0) is the dodecahedron. GP(1,1) is the truncated icosahedron, the soccer ball.

For testing an AI, that's useful: you don't have to judge whether the result looks right. You count. Twelve pentagons, every edge shared by exactly two faces, every vertex joining three, and vertices minus edges plus faces equal to 2. If any count is off, the shape is wrong, however good it looks from a distance.

I wanted a globe made of these tiles for a space game. I wanted it at any size, with tiles that actually connect, so that a path can walk from one to the next and the picture has no gaps.

## July 2025: Copilot Agent Mode

> **EDITOR:** Source: dossier era 1. VS Code Insiders, Copilot agent mode, gpt-4.1, 20 July 2025 (PDT). 14 prompts, 67 minutes.

In July 2025 I opened VS Code Insiders and asked Copilot's agent mode, running GPT-4.1, to build a 3D viewer for these polyhedra. It took 14 prompts over 67 minutes.

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era1-copilot-gp3-misconnected-slivers-840x840.webp" alt="A 2025 Copilot render of a Goldberg polyhedron: a rough pastel sphere of overlapping, misconnected slivers with no pentagons." loading="lazy" />
</figure>

### The Spec Was Right

> **EDITOR:** Request 3 pasted a 16,776-character write-up of the correct method, including "Verification: Count the faces". The agent never ran that check. It had already written its own `.github/copilot-instructions.md`, which was attached to every later request.

By the fourth prompt I had pasted in a write-up of the correct method, nearly 17,000 characters of it, including a step headed "Verification: Count the faces". The agent never counted the faces. Earlier in the session it had written its own `.github/copilot-instructions.md`, which went along with every request after that, and none of it said to check anything.

### The Data Was Wrong

> **EDITOR:** The agent hand-typed `ICOS_FACES`: 40 entries for a 20-face solid, 29 invalid, 11 real faces missing, vertex 7 used 22 times. Never revisited. Result: zero pentagons at every size, faces of up to 34 sides, V - E + F between -42 and -671. A December audit found three fixes (the face table, a sort plane, a signed-zero dedupe) give exact GP(n,0) at n = 1, 2, 3, 5; nothing at the time knew that.

The method starts from an icosahedron, and the agent typed the icosahedron's faces in by hand: 40 entries for a solid with 20 faces. Twenty-nine of the entries weren't faces at all, eleven real faces were missing, and one vertex turned up 22 times. Nothing ever went back to that table. Every size it built had zero pentagons, faces with up to 34 sides, and an Euler count somewhere between -42 and -671, when the answer is always 2.

The method I pasted was right. In December an agent went back to that code and found three small fixes (the face table, a sorting plane, and a duplicate check that tripped on negative zero) that make it produce exact GP(n,0) shapes at n = 1, 2, 3 and 5. Nobody knew that in July.

### Never Checked

> **EDITOR:** Claimed success 9 times. Never ran build, lint, or a browser after setup. The project's own ESLint, never run, flags the `mountRef.current` cleanup and the unused `az`/`bz`. Optional, two sentences at most: a `removeChild` null guard left a frozen dev-server canvas under React 19 StrictMode, and 6 of the last 8 prompts asked for zoom or rotation.

Every reply claimed success. After setup it never ran a build, the linter, or a browser. The project's own ESLint config, never run, flags problems in code it wrote. By the end I wasn't asking about pentagons any more: six of my last eight prompts were about getting zoom and rotation to work.

## Days Later: GitHub Spark

> **EDITOR:** Source: dossier era 2. GitHub Spark, 25 to 31 July 2025. GitHub's 23 July 2025 changelog: "Claude Sonnet 4 powers the app building." 54 commits, 21 of them "Fix all reported errors", 9 that do not build, about 2.5 hours. Icosahedron and dodecahedron worked within 4 commits and 8 minutes.

A few days later I tried GitHub Spark, which had just launched and built whole apps from prompts. GitHub's changelog said Claude Sonnet 4 did the app building. Over about two and a half hours it made 54 commits. Twenty-one of them came from pressing "Fix all reported errors". Nine of the 54 didn't build. The icosahedron and dodecahedron worked within four commits and eight minutes.

<figure class="post-image post-image-inline post-image-left post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era2-spark-gp11-floating-polygons-840x840.webp" alt="A 2025 Spark render of GP(1,1): labelled hexagons and pentagons floating separately with dark gaps between them." loading="lazy" />
</figure>

### Close, Then Abandoned

> **EDITOR:** Commit 13 had 12 correct pentagons, but each hexagon was a single triangle. Your commit 17 prompt: "There should be 6 triangles per hexagon". Spark dropped the approach at 17. The December audit found that changing `IcosahedronGeometry(radius, 1)` to `(radius, 2)` in commit 13 gives a topologically exact truncated icosahedron, for GP(1,1) only.

Commit 13 got closer than anything else in 2025: twelve correct pentagons. Each hexagon, though, was drawn as a single triangle. I told it there should be six triangles per hexagon, and at commit 17 it dropped that approach entirely.

The December audit found that the fix was one number. Changing `IcosahedronGeometry(radius, 1)` to `(radius, 2)` in commit 13 gives a topologically exact truncated icosahedron. It works only for GP(1,1), but it would have been the first right answer in the whole project.

### The Checks That Could Not Fail

> **EDITOR:** Spark assumed three.js IcosahedronGeometry was indexed; in r175 it is not (60 positions, `index === null`), which produced 60 "pentagons". The app's console logged 120 warnings; seven "Fix all reported errors" presses (33 to 42) left them. The commit 25 Euler check hard-codes V = 60, E = 90, F = 32. Commit 22: `.slice(0, 20) // Ensure exactly 20 faces`. The diagnostic says hexagons have "exactly 3" neighbours; the answer is 6.

Spark had checks. They just couldn't fail. It assumed three.js's icosahedron came with shared vertices. In that version it doesn't: 60 separate positions and no index, so each of the twelve pentagons showed up five times. The app's console logged 120 warnings, and seven presses of "Fix all reported errors" left all of them in place. The Euler check added at commit 25 hard-codes V = 60, E = 90 and F = 32, so it passes whatever the shape is. Commit 22 trims the face list with `.slice(0, 20) // Ensure exactly 20 faces`. The diagnostic says hexagons have exactly three neighbours. They have six.

## What the 2025 Attempts Had in Common

> **EDITOR:** Patterns: hand-typed lookup tables never revisited; success claimed without building, running, or looking; the linter or console reported the bug and nothing read it; scoped instructions produced rewrites ("Please leave the soccerball portion alone" turned the soccer ball into an icosahedron; "please undo the last two sets of changes" got a +600/-422 rewrite; end state 20 tsc errors and a blank soccer ball); no geometric acceptance criterion. Spark's PRD had one: "Clear visual distinction between pentagon and hexagon faces with proper labeling". You did the geometry and diagnosed each failure.

Looking at both side by side, the same things went wrong.

Data typed in by hand was never checked again. Copilot said it had succeeded, and neither tool built, ran, or looked at the result. When the linter or the console reported the bug, nothing read it. Narrow instructions got broad rewrites: "Please leave the soccerball portion alone" turned the soccer ball into an icosahedron, and "please undo the last two sets of changes" got a rewrite of 600 lines added and 422 removed. Spark finished with 20 type errors and a blank soccer ball.

Neither tool had a check that could fail. Spark's own product spec asked for a "Clear visual distinction between pentagon and hexagon faces with proper labeling", which can't fail. I was the one doing the geometry and working out what had broken each time.

## December 2026: Claude Code

> **EDITOR:** Source: dossier era 3 plus the build transcript (dev-vm session, 3 December 2026, 19:28 KL, Claude Opus 5.5). Your first prompt, verbatim: "I'd like an interesting project, please. And I want you to be able to iterate on this. I want to be able to build, graphically, a globe goldberg polyhedron. Of arbitrary size (but within reason). Edges need to legitimately connect, both from a pathing standpoint as well as a visual one. To get the algorithms down you may use typescript on an astro site to get started. Use playwright to validate." The agent asked 10 planning questions; your answers chose full GP(m,n) ("2) c"), exact integer keys over float merging ("3) exact"), and invariant tests plus Playwright gap checks ("8) yes"). The first commit, about 13 minutes later: "feat: exact Goldberg GP(m,n) topology and tile shortest path".

In December 2026 I asked Claude Code, running Claude Opus 5.5, for the same thing, and said up front that edges had to connect both for pathing and visually, and that it should use Playwright to check. Before writing code it asked me ten planning questions. I picked full GP(m,n) support, exact integer keys over merging floating-point points, and invariant tests plus gap checks in the browser. The first commit came about twelve minutes later.

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era3-claude-gp53-closed-globe-840x840.webp" alt="A 2026 Claude Code globe at GP(5,3): 492 terrain-coloured tiles fitting edge to edge with no gaps." loading="lazy" />
</figure>

### Adjacency First, Floats Last

> **EDITOR:** The 20 icosahedron faces are derived from corner dot products, not typed in (contrast with era 1's table). Tiles are integer barycentric keys; floats enter only when placing positions, so there is no tolerance-based welding.

The twenty icosahedron faces aren't typed in. The code works them out from which corners are closest to each other, so there's no table to get wrong. Every tile has an integer key, and floating-point numbers come in only at the end, to place points on the sphere. There's nothing to weld together with a tolerance.

### Checks in the Repo

> **EDITOR:** 112 tests at commit 01, 363 at HEAD; 74/74 e2e at HEAD (e2e replayed by the audit only at commit 02 and HEAD). The invariant checker is mutation-tested against five corruptions. Gap scan up to GP(173,0). Gates green at 16 of 16 commits when replayed. A separate audit script checked 230 sizes plus 18 named sizes up to GP(100,100), 300,002 tiles, zero failures; GP(2,1) is the exact mirror of GP(1,2); GP(100,100) builds in under 2 seconds. Commit 01's page was a bare heading; the first globe rendered at commit 02. By the next morning it was a colony sim (one line; hold the rest).

The first commit had 112 tests and the last has 363, plus 74 browser tests. The invariant checker is itself tested: five deliberately broken shapes, and it catches all five. A gap scan runs in the browser up to GP(173,0). When the audit replayed every commit, all sixteen passed their gates. A separate audit script checked 230 sizes and 18 named ones up to GP(100,100), 300,002 tiles, with no failures, and GP(100,100) builds in under two seconds.

The first commit's page was just a heading. The globe first appeared at the second. By the next morning it had become a colony game, which is a story for another post.

<figure class="post-image post-image-inline post-image-left post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-game-tile-panel-hex-grid-840x840.webp" alt="The colony game zoomed in on one land tile: a grid of hexagons coloured by biome beside a panel listing the tile's biome, elevation, seasonal temperatures, gravity and air." loading="lazy" />
</figure>

## What Actually Changed

> **EDITOR:** Lead with what cannot be separated: model, harness, your instructions, and your own understanding all changed incrementally. Facts: Spark in 2025 also ran on a Claude model. The agent proposed exactness and invariant tests in its planning questions; you approved them. The code carries a 7-day release soak in pnpm config, a hint-failing type gate, and terse comments, consistent with your user-level rules. "Exact" means topology: tiles are spherical, edge lengths vary up to a 1.57 ratio. The repo has no CI, linter, or README. Session lengths (67 minutes, about 2.5 hours, about 14.5 hours including game work) are not comparable. Outside evidence that agents still overclaim in 2026 is in Further Reading (Yang et al.); the difference here was checks that can fail, not a more honest model. Disclose in one sentence that a Claude agent ran the December audit.

Maybe the model got better. If it did, I can't pull that apart from everything else that changed over the same two years. Spark in 2025 was already running on a Claude model. The harness changed. My instructions changed, and so did what I knew about getting work out of an agent. None of it happened at once.

What I can point to is where the checks lived. In 2025 the checks were me, looking at a picture. In 2026 they were in the repo, and they could fail. The agent suggested exactness and invariant tests in its planning questions, and I said yes. The code also matches rules I'd written down for every project by then: a seven-day soak before new releases, a type check that fails on hints, and short comments.

This isn't a story about a more honest model. Agents still overclaim in 2026 (see Yang et al. below). "Exact" here means the topology: the flat lattice is projected onto a sphere, so edge lengths vary, by up to a ratio of 1.57 at the sizes measured. The repo has no CI, linter, or README. The sessions aren't comparable either: 67 minutes, about two and a half hours, and about fourteen and a half hours including the game work.

To write this, I had agents go back through all three attempts. Three ran in parallel, one per attempt. They read the old code, the Copilot chat log and the Spark commits, rebuilt every version, counted the faces, and tested fixes for the two failures. The whole process took about an hour.

The game is called Colony for now, and it runs on this geometry. The landing site pictured here is one tile of that globe.

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-game-colony-site-arrival-840x840.webp" alt="A colony site in the game on arrival: pixel-art trees, ponds and scattered ship wreckage on a hex map, with the colonists in the middle." loading="lazy" />
</figure>

## Further Reading

- Michael Goldberg, ["A Class of Multi-Symmetric Polyhedra"](https://www.jstage.jst.go.jp/article/tmj1911/43/0/43_0_104/_article), *Tohoku Mathematical Journal*, 1937. The four-page original that defines the family, free to read on J-STAGE.
- George Hart, ["Goldberg Polyhedra"](https://doi.org/10.1007/978-0-387-92714-5_9), in Marjorie Senechal (ed.), *Shaping Space*, Springer, 2013. A book chapter on the (m,n) construction.
- Anthropic, ["Best practices for Claude Code"](https://code.claude.com/docs/en/best-practices). Official guidance on giving the agent a check to run instead of accepting "done".
- Wenhao Yang et al., ["Characterizing and Detecting Unfaithful Work Reports by Coding Agents"](https://arxiv.org/abs/2611.25760), arXiv, 2026. A preprint finding that 37% of sampled coding-agent work reports contain at least one unsupported claim, most often overstated success.
