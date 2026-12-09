---
title: Are you still working? Keeping Agents on Task
date: '2026-12-08'
published: true
summary: >-
  Every agent has the same failure mode, and it isn't hallucination. It stops.
  An agent only works when it gets a turn, and something has to guarantee the
  turn.
description: >-
  Long-running AI agents stall when nothing prompts the next turn. Watchdog
  timers, Claude Code cron, scheduled tasks and agent-to-agent setups that keep
  them working.
tags:
  - AI agents
  - Claude Code
  - Codex
  - automation
  - MQTT
author: John MacDonald
categories:
  - AI
image:
  src: /assets/images/keeping-agents-on-task-hero-1536x864.webp
  alt: >-
    Two completed tickets with violet checks feed into a terminal window whose
    cursor sits idle. A small stopwatch waits beside it, and the next ticket
    sits unstarted off to the right.
---
### It just stops

Every agent has the same failure mode, and it isn't hallucination. It stops. Or it hits something it isn't sure about, asks a question at 2am, and sits there until I wake up. The most frustrating one is that it describes its next steps and then writes "I'll work on that now" and then nothing. Nothing is broken. It just isn't taking a turn.

<!--more-->

That's the part people miss about agents. A model doesn't run. It responds. Every turn starts because something prompted it: me typing, a tool returning, a timer going off. If nothing prompts it, nothing happens. So the real question behind "how do I keep an agent working for hours" is a plain one. What guarantees the next turn?

I like to think I've gotten pretty good at solving for this (read on for suggestions), but it still happened to me last week. I have been working on and off on the Apple App Store release for PlotThing. There are scoped tickets, there's a build plan, it's all there. I didn't use any of the techniques because this one was simple. "Your plan is approved. Implement it overnight. Use 2x Opus agents to ask questions of and a third as a tiebreaker. Stacking branches is approved, opening PRs is not, wait until morning for me to approve them." "Understood, I will load subagents and begin work." It does that, so I close the laptop. In the morning I open it to find that the first subagent had a question. It raised it to the coordinator, the coordinator spun up two more agents, and then a third. This was a tricky question: the three couldn't agree on the solution. Ten minutes after I closed a laptop the coordinator put a question to me. It was already answered and recorded as Decision 1 in the plan. It had even labeled it D1 in its question.

### Watchdog timers, again

My background is network engineering operations and embedded electronics, and a lot of that work is making sure things keep running when nobody is looking. One of the oldest tricks for that is the watchdog timer. The device has to kick the timer on a regular schedule. If it stops kicking, the watchdog assumes it's hung and resets it.

Agents need the same thing, turned around a little. The agent resets the watchdog while it's working. If the watchdog ever fires, it doesn't reboot anything. It kicks the agent with a new prompt, and that guarantees a turn happens.

### What I've used

