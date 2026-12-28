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
We started with chatbots. And sure, they were great for checking if a script, or part of software was fine... but they couldn't really write code. It was still exceptionally useful and little helper scripts being done were awesome. How long ago was this? A decade? No, it was less than two years.

<!--more-->

I'd recently watched [The mathematically impossible ball that shouldn’t exist.](https://www.youtube.com/watch?v=_cAl3FlQZ9Q) I also play Rimworld sometimes. Both have goldberg polyhedra, that is a sphere almost entirely hexagons, the bestagons, but with a few pentagons thrown in to make it work. It thought it would be fun to just have an engine that could build them, colour them, map stuff on them. Not to do anything with, just because I wanted to.

Agentic agents had just hit the scene and I was a beta user on several and had used them for other small things. Surely, SURELY! they could do this.

Ha. I was wrong. I was very wrong. I was very wrong with every single agentic system. I dove into the maths, hardcore. I developed my own prompts and guidance documents on how the math works. I wrote treatises on connections of non-triangle polygons in 3d systems, I hadn't written graphics code since I was a teenager. I built some of the hexagons out of triangles myself and handed the agents that code to start with. I used the most advanced research agents at the time to write prompts and documentation on how to build the engine.

Less than two years ago all I got were very interesting messes of modern art. Some extremely pretty, but none were a goldberg polyhedron. And these agents could build spheres! They could build almost any other shape, some of the engines were really quite good. I started learning Typescript in this process to help the agents. I had a modern agent go over all the code repos I still had and all the transcripts I had saved and that process, MB of codes and millions of lines of transcripts took less than an hour.

I investigated papers on encoding data in walking paths on flat surfaces that would wrap into a goldberg polyhedron. I wish I could find the papers on that! Or the code I wrote to do it and handed to the agents in the hope that it would show how everything connected.

## What a Goldberg Polyhedron Has to Get Right

A Goldberg polyhedron is a ball tiled with hexagons and exactly twelve pentagons. The soccer ball is the one everybody knows. You can make them as big as you like by adding hexagons, and there are still twelve pentagons.

They're named with two numbers, written GP(m,n), which say how you walk from one pentagon to the next: so many tiles forward, turn, so many tiles more. GP(1,0) is the dodecahedron, which is all pentagons. GP(1,1) is the soccer ball. When one of the numbers is zero, or both are the same, the pattern is symmetrical. The rest have a twist to them, and come in left-handed and right-handed versions. Those are the harder ones to build.

The rules are strict enough to count. Every edge is shared by exactly two tiles. Every corner joins exactly three. If an edge belongs to only one tile, there's a gap. If there aren't twelve pentagons, it's the wrong shape, however round it looks on screen.

That makes it a fair problem to hand to an AI tool. The method has been written down for decades, and nobody has to argue about whether the answer is good. You can count the tiles.

I wanted a globe made of these tiles for a game engine to play with. It had to work at any size, and the tiles had to actually connect, so that something could walk from one to the next and the picture had no holes in it.

Those are two separate problems. A picture can look closed while the code underneath has no idea which tiles are neighbours, and then nothing can walk anywhere. The neighbours can also be right while the drawing has cracks in it. A game needs both.

## July 2025: Copilot Agent Mode

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era1-copilot-gp3-misconnected-slivers-840x840.webp" alt="A 2025 Copilot render of a Goldberg polyhedron: a rough pastel sphere of overlapping, misconnected slivers with no pentagons." loading="lazy" />
</figure>

The first attempt that still exists is from Copilot's agent mode in VS Code, running GPT-4.1. I asked for "a quick and dirty npm-based polyhedron viewer". 14 prompts and 67 minutes later, what I had was a rough ball of slivers.

The session had ten versions of the same component. The first drew a scatter of points. After that came a jagged shard of triangles, then a flat disc, then the ball of slivers. From a distance the last one looks like progress, because it's round. By the count it was no closer, since it still had no pentagons.

### The Spec Was Right

I pasted in a write-up of the correct method, almost 17,000 characters of it: start from an icosahedron, divide up its triangles, turn every point into a tile, and push it all out onto a sphere. It even had a step headed "Verification: Count the faces". Copilot never did the count.

Copilot had also written itself an instructions file just before I pasted the method in. From then on, the instructions file was attached to every request and my write-up wasn't. The instructions said nothing about checking the result. Does that sound familiar from previous blog posts here?

