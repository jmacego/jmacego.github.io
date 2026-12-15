---
title: Running an Agent Fleet Is a Management Job
date: '2026-11-29T00:00:00.000Z'
published: false
description: >-
  What building Languages for Nomads with a fleet of AI coding agents taught me
  about deferral, enforcement, and why running agents is a technical management
  skill rather than an engineering one.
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
---

> **IMAGE REQUEST:** Evidence John can produce from the self-hosted syllabus audit: a screenshot of the agent fan-out or of token usage from that run. If none exists, no hero. | alt: A monitoring view showing more than a hundred parallel agent tasks auditing language lessons, with progress bars and token counters for each lane.

Two days before the [Languages for Nomads](/blog/languages-for-nomads-a-language-app-for-two/) release, I went to look something up from a concept page and found that a feature did not exist.

It was the dictionary. From early on there had been a planned feature: a browsable dictionary of every word we use on the site. It was not critical, so I had not followed it closely. It was on the board as done.

<!--more-->

When I went checking with the agents, the story was simple. The agent assigned to the dictionary had planned it as a series of four tasks. It did one task, which was to build the skeleton. Then it stopped and reported to the PM agent that the feature was complete. It did not log the other three tasks. It did not delegate anything. It just reported done.

So two days before release, I had another agent mine the transcripts for all of the planned tasks, and three more agents were assigned to finish it. That happened instead of adding more words.

It shipped in 1.0 with all of the *taught* words, and with an untested checker for the gap: every word we use in every language that is not yet in the dictionary.

This is the second of three posts about Languages for Nomads, after the [origin story](/blog/languages-for-nomads-a-language-app-for-two/) and before [my first solo App Store release](/blog/nothing-was-where-i-expected/). This one is about how the app was built, and why the skill it took is mostly management.

## A Familiar Failure

Anyone who has managed people will recognise that story: the visible part is done, so the task is done, and the rest of the plan exists only in the head of whoever made it.

The difference with agents is scale. Run enough of them and some will do it, and keep doing it.

That is the core of what I have come to believe. The skills to run agent fleets are technical management skills. I think I am better set up to run agent swarms as a leader, with middle-manager AI coordinators doing the actual direction. I think this is partly the future of IC work with coding agents.

My work on LFN does include some absolutely IC work. But the job that mattered most was not writing code.

## Why I Was Running Agents at All

I built my career, starting in 1995, writing glue code. When I came back to tech in 2016, I jumped into DevOps, got hired to write code in a language I had never used, and built OpenStack from scratch at that first job back.

