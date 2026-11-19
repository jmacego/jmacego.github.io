---
title: "Languages for Nomads: A Language App for Two"
date: 2026-11-22
description: "How a personal experiment with Old English and runes became a flashcard tool for my wife's Georgian classes, and then our first App Store release: Languages for Nomads."
categories: [Technology, Travel]
tags: [languages for nomads, language learning, spaced repetition, travel, product development, ios, offline-first]
published: false
---

<!-- IMAGE REQUEST: Photo (John will arrange) of Languages for Nomads open on an iPhone in a real travel setting, ideally with local script visible in the scene, such as a street sign, café menu, or transit board. | alt: An iPhone showing a Languages for Nomads review card, held up in a busy street with signs in the local script visible behind it. -->

I suck, badly, at learning languages. I am also fascinated by them, which is an unfortunate combination for a full-time traveller. I have spent months at a time immersed in other languages and managed "good morning" by the end.

This summer we were in Georgia, and I was feeling like I needed something new. I always enjoy learning something new. So I started building an app to teach myself Old English and Futhorc runes, partly as a challenge: could I find a way to make a language actually stick?

That app is now [Languages for Nomads](https://apps.apple.com/us/app/languages-for-nomads/id6811356501), and it is on the App Store. It is a personal app written for the two of us that we have released. This is how it got there.

<!--more-->

<!-- TODO(John): Confirm the Languages for Nomads website URL and add it alongside the App Store link above and in the closing section. -->

This is the first of three posts. The [second](/blog/running-an-agent-fleet-is-a-management-job/) is about running the agent fleet that built most of it, and the [third](/blog/nothing-was-where-i-expected/) is about shipping my first App Store release on my own.

## An Impossible Deadline

The very first version was runes and Homeric Greek, alongside the Old English. It lived in an earlier repo, started in early July, and it was aimed squarely at the Odyssey film release on 17 July.

That was an absolutely impossible deadline. A fully AI-written Homeric Greek module from that effort still exists, unreleased. It may come back around.

The early version was pure spaced repetition. I liked the UI. It was also a bit janky.

## Marcia Hated It

My wife, Marcia, tried it early. She did not like it. In her words:

> I was immediately frustrated that I had to memorize the names of letters and what they sounded like. You were excited, and I felt this had a lot of promise, so I tried reading the cards which were dry and did not hold my attention well.

She became disenchanted quickly.

Then Marcia started learning Georgian, in person, in Tbilisi.

She had three classes a week, each one a long block, with 20 or more new vocabulary words every lesson and pages and pages of homework. Weekends gave her two days between classes, and she felt she could keep up then. The classes separated by a single day felt overwhelming.

"As I was trying to keep up with a new alphabet, three classes a week, and 20+ vocab words every lesson, I realized I was drowning," she told me later. "I knew I needed a better way to learn vocabulary."

She was struggling to remember some vocab in class, and I said: "Fine, you like flashcards, I'll just adjust this a bit so it's just flashcards."

I didn't have to. I did have to entirely rewrite the interface, and it was better for it.

## What She Asked For

Marcia's requests were specific, and most of them came from the classroom rather than from me.

First, drop the letter names, as her teacher suggested.

Second, focus on vocabulary. After each lesson I fed her new words into the app, and she worked through them in small bites. "The small bites of work with those words started to work," she said.

Third, and later, verbs. Conjugations have always plagued her in language learning, so she had me put each conjugated form into the vocab list as its own card. In her words:

> By memorizing "you are", "he is" I was no longer trying to work through a chart in my head, but actually searched for and found the appropriate tense because i used it all the time.

She also wanted much clearer ideas of what was coming, where she was, and how much she had to do. That became a large part of the rewrite.

<!-- IMAGE REQUEST: Original pure-SRS interface (John to look for it; may not exist). If found, pair it with the current review screen. | alt: Side-by-side comparison of the early Languages for Nomads review screen, a bare flashcard with no context, and the current screen showing upcoming work, progress, and how much is left for the day. -->

## The Pace Problem

Marcia was pushing hard and fast, far faster than the app was designed for. That created some interesting balance issues.

Reviews ballooned. If she missed a day, she was looking at 60% the next day on over a hundred vocab words. That is not sustainable.

So we built a lot of very custom and finely tuned learning order techniques. It is all spaced repetition underneath, and most of that lives in the framework, but we also have to ensure a user isn't getting frustrated. There are tons of hidden distinctions between full credit and multiple levels of partial credit: just enough to push something off that you really did get wrong, without bringing it back instantly, so you can work on other things and feel progression.

It is not gamified. It is still fully grounded in the science, and there is good data to back up the methodology. We also reworked how modules progress and which ones are required, and every current course is built on that.

Then we made a decision I am glad we made: we did not bring all of that speed to a regular user.

Only Georgian was manually unlocked, with all cards, for Marcia. In the other courses you can go faster than the start, but you will start to get warnings, and eventually you get cut off. That happens even if you are perfect. You are told to wait a day.

We do intend, probably, to bring out a classroom-focused product in the future, with different limits and a different syllabus.

<!-- IMAGE REQUEST: Screenshot of the slow-down warning or the daily cut-off screen shown to a learner moving too fast. (Claude proposal; not yet confirmed by John.) | alt: Languages for Nomads screen telling a learner they have reached today's limit for new material and should come back tomorrow, even with a perfect score. -->

## From Flashcards to a Travel App

Some time in August, a bit after Marcia started learning Georgian and using the app, we decided on the name Languages for Nomads and on what it should be: a travel language app. It was great to get real-time feedback from a moderately advanced learner on a course.

It is mostly built on AWS Lambda, for scaling and low cost whenever no one is using it much. Most of the sites in the JMacLabs and The Long Way Mac portfolio run on Astro, so I built it on that as well. Astro gives a lot of flexibility over what runs on the server and what runs on the device.

Getting the iOS app to parity where parity matters was important to me. So were actual on-device features you can only get in a native app, without leaving almost anything of the web app's capability on the table. I think we hit that target pretty well. I do want to make the on-device passkey and biometrics experience smoother, because I rely on that heavily in other apps.

## Six Weeks, and a Surgery

In the last week of Georgia, health issues started. They ran through two weeks in Turkey and almost all of three weeks in Mumbai. There was a surgery. I won't go into more detail than that.

For about six weeks, there was not as much development.

## The Flight to Turkey

People travelling are going to be on planes. The ability to do your reviews while not online was really important to us, mostly because we were getting on a plane to Turkey and needed that feature.

It did not work.

Offline review worked in every single test with airplane mode. Then it hit a bug where the app would try to refresh when it *thinks* it has network connectivity but cannot actually reach the server. That is exactly what happens on a plane that broadcasts its inflight wifi network without having it set up for the flight.

We had not tested that. Airplane mode worked great.

<!-- IMAGE REQUEST: Screenshot of the app's offline state or offline indicator during a review session. | alt: Languages for Nomads review session running without a connection, with an indicator showing the app is offline and progress will sync later. -->

"Works offline" and "works when the network is lying to you" turned out to be different requirements. We had tested the first and assumed the second.

## Kuala Lumpur

We got into Kuala Lumpur on 8 November with a hard, self-imposed deadline to release a week later. I almost made it. We both work best to a deadline.

There is a reason for that beyond temperament. You can *always* find one more feature you want to add. It is an amazing feature. It changes the game and redefines the genre. And it really doesn't need to make it in this version.

It was the usual: multiple sleepless nights, and more than one "Oh, that feature was marked done. It's not done." The [next post](/blog/running-an-agent-fleet-is-a-management-job/) covers the worst of those. Nearly everything made it in.

## The Honest Score

I set out to find a way to make a language stick. Did it work for me?

Ha. No, of course not. I moved on to building the app and stopped using it myself. We unreleased the Old English and runes courses to focus on travel.

I have got my Georgian alphabet down a bit. And I am proud of a lot of the alphabet work in the app, because that has all been for me. Marcia *asked* for letter tracing, but other than recording the demo video, I am not sure she has used it. I like it. I also like the little tidbits we have on each letter, and the mouth diagrams.

<!-- IMAGE REQUEST: Screenshot of a Georgian letter page showing the tracing exercise and the per-letter tidbits. | alt: A Georgian Mkhedruli letter on screen with a stroke-order tracing guide, its pronunciation, and a short note about the letter's history. -->

<!-- IMAGE REQUEST: John's existing mouth-diagram screenshot for letter sounds. | alt: Diagram of a mouth in profile showing tongue and lip position for producing a letter's sound, shown beside the letter in the app. -->

Marcia's score is better than mine. She knows her Georgian letters. She is not using tracing right now, because we are somewhere that uses Latin lettering, but she plans to use it to learn Thai before we go back. Her summary of why it mattered:

> My world became so much easier navigating Tbilisi when I could read the signs (even roughly.)

On learning Georgian alongside the app, she said that as she kept using the tool every day, it became easier. She started recognising words when she read them, her comprehension increased rapidly, and she became more confident.

That is the result I care about. It just turned out not to be mine.

## My Favourite Feature

The feature I love most is not very useful for learning.

Every word we teach has a concept page: that meaning, in every language we teach. Open the page for "hello" and you see hello in every course at once. It does almost nothing for a learner. For a traveller, it is amazing. It is one of my favourite features.

<!-- IMAGE REQUEST: Screenshot of the concept page for "hello" showing the word across every supported language. | alt: The Languages for Nomads concept page for "hello", listing the greeting in each supported language with its script and pronunciation. -->

## What Comes Next

Homeric Greek, Old English, and Futhorc are definitely coming, but probably in their own app. That is what [Odyssey for Today](https://www.odysseyfortoday.com) is for. We also think the framework is going to work really well for other concepts and courses, so more is coming.

The travel courses have a lot more audio to add. That work deserves its own space, and the [next post](/blog/running-an-agent-fleet-is-a-management-job/) covers part of it.

Marcia has her own list. She likes where the first 300 or so words are now: there is information to read, like there was in the first version, but it is reinforced with images, spoken examples, hints, and the word used in context in a sentence. She would like to be able to say words to the app and have it help with pronunciation, especially when we are moving locations more often. And she is excited to add more words and to build vocabulary through reading passages.

I have tons more ideas. I also think it is great as it is.

## Try It

Languages for Nomads is free right now. One travel language, for the first 300 concepts, we expect to always be free. We plan to add paid tiers for future features on a subscription basis.

Marcia's one-sentence pitch for it is better than mine:

> Anyone who wants to be able to decipher signs and have basic communication skills in order to function in a society that speaks a language we support should download this app and try it out.

It is [on the App Store](https://apps.apple.com/us/app/languages-for-nomads/id6811356501).

What started as a personal project became my wife's learning tool, and then my first App Store release. I have been on teams with software, including App Store releases. I had never done it myself. The [third post](/blog/nothing-was-where-i-expected/) is about what that taught me.

## Further Reading

- Nicholas J. Cepeda, Harold Pashler, Edward Vul, John T. Wixted, and Doug Rohrer, ["Distributed Practice in Verbal Recall Tasks: A Review and Quantitative Synthesis"](https://pubmed.ncbi.nlm.nih.gov/16719566/), *Psychological Bulletin*, 2006. The meta-analysis behind most modern thinking on how far apart reviews should be spaced.
- Michael Nielsen, ["Augmenting Long-term Memory"](https://augmentingcognition.com/ltm.html), 2018. A long, practical essay on living with a spaced repetition system, from someone who actually did it.
