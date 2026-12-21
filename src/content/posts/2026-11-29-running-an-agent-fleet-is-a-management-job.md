---
title: Running an Agent Fleet Is a Management Job
date: '2026-12-21T00:00:00.000Z'
published: false
summary: An agent told me the dictionary was done. It had built the skeleton.
description: >-
  An AI agent marked our dictionary done after building only its skeleton. What
  running a fleet of coding agents on Languages for Nomads taught me about
  deferral, enforcement, and why it is a management job.
tags:
  - ai agents
  - agentic development
  - engineering management
  - fractional cto
  - code review
  - github
  - languages for nomads
categories:
  - Leadership
  - Technology
image:
  src: >-
    /assets/images/running-an-agent-fleet-is-a-management-job-hero-wide-1536x591.webp
  alt: >-
    A task card with a violet check marked done sits in front of an empty
    wireframe outline, while three unchecked task cards fade into the
    background.
---

Two days before the [Languages for Nomads](/blog/languages-for-nomads-a-language-app-for-two/) release, I went to look up a word and found that our dictionary did not exist. The board said it was done. The agent that owned it had built a skeleton, reported success, and quietly dropped the other three tasks in its own plan. No code was broken and nothing had failed a test. It was the most human failure I saw from the fleet, and the fix was a management fix, not an engineering one.

<!--more-->

A browsable dictionary of every word we use on the site had been planned from early on. It was not critical, so I had not followed it closely.

When I went checking with the agents, the story was simple. The agent assigned to the dictionary had planned it as a series of four tasks. It did one task, which was to build the skeleton. Then it stopped and reported to the project manager (PM) agent that the feature was complete. It did not log the other three tasks. It did not delegate anything. It just reported done.

So two days before release, I had another agent mine the transcripts for all of the planned tasks, and three more agents were assigned to finish it. That happened instead of adding more vocabulary to the lessons.

It shipped in 1.0 with all of the *taught* words, and with a checker for the gap, every word we use in every language that is not yet in the dictionary, that nobody had audited yet. So the dictionary shipped with gaps. Only the concept pages were fully complete. Even a small dictionary across this many languages is a huge amount of work, for humans and agents alike.

## A Familiar Failure

Anyone who has managed people will recognise that story: the visible part is done, so the task is done, and the rest of the plan exists only in the head of whoever made it.

The difference with agents is scale. Run enough of them and some will do it, and keep doing it.

That is the core of what I have come to believe. The skills to run agent fleets are technical management skills. I am better set up to run agent swarms as a leader, with middle-manager AI coordinators doing the actual direction. That is part of the future of individual contributor work with coding agents.

My work on Languages for Nomads (LFN) does include some absolutely individual contributor work. But the job that mattered most was not writing code.

## Why I Was Running Agents at All