I've used a series of methods over time. None of them is the answer. They're different ways of buying the same thing: a guaranteed next turn. When to use which option? That depends on you, the circumstances and your harness. And how closely you adhere to [the three virtues](https://threevirtues.dev).

#### The background watchdog

<figure class="post-image">
  <img src="/assets/images/keeping-agents-on-task-watchdog-1536x864.webp" alt="Loop diagram: the agent works a ticket and resets the watchdog, then goes quiet. After 60 minutes the watchdog fires and prompts the agent back to work." loading="lazy" />
</figure>

The crudest one still works, and I still use it. Tell the agent to start a background task that sleeps for an hour, then prints a message:

```bash
sleep 3600; echo "Are you working? Do you need to get another ticket? Reset this background watchdog first."
```

In Claude Code, when a background task finishes, its output goes back to the agent, and the agent gets a turn to deal with it. That's the whole trick. The echo is the prompt.

The wording does real work. "Do you need to get another ticket?" points the agent at the queue, not at the last thing it did. "Reset this background watchdog first" makes it start a fresh timer before anything else, so there's always one running. That's also the weak spot: if it ever skips the reset, the chain breaks and nothing kicks it on the next hour.

This relies on the agent to set the timer again, but it works in any harness that allows background tasks and it's super quick and easy.

#### Built-in cron

Claude Code has cron built in now, and it works great. You give it a schedule and a prompt, and the prompt shows up on schedule. It's the watchdog without the bookkeeping. There's no timer for the agent to forget to reset. This is my single favourite way to do it, and I think being built into Claude Code (and desktop and similar) is a key feature. You can have the agent set arbitrary times, repeats, etc., out to seven days. If you need more than seven days then you add an "Extend the cron" to the message.

To get the most out of this, it's the same as any other prompting. You want to be very specific. You want to ensure that you are accounting for "What if the agent is working now?", "What if the agent is waiting on an answer?". You'll develop a whole list that works for you and your specific workflow and tooling. I moved most agents to 24/7 VMs and use this constantly now. I've got always-on ones that check Slack and e-mail for specific messages or support requests. I use this to start work at a specific time, such as to use up tokens before a reset. I also use it to *stop* work at a specific time, such as intensive work a few minutes before the reset time so it doesn't eat into the next week's tokens.

If you use Claude, this is your Swiss Army knife. If you use a different harness, there are add-ons that can allow for this.

#### Scheduled tasks and dispatch

Outside a single session, I've used scheduled tasks and dispatch. A scheduled task starts the work on its own clock. Dispatch lets me hand work in from wherever I am.

Honestly, this is mostly where I started. I tried OpenClaw first (more on that below), so when these came out, I moved here. These are great for "every morning, check X" jobs. They're weaker for "keep going on what you were doing", because a fresh session doesn't remember the last one unless you give it something to read. That's where a plan or ticket list on disk earns its keep.

Before the always-on solutions like Duet and such, I built ASSISTANT, which worked on 15-minute scheduled tasks. Each was a new session with new context, so it was all git-based. Every agent updated JSONL logs, audited a shared TODO.md, drained the MQTT agentbus (where pre- and post-turn hooks sent agent status), checked e-mail, Slack, etc.

The new always-on products are now mostly better than this, but if you are running your own agents or open-weight agents, or *insert something not from the frontier*, it's a nice fully in-house solution.

#### Agent to agent

<figure class="post-image">
  <img src="/assets/images/keeping-agents-on-task-agent-to-agent-1536x864.webp" alt="A coordinator sends ticket cards to three workers, and their reports return along one path as the coordinator&#39;s next turn." loading="lazy" />
</figure>

The one I enjoy most right now is the built-in agent-to-agent communication. Instead of a timer, another agent does the prompting. A coordinator hands out work, a worker reports back, and that report is the coordinator's next turn. Nobody is sitting on a timer. The work moves itself along.

It also makes stalls visible. A worker that goes quiet is something the coordinator can notice and nudge.

The coordinator is prompted aggressively to reduce its own context usage. The less context any agent has, the better it adheres to your prompting, and the less likely it is to stop working. On top of that, you then have one location to set your watchdogs.

I do this with a mix of Agents -&gt; Subagents and also Agents -&gt; Other agents.

#### Turn events on MQTT

<figure class="post-image">
  <img src="/assets/images/keeping-agents-on-task-mqtt-1536x864.webp" alt="Diagram: three workers send turn start and end events to an MQTT broker. A subscribed coordinator receives them and nudges the quiet worker." loading="lazy" />
</figure>

For setups where I want to see everything, I log an MQTT event at the start and end of each turn. Coordinator agents subscribe to those topics. A coordinator that sees a turn end, and then nothing for too long, knows something stalled and can act on it. It's also a cheap record of what ran when. Plus, as an added benefit, my ASSISTANT task had a whole list of what was running and could instantly brief me if I needed to know an answer!

Placeholder topics, not my real layout:

```text
agents/<agent>/turn/start
agents/<agent>/turn/end
```

### The tools are catching up

<figure class="post-image">
  <img src="/assets/images/keeping-agents-on-task-landscape-1536x864.webp" alt="Three panels in sequence: Duct tape, a terminal running sleep 3600. Dashboard, a set of metrics charts. Built in, a native schedule row in an app." loading="lazy" />
</figure>

Not long ago this was all duct tape. Then came OpenClaw, which was basically a dashboard for doing this: watching agents and nudging them along. I tried it. I found it absurdly clunky, and it didn't remotely meet my needs. It couldn't communicate with my other agents. It also didn't use my existing tooling, messaging, etc. It was trying to be everything to everyone. But unfortunately that everyone wasn't me. I already had established workflows, and I'd been pushing the bleeding edge of this in my personal life, side projects and hobbies, and in my role at Disney Studios. I haven't used it in about a year. Maybe it's better now.

Since then, the basic functionality has been moving into the products themselves. Claude Code has cron. Duet, Dots and others are built-in versions that do some of this for you, so an agent gets woken on a schedule, or by another agent, without you wiring it up.

That's good news, and it changes what's worth learning. The specific technique matters less every few months. The idea underneath it hasn't changed. An agent only works when it gets a turn, and something has to guarantee the turn.

### What about Codex?

I'm less experienced doing this with Codex and similar tools, so I won't pretend otherwise. I believe Codex allows for inter-session communications, so setting up a real system cron that does a codex exec with a prompt to tell another agent to work is something you can do. That message coming in will start a turn. The questions I'd ask of any of them are the same, though:

- What can start a turn besides me typing?
- Can it wake itself on a schedule?
- Can one agent prompt another?
- Can I see when a turn starts and ends?

If the answer to all four is no, you're back to a background sleep and an echo. Which still works fine.

### If you're starting now

A few things that have helped me out.

Definitely move to Claude Code (desktop version is fine). Consider yourself the manager. The agent you are talking to is your PM. First plan out the project. *Ideally*, I'd even put it into tickets, telling it not to over-specify them. GitHub's free plan allows tickets on your repo. You'll have to figure out over time how you want them broken down and the formatting of your tickets.

At each step, have it send out the small chunks to subagents, telling it to only allow them to work serially. Any time you see that main agent doing work itself, tell it to use subagents to limit its context.

Coding agents are very used to ticket workflows, so they will usually provide updates to them that you can then read anywhere.

Look into some of the more popular skills for this as well.

https://claude.com/marketplace/plugins/mattpocock-skills or https://claude.com/marketplace/plugins/superpowers (read them through, pick one)

And then it all comes down to prompting. When doing work, Claude isn't your friend, it isn't a chatbot, it's an employee. Give it specific directions on what you want. If you use Pocock skills, start with /grill-me. If you are still finding you have a lot of back and forth, then start a different agent, or even a chat session, to work your plan out into prompts and a spec document. Then in a new coding agent give it that prompt and document.

Don't reuse agents without cleaning them up. /compact your coordinator agent at \~500k; Claude gets *weird* at 750k context. Funny anecdote: Anthropic appears to have moved to a 400k recommended max context in Claude Code this week. Keep it on task. Don't let it expand scope during any phase. You can audit at the end and see if it is what you want. It will often suggest features, changes, fixes, etc. as it goes. Have it use a subagent to write a ticket for you to approve and prioritise.

Using the coordinator and subagents, you can easily get a day or two of the coordinator working before it runs out of useful context.

Middle management isn't a dead skill; I'm convinced it's the current agent fleet best practice.

### Still working

"Are you still working?" is a funny thing to ask a computer. It's also the right question, and something has to ask it. For now that's a timer, a cron job, or another agent. Soon it will mostly be the tool itself. I'd still want to know how it works underneath, because the day the tool stops asking is the day you wake up to an agent that's been waiting on you all night.

### Further reading

- [Run prompts on a schedule](https://code.claude.com/docs/en/scheduled-tasks) (Claude Code docs)
- [Introducing dots](https://openai.com/index/introducing-dots/) (OpenAI)
- [Anthropic takes on ChatGPT Dots and Meta Muse with Claude Duet](https://9to5mac.com/2026/10/21/anthropic-takes-on-chatgpt-dots-and-meta-muse-with-claude-duet/) (9to5Mac)
- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) (Anthropic)
- [Long-running Agents](https://addyosmani.com/blog/long-running-agents) (Addy Osmani)
- [OpenAI Dots, Unpacked: Who Wakes an Always-On Agent and Who Pays](https://redreamality.com/blog/openai-dots-always-on-agent-engineering/) (Remy)
- [Giving Claude Code a heartbeat](https://dev.to/simplemindedrobot/giving-claude-code-a-heart-beat-55ja) (DEV)