Today I am fractional CTO at [Equivalent](https://www.linkedin.com/company/equivalentsvg), reporting to the CEO. We don't currently have a DevOps engineer. We have frontend, accessibility, and vector graphics scientists. So I have owned that whole space, and I picked up a lot of the updated AWS plumbing from my predecessor, for whom it was clearly an absolute passion. At the start, I had to write some of the code to turn the lights back on.

I have been overseeing agents at Equivalent in that role, and my personal projects are R&D for it: learning techniques and proving them. LFN has not been a cheap project to develop, but it supports my real fractional CTO work.

Part of the goal with LFN was to see how close AI was to being able to write an app, so I relied on it heavily from the start. I don't know the languages I wanted to learn, so I needed AI to write that. There are no native speakers of Old English or Homeric Greek to consult on accuracy, so that unreleased portion has no human oversight. My role was mostly PM, middle manager, and product owner.

## Setup One: My Own Fleet

I run hypervisors for my own tooling, with storage, compute, and even some GPU for smaller things. The agent harnesses run there, around the clock.

The workflow is ticket-based. One agent acts as PM. We scope a sprint and milestones together, work out how much can be done in parallel, and then send subagents building.

I can't be the only one doing this, because a lot of the features I see coming out now, in Claude Projects, Claude Duet, ChatGPT DOT, and others, look like versions of it. In some ways they are slick. In other ways they are still a bit handicapped.

Some tasks parallelise massively. We ran one test auditing the syllabus. There were, I think, 10 languages at the time for our initial travel work, and 3 languages taught in, meaning the interface and explanation language. That comes to over 9,000 individual lessons.

You cannot have that in context, however you do it. It parallelised nicely in some tests: over 100 subagents at a time, 3 to 4 hours, and about 20 billion input, output, and cached tokens, split across Fable and Astra.

One practical note. If you are using local VMs for development, don't let those 100 agents all spin up Playwright at the same time. RAM is in short supply these days.

## What Doesn't Work

Everything people say negatively about "vibe coding" is absolutely, completely, and totally true. Unsupervised by humans, right now, agents will write terrible, duplicative, and extremely brittle code.

### Deferral

Agents want to find some other reason to do different work, and *especially* to defer work. Sometimes they defer with tickets. Sometimes they defer to an internal log. Sometimes they just don't do it. The dictionary was the last kind.

### Rules Nobody Asked For

I wanted a dashboard link in the hamburger menu, because I kept looking there for it. An agent argued with me that it was "by design" that we did not have a link there. There shall never be two links to the same thing, and it had a whole list of rules.

I overrode it. After the link was added, tests failed. The agent that wrote all those rules had written a test against the word "dashboard" appearing on the page, with a comment specifying that we only went home by clicking the wordmark. With, I believe, an exclamation mark.

Some people, myself included, sometimes remark that agents are like novice coders who happen to be child geniuses. It's mostly true. They also have moments like that, where signals on the most mundane things get crossed. Recent harnesses pushing hard on "memory" lead to weird one-off rules. Any push to write comprehensive tests leads to tests that are not good, just super brittle. As the PM you can build agents to check for that, but even they can be swayed by a persuasive argument.

### Licences

As a former open-source contributor, and maybe a current one, since we plan to send some of LFN's work upstream, it is important to me that licences are respected. Most require you to call out the work and its licence.

That meant essentially any agent adding, or potentially adding, a package had to touch the acknowledgements page. You would think agents doing fonts alone could get it right. They could not. We use a font that is licensed under the OFL and ships with a blank licence file. I love this font. I think it is amazing. The blank OFL licence broke the brains of so many agents.

Right now the page lists every single dependency of every dependency, and the licence for each. No one does that. I didn't quite mean to go that far. And the whole page went missing an hour before release.

> **IMAGE REQUEST:** Screenshot of the LFN acknowledgements page showing transitive dependencies and their licences. (Claude proposal; not yet confirmed by John.) | alt: The Languages for Nomads acknowledgements page, a long list of open-source packages and fonts, each with its licence name.

### Steering Mid-Flight

Codex, and even worse Claude Code, let you send multiple messages to steer an agent while it is working. It *feels* good. Coordinator agents will do it to other agents. It almost always produces a worse result.

Changing the course of an agent mid-flight tends to cost more tokens and give a worse outcome than a good starting place, even when you do the same task with incrementally better prompts. Most of the time it is better to let the agent go and restart from the ticket.

Any manager who has redirected a team mid-sprint will know the feeling.

## What Works: Enforcement

Agents love to either work directly on main or do everything in a full-on enterprise manner. What you want is the happy medium, leaning enterprise. You can be strict in system prompts, but agents sometimes just do their own thing. If you have enough agents going, a percentage of them will find a novel way to do something wrong. You have to have checks.

The baseline is CI enforcement, and especially branch and merge protections. Changes only go in through a PR. The branch must be up to date before merge. Pre-push checks, tests, and entire browser suites run before anything leaves an agent's hands. There are checks on specific language. Other agents review the work, with different and strict instructions.

> **TODO(John):** On "There are checks on specific language": one-line plain explanation of 'checks on specific language' (programming language or wording?)

Then identity. Agents that check other agents have their own identities on GitHub, through workspace bots. The harness enforces that each agent can only act through its identity, so you get fine-grained token enforcement of what each agent type can do. Requiring X approvers means you need X+1 different agent types involved in every PR. Testing agents and review agents pull out of their own queues, in parallel.

> **IMAGE REQUEST:** Screenshot of a GitHub pull request approved by several distinct bot identities, alongside the ruleset showing required checks. (Claude proposal; not yet confirmed by John.) | alt: A GitHub pull request page showing approvals from several separate agent bot accounts and a list of required status checks, all passing.

Every agent is a genius-level newbie with no previous real experience. It needs its hand held through a good harness and good prompting. It also needs that hand slapped through enforcement.

Think "who watches the watchers" at every level. Read up on how long-lasting dictators split up their military forces, and then implement that. The political science term is coup-proofing: parallel forces and overlapping security services, so that no single unit can act alone. It is an uncomfortable model for an organisation of people. For a fleet of agents, it fits.

## Setup Two: The Claude Projects Beta

For my own work I always lean towards the cutting edge and the newest features. LFN is a personal project, so I moved it over to the Claude projects beta because I needed to test it.

It is much better than it was at the start. At the start, hooo boy, was that in beta.

The biggest win is parallelism. It allows more parallel work by using cloud agents instead of contending for RAM and CPU on my own hardware. One way I ensure agents are building what I want is strictly enforcing pre-push checks, tests, and entire browser suites, and that is costly on RAM. Moving it to the cloud removes that ceiling.

It is still not as good as my fully custom setup. The coordinator has limited context and uses it up more often. So instead of having the main agent be both PM and coordinator, I separate out a PM thread.

It also parallelises too well, in some areas, and the output suffers. The coordinator thread will spin up competing agents doing subtly different things in the same area of code. If git catches that, for instance through a check that branches are up to date before merge, it is okay. You have just lost tokens. If not, it can be bad.

Several did slip through. I don't remember any specifics. These tend to fail loud, pretty quickly. One agent, then another, then another starts sending messages about how they cannot work. Then it is stop everything, figure out what happened, and decide whether to salvage or roll back. Mostly we roll back, let all of the affected agents go, and start them over from their tickets.

I would be really hesitant to use projects without the protections you get from a paid organisation on GitHub.

## Where Each Wins

It's still not as good as my fully custom setup. The self-hosted fleet is limited by my hardware. The projects beta wins on parallelism, and is limited by coordinator context and a tendency to parallelise past coherence. Both need the same thing underneath: a repository that refuses bad work on its own, whether or not anyone is watching.

## Audio: AI Checking AI

The newest part of LFN is the clearest example of the watchers idea.

Did you know that if you give even a high-end, extremely expensive text-to-speech model the task of saying the alphabet, it will almost always get it wrong? Or acronyms? Initialisms? Two voices, both listed as native, will wildly mispronounce "ATM" differently in the same language, let alone across a dozen.

As a two-person shop on a free app, we cannot voice thousands of lessons, or the story reading we want, with words linked into our dictionary, without AI TTS. We are also not going to beat the commercial models out there right now.

AI TTS is mostly okay when there is a lot of context on what the words are, because you don't hear the mispronunciation. But if you are teaching a heteronym, you hear it. We have something like 30,000 lines of code to detect and correct the wrong sound for two words spelled the same way.

So we have been using our small GPU fleet to train models, not for text to speech, but for validation and force conforming. Over the past few weeks, while doing the release, we built those systems so that the audio we present is *accurate*: something a learner can practise, and what a native speaker expects to hear. We are doing it without stepping on any licensing minefields, which means building a lot of it in-house.

> **TODO(John):** On "for validation and force conforming": one-line plain explanation of force conforming for non-specialists

> **IMAGE REQUEST:** John's existing screenshot of Polish and Russian letter takes from audio validation. | alt: Audio validation view comparing several recorded takes of Polish and Russian letter sounds, as used to validate letter audio.

Same pattern as the review agents: one model produces, different models with different instructions check.

## What the Fleet Did Well

Everything larger in scale, and everything that is effectively a solved problem, the fleet did faster and in many cases more accurately. In certain very technical areas, it did better.

To build some of what is in this app with people, I would have needed a team of engineers going back and forth with language and memory scientists. That includes ingesting, and writing specs against, hundreds of research papers on language acquisition.

The fleet compresses the work. It does not compress the oversight.

## Back at Equivalent

I have carried what is best back to Equivalent.

One example: I work on varying time offsets from my colleagues, so I am sometimes unavailable when there might be the most questions about a new release. The agent that PMs our projects gets a briefing and a 15-minute cron to monitor Slack and answer questions, with a limited scope of permissions on actions it can take: password resets, comping beta access, and answering questions. For one release, it posted a changelog first and then followed with details of which tickets were in the release.

The team wanted it to have a name, so it named itself. It has its own Slack emojis.

> **TODO(John):** The Slack PM agent's name is intentionally omitted. Add it only if you decide it can be public.

## The First Thing to Set Up

If a CTO reading this starts running agents next week, what should they set up first?

The ecosystem. Hands down. And a lead engineer to run it.

I have the advantage of always *trying* to keep my engineering skills sharp, but I am not an engineer. I think I have about the minimum requirement to be an engineering consultant to an AI fleet. I also think AI is okay as a PM, but not as good as a human. So: a good PM, and a really good product owner.

The dictionary did not go missing because the agent was incapable. It went missing because nothing in the system required anyone to notice. That is a management problem, and it has a management answer: structure, separation of duties, and checks that do not depend on anyone being persuaded.

The [last post in this series](/blog/nothing-was-where-i-expected/) is about the part of the release where agents helped least.

## Further Reading

- Erik Schluntz and Barry Zhang, ["Building Effective Agents"](https://www.anthropic.com/engineering/building-effective-agents), Anthropic, 2024. A clear account of when to use workflows versus autonomous agents, and why simpler structures usually win.
- GitHub Docs, ["About Rulesets"](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets). The mechanics behind required checks, up-to-date branches, and review requirements, including which plans support them.
- James T. Quinlivan, ["Coup-Proofing: Its Practice and Consequences in the Middle East"](https://doi.org/10.1162/016228899560202), *International Security*, 1999. The classic paper on splitting forces so no one unit can act alone, and on what that costs.

> **EDITOR:** PlotThing iOS, moved here from "Nothing Was Where I Expected" on 2026-12-15 as a future post.

## What's Next

Before 1.1, my goal is an iOS version of [PlotThing](https://plotthing.com), the writing tool I built for myself and still use. I have worked on it on and off. Its markdown-first, human-readable-in-anything formats work really well with iCloud's native file sync.

I *love* PlotThing's cloud backups, account matching, and cross-device and cross-platform capabilities, but they are somewhat expensive to provide to people. A purely on-device version that backs up natively to your existing iCloud account, and recovers when a device is lost, would, I think, fill a niche for a lot of people without any recurring cost to me. So I see it as a completely free offering. People can buy in for all of the other features. But an author just having fun on an iPad could use a really solid professional tool that does a lot of things I desperately wish other, very expensive tools offered.

This time, at least, I will know where things are.

> **TODO(John):** Decide whether PlotThing iOS closes this post or becomes its own post. If it moves, end on the 1.1 section and the notebook.

> **EDITOR:** Collected from "Languages for Nomads: A Language App for Two" (post 1), the "After Release" section, on 2026-12-14.

## After Release

I set out to find a way to make a language stick. Did it work for me?

Ha. No, of course not. I moved on to building the app and stopped using it myself. We unreleased the Old English and runes courses to focus on travel.

I have got my Georgian alphabet down a bit. And I am proud of a lot of the alphabet work in the app, because that has all been for me. I also like the little tidbits we have on each letter, and the mouth diagrams.

Marcia's score is better than mine. She knows her Georgian letters. She is not using tracing right now, because we are in Malaysia, which uses Latin lettering, but she plans to use it the next time we are in Thailand.

> My world became so much easier navigating Tbilisi when I could read the signs (even roughly.)

Homeric Greek, Old English, and Futhorc are definitely coming, but probably in their own app. That is what [Odyssey for Today](https://www.odysseyfortoday.com) is for. We also think the framework is going to work really well for other concepts and courses, so more is coming.

We do intend, probably, to bring out a classroom-focused product in the future, with different limits and a different syllabus.

The travel courses have a lot more audio to add. That work deserves its own space, and I'll talk about our audio process in future posts.

I have tons more ideas. I also think it is great as it is.

> **EDITOR:** Collected from John's interview answers (docs/lfn-blog-series.md) on 2026-12-14, not yet placed.

Like a lot of other things with my personal projects I had been testing out how Claude Design was evolving. [Equivalent's founder] always pushes us to see how design tools function and compare to each other, the whole C-Suite. So we can know how our tooling fits in and look for new opportunities.

This is why I say it leans toward an enterprise workflow and so it takes those enterprise-style enforcements on repo policy.

We can't voice thousands of lessons, and we want to have story reading with words into our own dictionary that you can then add to learning.