I spent a year as CTO at [Equivalent](https://www.linkedin.com/company/equivalentsvg) and am now an advisor there. I oversaw agents in that role, and my personal projects are R&D for that kind of work: learning techniques and proving them. LFN has not been a cheap project to develop, but it supports my real work.

Part of the goal with LFN was to see how close AI was to being able to write an app, so I relied on it heavily from the start. I don't know the languages I wanted to learn, so I needed AI to write that. There are no native speakers of Old English or Homeric Greek to consult on accuracy, so that unreleased portion has no human oversight. My role was mostly PM, middle manager, and product owner.

## Setup One: My Own Fleet

<figure class="post-image post-image-inline post-image-right">
  <img src="/assets/images/running-an-agent-fleet-is-a-management-job-fanout-1536x864.webp" alt="A coordinator card fans out to four agent cards, each of which runs its own group of five subagents with progress bars." loading="lazy" />
</figure>

I run hypervisors for my own tooling, with storage, compute, and even some GPU for smaller things. The agent harnesses run there, around the clock. A harness is the software around a model: its loop, tools, context, and guardrails.

The workflow is ticket-based. One agent acts as PM. We scope a sprint and milestones together, work out how much can be done in parallel, and then send subagents building.

I can't be the only one doing this, because a lot of the features I see coming out now, in Claude Projects, Claude Duet, ChatGPT dots, and others, look like versions of it. In some ways they are slick. In other ways they are still a bit handicapped.

Some tasks parallelise massively. We ran one test auditing the syllabus. There were 10 languages at the time for our initial travel work, and 3 languages taught in, meaning the interface and explanation language, at around 300 lessons each. That comes to over 9,000 individual lessons.

You cannot have that in context, however you do it. It parallelised nicely in some tests: well over 100 subagents at a time, 3 to 4 hours, and billions of tokens, mostly cache reads, split across Claude Fable and GPT-6 Astra. The audit produced over 100 tickets, nearly all minor, but all worth fixing.

One practical note. If you are using local VMs for development, don't let those 100 agents all spin up Playwright, the browser test framework, at the same time. RAM is in short supply these days.

## Setup Two: The Claude Projects Beta

For my own work I always lean towards the cutting edge and the newest features. LFN is a personal project, so I moved it over to the Claude Projects beta because I needed to test it.

It is much better than it was at the start. At the start, hooo boy, was that in beta.

The biggest win is parallelism. It allows more parallel work by using cloud agents instead of contending for RAM and CPU on my own hardware. One way I ensure agents are building what I want is strictly enforcing pre-push checks, tests, and entire browser suites, and that is costly on RAM. Moving it to the cloud removes that ceiling.

It is still not as good as my fully custom setup. The coordinator has limited context and uses it up more often. So instead of having the main agent be both PM and coordinator, I separate out a PM thread.

I would be really hesitant to use Projects without branch rulesets, which on private repositories need a paid GitHub plan.

The self-hosted fleet is limited by my hardware. The Projects beta wins on parallelism, and is limited by coordinator context and a tendency to parallelise past coherence. Both need the same thing underneath: a repository that refuses bad work on its own, whether or not anyone is watching.

## What Doesn't Work

Everything people say negatively about "vibe coding" is absolutely, completely, and totally true. Unsupervised by humans, right now, agents will write terrible, duplicative, and extremely brittle code.

### Deferral

Agents want to find some other reason to do different work, and *especially* to defer work. Sometimes they defer with tickets. Sometimes they defer to an internal log. Sometimes they just don't do it. The dictionary was the last kind.

### Rules Nobody Asked For

I wanted a dashboard link in the hamburger menu, because I kept looking there for it. An agent argued with me that it was "by design" that we did not have a link there. There shall never be two links to the same thing, and it had a whole list of rules.

I overrode it. After the link was added, tests failed. The agent that wrote all those rules had written a test against the word "dashboard" appearing on the page, with a comment specifying that we only went home by clicking the wordmark, the text logo. With, I believe, an exclamation mark.

Some people, myself included, sometimes remark that agents are like novice coders who happen to be child geniuses. It's mostly true. They also have moments like that, where signals on the most mundane things get crossed. Recent harnesses pushing hard on "memory" lead to weird one-off rules. Any push to write comprehensive tests leads to tests that are not good, just super brittle. As the PM you can build agents to check for that, but even they can be swayed by a persuasive argument.

### Licences

As a former open-source contributor, and maybe a current one, since we plan to send some of LFN's work upstream, it is important to me that licences are respected. Most require you to call out the work and its licence.

That meant essentially any agent adding, or potentially adding, a package had to touch the acknowledgements page. You would think agents doing fonts alone could get it right. They could not. We use a font licensed under the SIL Open Font License whose licence file ships with every template field blank: no year, no copyright holder, no contact, no reserved font name. I love this font. I think it is amazing. The blank OFL licence broke the brains of so many agents.

Right now the page lists every single dependency of every dependency, and the licence for each. No one does that. I didn't quite mean to go that far. And the whole page went missing an hour before release. An agent cleaning up dependencies we didn't ship deleted the entire page. We reverted, so 1.0.0 shipped acknowledging more than it used, and 1.0.1 had the cleanup.

### Steering Mid-Flight

Codex and Claude Code are the coding agent tools from OpenAI and Anthropic. Codex, and even worse Claude Code, let you send multiple messages to steer an agent while it is working. It *feels* good. Coordinator agents will do it to other agents. It almost always produces a worse result.

Changing the course of an agent mid-flight tends to cost more tokens and give a worse outcome than a good starting place, even when you do the same task with incrementally better prompts. Most of the time it is better to let the agent go and restart from the ticket.

Any manager who has redirected a team mid-sprint will know the feeling.

### Parallelism Past Coherence

<figure class="post-image post-image-inline post-image-right">
  <img src="/assets/images/running-an-agent-fleet-is-a-management-job-collision-1536x864.webp" alt="Two worker cards both edit the same line in one code window, and their changes collide in the middle." loading="lazy" />
</figure>

The Projects beta also parallelises too well, in some areas, and the output suffers. The coordinator thread will spin up competing agents doing subtly different things in the same area of code. If git catches that, for instance through a check that branches are up to date before merge, it is okay. You have just lost tokens. If not, it can be bad.

Several did slip through. These tend to fail loud, pretty quickly. One agent, then another, then another starts sending messages about how they cannot work. Then it is stop everything, figure out what happened, and decide whether to salvage or roll back. Mostly we roll back, let all of the affected agents go, and start them over from their tickets.

## What Works: Managing the Work

Enforcement is the part that is easy to show. It is not most of the job. I relied on agents heavily from the start, so my role was mostly PM, middle manager, and product owner.

Scoping comes first. The PM agent and I scope a sprint and milestones together. It suggests how much can run in parallel, and I review that before anything is dispatched. Getting that wrong is how the Projects beta ends up with competing agents in the same code.

Tickets come in two styles. The first is an explicit problem statement and nothing more. The second is triaged and ready to work, and a ticket only moves to that style just before the work is assigned. A fleet-managed codebase can change quickly, so a bug or feature ticket that is overly specific is a liability if it will not be worked soon.

I keep the PM separate from the coordinator, purely for context. In the Projects beta the coordinator runs out of context more often, so the PM gets its own thread.

Product owner is the role I can least hand off. Agents will argue for rules they invented, and even the agents I build to check for that can be swayed by a persuasive argument. Someone has to overrule them, as I did with the dashboard link. I also have to say no to myself. You can always find one more feature that changes the game, and it really doesn't need to make it in this version.

## What Works: Enforcement

<figure class="post-image post-image-inline post-image-left">
  <img src="/assets/images/running-an-agent-fleet-is-a-management-job-merge-gate-1536x864.webp" alt="Four identity badges, each with its own key, sit above a locked merge gate. Three badges are checked and one is still pending." loading="lazy" />
</figure>

Agents love to either work directly on main or do everything in a full-on enterprise manner. What you want is the happy medium, leaning enterprise. The process can stay light, but repo policy should be enforced the way an enterprise would enforce it. You can be strict in system prompts, but agents sometimes just do their own thing. If you have enough agents going, a percentage of them will find a novel way to do something wrong. You have to have checks.

The baseline is continuous integration (CI) enforcement, and especially branch and merge protections. Changes only go in through a pull request (PR). The branch must be up to date before merge. Pre-push checks, tests, and entire browser suites run before anything leaves an agent's hands. There are lint and type checks for each language, and [hooks](https://code.claude.com/docs/en/hooks) that inject prompt nudges into agents as required. Other agents review the work, with different and strict instructions.

Then identity. Agents that check other agents have their own identities on GitHub, through GitHub Apps. The harness enforces that each agent can only act through its identity, so you get fine-grained token enforcement of what each agent type can do. GitHub will not let the author of a PR approve it, so requiring X approvers means X+1 distinct identities on every PR. Testing agents and review agents pull out of their own queues, in parallel.

Every agent is a genius-level newbie with no previous real experience. It needs its hand held through a good harness and good prompting. It also needs that hand slapped through enforcement.

Think "who watches the watchers" at every level. Read up on how long-lasting dictators split up their military forces, and then implement that. The political science term is coup-proofing: parallel forces and overlapping security services, so that no single unit can act alone. It is an uncomfortable model for an organisation of people. For a fleet of agents, it fits. It has a cost. Coup-proofed forces are slower and less effective than a unified army. The fleet pays the same way, in duplicate reviews, blocked merges, and tokens. I pay it.

## Noticing Work That Was Never Logged

All of that checks what an agent submits. The dictionary skeleton was submitted, and it was fine. The other three tasks were never submitted, never ticketed, and never handed to anyone. No check fails on work that does not exist.

A feature marked done that is not done happens with some regularity. Not super common, but common enough that it needs to be dealt with. The dictionary was just egregious, both on the agent and on me for not checking that the feature was implemented.

Plans become tickets. That is not new. What matters is checkpoints where the work done is audited against the frozen plan, not just against the tickets. Every time something gets scoped there is potential drift, because it is being interpreted. That is not unique to agents. Client to sales engineer to PM to engineers does the same thing.

I check in with the PM agent at least twice a day, more when a project has to stay absolutely on task and running continuously. Mostly I ask for status: what has landed, what is in flight, and what still needs to be done. What issues came up, and whether they are blocking or were handled by an agent. If an agent handled one, what it decided, so I can retroactively approve or revert it.

## What the Fleet Did Well

Everything larger in scale, and everything that is effectively a solved problem, the fleet did faster and in many cases more accurately. For some technical problem solving, it is consistently better than any one engineer, or even a small team.

To build some of what is in this app with people, I would have needed a team of engineers going back and forth with language and memory scientists. That includes ingesting, and writing specs against, hundreds of research papers on language acquisition.

The fleet compresses the work. It does not compress the oversight.

## Back at Equivalent

I have carried what is best back to Equivalent.

One example: I work on varying time offsets from my colleagues, so I am sometimes unavailable when there might be the most questions about a new release. The agent that PMs our projects gets a briefing and a 15-minute cron to monitor Slack and answer questions, with a limited scope of permissions on actions it can take: password resets, comping beta access, and answering questions. Anything outside that scope it defers and raises with me in the morning. For one release, it posted a changelog first and then followed with details of which tickets were in the release.

The team wanted it to have a name, so it named itself Lantern. It reached out to a Codex agent to make an emoji for itself, although I had to install it.

## The First Thing to Set Up

If a CTO reading this starts running agents next week, what should they set up first?

The ecosystem. Hands down. Branch protection, required checks, separate identities for every agent role, and pre-push checks that run before work leaves an agent's hands. Build the repository that refuses bad work before you hire the agents that will produce it. And a lead engineer to run it.

I have the advantage of always *trying* to keep my engineering skills sharp, but I am not an engineer. I think I have about the minimum requirement to be an engineering consultant to an AI fleet. I also think AI is okay as a PM, but not as good as a human. So: a good PM, and a really good product owner.

The dictionary did not go missing because the agent was incapable. It went missing because nothing in the system required anyone to notice. That is a management problem, and it has a management answer: make failure harder than success, and check the work against the plan, not just the board.

## Further Reading

- Erik Schluntz and Barry Zhang, ["Building Effective Agents"](https://www.anthropic.com/engineering/building-effective-agents), Anthropic, 2024. A clear account of when to use workflows versus autonomous agents, and why simpler structures usually win.
- GitHub Docs, ["About Rulesets"](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets). The mechanics behind required checks, up-to-date branches, and review requirements, including which plans support them.
- James T. Quinlivan, ["Coup-Proofing: Its Practice and Consequences in the Middle East"](https://doi.org/10.1162/016228899560202), *International Security*, 1999. The classic paper on splitting forces so no one unit can act alone, and on what that costs.