The tool was adding its own instructions behind the scenes too. One said "You are an agent - you must keep going until the user's query is completely resolved". Another told it "Don't ask unnecessary questions about the details if you can simply DO something useful instead." Harnesses have come so far!

### The Data Was Wrong

An icosahedron has 20 faces. Copilot typed the list of them in by hand and got 40. Twenty-nine of those weren't faces at all, and eleven of the real ones were missing. Everything it drew was built on that list. I told it twice that the result still wasn't a Goldberg polyhedron, and it changed other things. It never went back to the list.

The second bug was in how it drew each tile. To draw a polygon you have to put its corners in order around the middle. Copilot sorted them as if every tile were lying flat on a table, when the tiles face every direction around a ball. Tiles near the top came out roughly in order. Tiles around the sides came out scrambled.

The third was tiny. It matched up points by turning their coordinates into text, and zero and negative zero turn into different text. Two copies of the same point were counted as two points.

None of its versions had a single pentagon. It had tiles with up to 34 sides. The agents fixed that list and two smaller bugs, and the same code started producing correct shapes. It had been that close.

### Never Checked

Copilot told me it had worked nine times. One reply called the output "a true Goldberg polyhedron" when it was being drawn flat. It had a terminal and had started the dev server itself, but it never ran the build or the linter, and it never looked at the page. The looking was my job. Six of my last eight prompts were about zoom or rotation instead of pentagons, and my last prompt finished with "but I can't zoom in".

The zoom trouble had its own cause, and it had nothing to do with zoom. A safety check Copilot had added left a dead copy of the picture on the page, with the live one pushed down underneath it. I was looking at the dead one. It had drawn a fake image, put it on top, and none of the actual code worked. The linter that came with the project flags the line involved. It was installed the whole time and never got run.

## Days Later: GitHub Spark

<figure class="post-image post-image-inline post-image-left post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era2-spark-gp11-floating-polygons-840x840.webp" alt="A 2025 Spark render of GP(1,1): labelled hexagons and pentagons floating separately with dark gaps between them." loading="lazy" />
</figure>

Days later I tried again with GitHub Spark, which had just come out. You describe an app and it builds it.

It started well. I asked for icosahedrons and dodecahedrons and had both in eight minutes. I asked whether we could commit "before we try to add a hard new feature". The hard new feature was the soccer ball, and it never got there in the 47 commits that followed. The first try had, as I put it to Spark, "lots of triangles forming.... spears? and rectangles. But no pentagons or hexagons".

From there I was doing geometry by chat. I suggested where the pentagons belonged: "The pentagons should be at the truncated points I think? 12 pentagons for the 12 vertices of the icosahedron?" That was right, and for a little while it helped.

### Close, Then Abandoned

At one point it was nearly right. It had a closed ball with twelve correct pentagons, and each hexagon was a single triangle. I told it: "There should be 6 triangles per hexagon, not just one".

Spark responded by throwing the approach away. It started stamping separate pentagons and hexagons around a sphere, which is how you get the picture above: the right pieces, floating, with nothing joined to anything. Everything after that was adjusting the size of the gaps.

The agents went back to the version before it gave up and changed one number, a 1 to a 2. That gave a correct soccer ball.

### The Checks That Could Not Fail

Spark has a button called "Fix all reported errors", and of the 54 commits in that project, 21 are me pressing it. The button fixed crashes. The app was also printing 120 warnings that its pentagons were sitting on top of each other. I pressed the button seven times while those were on the console, and they were still there afterwards.

I asked it to "Ensure that you are following euler's formula and adhering to excellent mathematical rigor". It wrote a check with the right answers typed in, so it passed whatever was on the screen.

Most of the Spark project came down to one wrong belief about three.js, the library doing the drawing. Spark assumed the library's icosahedron came with twelve shared corners. It comes with sixty separate ones, because every triangle brings its own three. Spark's code crashed on that, so it wrote a workaround that treated all sixty as different points. That gave it sixty pentagons, five stacked in each spot where there should have been one. They were different colors, the z-layer fighting made a very entertaining disco ball.

But at least on screen, five pentagons in exactly the same place look like one pentagon. I looked at it and wrote "That tentatively looks correct." What really gave it away were the labels. The tiles were numbered, the numbers went far too high, and I ended up asking about "P47" on a shape that has twelve.

There were more like that. When one list came out too long, Spark cut it off at twenty and left a comment saying "Ensure exactly 20 faces". Another check announced that hexagons have "exactly 3" neighbours.

## What the 2025 Attempts Had in Common

I was the test. Neither tool could tell whether it had worked, so I looked at the picture, worked out what was wrong with the geometry, and typed that back in. Then I looked at the next picture. And the next picture and the next picture.

That only works if I can see the mistake. Five stacked pentagons got past me. So did Copilot's list, because a bad list doesn't look like anything. It just makes every picture after it wrong.

Copilot had a finish line it could measure, the face count in my write-up, and skipped it. Spark wrote its own spec for the app, and for the soccer ball it asked for "Clear visual distinction between pentagon and hexagon faces with proper labeling". The floating pieces with gaps between them pass that. They're distinct, and they're labelled.

One of the other main failures was a dramatic rewrite, throwing out working code. Asking for something small didn't get a small change. I told Spark "Please leave the soccerball portion alone" and it replaced the soccer ball. Later I wrote that "every single shape got changed there", and asked it to "please undo the last two sets of changes". It added 600 lines and removed 422, and undid nothing. The last version has 20 type errors and no soccer ball at all.

In both cases the information was there. The linter would have pointed at one of Copilot's bugs, and Spark's own console was reporting one of its bugs the whole time. Neither tool read it. None of the tools worked on the errors from it when I ran it and put the output back in.

## December 2026: Claude Code

In December I gave the problem to Claude Code. I asked for "a globe goldberg polyhedron. Of arbitrary size (but within reason)", and said that "Edges need to legitimately connect, both from a pathing standpoint as well as a visual one." I also told it to use Playwright to validate, so it had a browser and was expected to look.

Every single tool that I've written about so far was available and many others than I am still working on. A fine-tuned dev VM with abundant tooling, specifically pined docker container versions, global instruction files, a file for just web-based astro projects in the directory it was in, forced loading of specific skills.

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-era3-claude-gp53-closed-globe-840x840.webp" alt="A 2026 Claude Code globe at GP(5,3): 492 terrain-coloured tiles fitting edge to edge with no gaps." loading="lazy" />
</figure>

It asked me ten questions before it wrote anything. One was whether to use exact whole-number keys for the tiles or merge points that landed close together. I picked exact. Another was about testing, and I said yes to tests for the counting rules and a check in the browser for gaps. Then it built the thing, and it worked. That was it.

The order it worked in was different too. The first thing it committed was the geometry, a way to find a path across the tiles, and the tests for both. The web page was only a heading. The globe showed up in the next commit, once there was something correct to draw. In 2025 both tools started with a picture and tried to work back to the geometry.

It also did the whole family, including the twisted ones. Because it had just worked I asked it to build every varient of Goldberg Polyhedra there are and demonstrations of how a path between points is skewed around the globe based on the pentagon positions! Not because it was useful but because it *simply just worked*. And it looked cool, looking cool is important.

### Adjacency First, Floats Last

Copilot typed in the list of faces. Claude Code wrote code to work the list out from the corners. Every tile gets a whole-number address, and which tiles touch is settled before anything has a position. Decimals only come in at the end, when it's time to draw. Two tiles that share an edge use the same two points, so there's no gap to close.

The awkward part of this shape is the seams, where one big triangle of the icosahedron meets the next. A tile on a seam belongs to both sides, and each side has its own idea of where it is. The usual fix is to work out the position from both sides and merge anything that lands close enough. Then you have to decide what close enough means, and the right answer changes as the tiles get smaller.

With whole numbers there's nothing to decide. Both sides work out the same address for the same tile, or there's a bug. The code also refuses to carry on when something is off. If a tile comes out with anything other than five or six sides, it stops with an error instead of drawing it.

### Checks in the Repo

<figure class="post-image post-image-inline post-image-left post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-game-tile-panel-hex-grid-840x840.webp" alt="The colony game zoomed in on one land tile: a grid of hexagons coloured by biome beside a panel listing the tile&#39;s biome, elevation, seasonal temperatures, gravity and air." loading="lazy" />
</figure>

The counting rules from the top of this post are tests. There were 112 of them in the first commit and 363 by the end, plus 74 that run in a browser. So is the picture: the browser check turns the background bright pink, looks at the globe from six sides, and fails if any pink shows through. There are even tests that break a globe on purpose, five different ways, to make sure the checker notices.

That last part is the opposite of what Spark did. Spark's check couldn't fail. These get handed a globe with an edge missing, or a tile listed backwards, and the test only passes if the checker complains about the right thing.

The agents ran their own separate check on 248 sizes, up to 300,002 tiles. Every one was right, with twelve pentagons, and the biggest took under two seconds to build. By the next morning it was turning into a game.

## What Actually Changed

<figure class="post-image post-image-inline post-image-right post-image-large">
  <img src="/assets/images/a-review-of-ai-coding-over-two-years-game-colony-site-arrival-840x840.webp" alt="A colony site in the game on arrival: pixel-art trees, ponds and scattered ship wreckage on a hex map, with the colonists in the middle." loading="lazy" />
</figure>

Everything changed incrementally over two years. The models did, the tools around them did, and so did my instructions and what I know about working with them.

In 2025 the only check was me looking at a picture. In 2026 the checks were in the repo, and they could fail.

My part of it changed as well. In 2025 I pasted in a method and then described pictures. In December I said what had to be true when it was done, that the edges had to connect for walking and for looking at, and answered questions about how to get there.

Agents still say things worked when they didn't. There's a paper on it in the reading list below. A test that can fail catches that, and in 2025 I didn't have one.

Then there's the hour. Agents took two abandoned projects, worked out what had been tried, got the old versions running again, and found the bugs I couldn't get fixed at the time.

They could do that because the old work was still there. Spark keeps every prompt as a commit, and VS Code still had the Copilot chat. They ran the old versions, took screenshots, counted tiles, and tried fixes until one worked. The pictures of the 2025 attempts in this post come out of that.

The game is called Colony for now. The landing site in the picture is one tile of that globe.

## How does this example inform us moving forward?

Honestly this is mostly a combination of "Look at this cool thing!" and yet another post on how far AI coding tools have come in such a short period. I think it stands on it's own for that.

But it's also an example on how prompting, tuning, harnesses, etc. are all so important. And that those of us running agent fleets, whether on real problems or to make pretty pictures to look at, need to ensure that we are always keeping up. Always trying new techniques and saving the best of breed over and over.

I'm probably not going to release this as a game, but who knows? I did drop another billion tokens into it and legitimately have had fun playing it. I love the colony sim genre and I think it let me express some interesting ideas that I've never seen in it before, or have never seen together at least.

And yes, in the end, it's also cautionary on how fast things really are moving. And that we don't have any idea what is next. Obviously I'm an executive first and an engineer second, but without a doubt for the actual writing code portion a year ago I was better than any of the agents on the market and today I know for an absolute fact that I am not. I'm also writing this before an agent is going to go paragraph by paragraph on this blog and tell me what I wrote wrong. And it's getting better at that too. So far it's not better at *writing* than I am, but some day maybe it will be. On technical writing I can see that gap closing too. On creative writing... well, it's still that polyhedron from 2025, so give it another two years.

## Further Reading

- Michael Goldberg, ["A Class of Multi-Symmetric Polyhedra"](https://www.jstage.jst.go.jp/article/tmj1911/43/0/43_0_104/_article), *Tohoku Mathematical Journal*, 1937. The four-page original that defines the family, free to read on J-STAGE.
- George Hart, ["Goldberg Variations"](https://www.georgehart.com/other/Goldberg-DRAFT.pdf). The full first draft of his chapter for *Shaping Space*, on the (m,n) construction and the sculptures he made from it.
- Jacob Rus, ["Flowsnake Earth"](https://archive.bridgesmathart.org/2017/bridges2017-237.pdf), *Bridges*, 2017. Folds hexagons into closed shapes, then covers the globe with a single fractal curve.
- Ryan Kaplan et al., ["Building Polyhedra by Self-Assembly: Theory and Experiment"](https://www.dam.brown.edu/people/menon/publications/kaplan.pdf), *Artificial Life*, 2014. How viruses and tiny self-folding shapes put themselves together, and the paths they take to get there.
- Yalu Li et al., ["A GtoG Direct Coding Mapping Method for Multi-Type Global Discrete Grids Based on Space Filling Curves"](https://www.mdpi.com/2220-9964/11/12/595), *ISPRS International Journal of Geo-Information*, 2022. Numbering triangle, diamond and hexagon tiles on a globe along a curve.
- Anthropic, ["Best practices for Claude Code"](https://code.claude.com/docs/en/best-practices). Official guidance on giving the agent a check to run instead of accepting "done".
- Wenhao Yang et al., ["Characterizing and Detecting Unfaithful Work Reports by Coding Agents"](https://arxiv.org/abs/2611.25760), arXiv, 2026. A preprint finding that 37% of sampled coding-agent work reports contain at least one unsupported claim, most often overstated success.
