---
title: 'Languages for Nomads: A Language App for Two'
date: '2026-11-22T00:00:00.000Z'
published: false
summary: >-
  I suck at learning languages, so I built an app. My wife learned Georgian with
  it. I didn't.
description: >-
  How a personal experiment with Old English and runes became a flashcard tool
  for my wife's Georgian classes, and then my first App Store release: Languages
  for Nomads.
tags:
  - languages for nomads
  - language learning
  - spaced repetition
  - travel
  - product development
  - ios
  - offline-first
author: John MacDonald
categories:
  - Technology
  - Travel
image:
  src: >-
    /assets/images/languages-for-nomads-a-language-app-for-two-hero-1536x864.webp
  alt: >-
    A blank phone, a fanned stack of flashcards with a violet card on top, a
    blank boarding pass and a luggage tag on a dark tabletop, under a dotted
    violet flight arc.
---
> **EDITOR:** On the IMAGE REQUEST note above "I suck, badly, at learning languages" (hero photo, "Photo (John will arrange) of Languages for Nomads open on an iPhone"): Existing IMAGE REQUEST is the hero candidate; front matter has no image field yet. Resolve or drop before publish.

> **IMAGE REQUEST:** Photo (John will arrange) of Languages for Nomads open on an iPhone in a real travel setting, ideally with local script visible in the scene, such as a street sign, café menu, or transit board. | alt: An iPhone showing a Languages for Nomads review card, held up in a busy street with signs in the local script visible behind it.

I suck, badly, at learning languages. I am also fascinated by them, which is an unfortunate combination for a full-time traveller. I have spent months at a time immersed in other languages and managed "good morning" by the end.

This summer we were in Tbilisi, Georgia, and I was feeling like I needed something new. I always enjoy learning new things. So I started building an app to teach myself Old English and Futhorc runes, partly as a challenge: could I find a way to make a language actually stick?

That app is now [Languages for Nomads](https://languagesfornomads.com), and it is [on the App Store](https://apps.apple.com/us/app/languages-for-nomads/id6811356501). It is a personal app, written for the two of us, that we decided to release.

## An Impossible Deadline

The very first version was Old English and runes, and then Homeric Greek. It lived in an earlier repo, started in early July, and the Greek was aimed squarely at the release of Christopher Nolan's *The Odyssey* on 17 July.

That was an absolutely impossible deadline. A fully AI-written Homeric Greek module from that effort still exists, unreleased. It will come back around.

The early version was pure spaced repetition. I liked the UI. It was also a bit janky.

## Marcia Hated It

My wife, Marcia, tried it early. She did not like it.

> I was immediately frustrated that I had to memorize the names of letters and what they sounded like. You were excited, and I felt this had a lot of promise, so I tried reading the cards which were dry and did not hold my attention well.

Then I added Georgian, and Marcia started giving me real feedback. At the start of September she began classes, in person, in Tbilisi, and started using it intensely.

Each class was a long block, with pages and pages of homework. Weekends gave her two days between classes, and she felt she could keep up then. The classes separated by a single day felt overwhelming.

"As I was trying to keep up with a new alphabet, three classes a week, and 20+ vocab words every lesson, I realized I was drowning," she told me later. "I knew I needed a better way to learn vocabulary."

She was struggling to remember some vocab in class, and I said: "Fine, you like flashcards, I'll just adjust this a bit so it's just flashcards."

It turned out I was wrong. I did have to entirely rewrite the interface, and it was better for it.

## What She Asked For

Marcia's requests were specific, and most of them came from her classroom.

First, drop the letter names, as her teacher suggested.

Second, focus on vocabulary. After each lesson I fed her new words into the app, and she worked through them in small bites. "The small bites of work with those words started to work," she said. I took photos of her lesson handouts and had Claude Code extract the vocabulary, and only the vocabulary: no translations, no images. The lessons were geared around a university course, so we massaged the words to cover concepts and meanings for our travel.

Third, much clearer ideas of what was coming, where she was, and how much she had to do. That became a large part of the rewrite.

Fourth, and later, verbs. Conjugations have always plagued her in language learning, so she had me put each conjugated form into the vocab list as its own card.

> By memorizing "you are", "he is" I was no longer trying to work through a chart in my head, but actually searched for and found the appropriate tense because I used it all the time.

> **EDITOR:** On the IMAGE REQUEST note below "That became a large part of the rewrite" ("Original pure-SRS interface (John to look for it; may not exist)"): Prior notes recommend keeping at most 3 screenshot requests (offline, cut-off, concept page). This one may not exist; decide.

> **IMAGE REQUEST:** Original pure-SRS interface (John to look for it; may not exist). If found, pair it with the current review screen. | alt: Side-by-side comparison of the early Languages for Nomads review screen, a bare flashcard with no context, and the current screen showing upcoming work, progress, and how much is left for the day.

## The Pace Problem

Marcia was pushing hard and fast, far faster than the app was designed for.

Reviews ballooned. If she missed a day, she was scoring 60% the next day on over a hundred vocab words. That is not sustainable.

<figure class="post-image">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-review-queue-1536x864.webp" alt="Review load chart over four days. The steady daily use line stays flat and low. The missed a day line matches it on days 1 and 2, drops to zero on the skipped day 3, then spikes on day 4 to a backlog far above the steady line." loading="lazy" />
</figure>

So we built a lot of very custom and finely tuned learning order techniques. It is all spaced repetition underneath, and most of that lives in the framework (FSRS), but we also have to ensure a user isn't getting frustrated. There are tons of hidden distinctions between full credit and multiple levels of partial credit: just enough to push something off that you really did get wrong, without bringing it back instantly, so you can work on other things and feel progression. Partial credit depends on the hints you used, like images or example sentences, and there is typo-fixing code built around your keyboard layout.

It is not gamified. It is still fully grounded in the science, and there is good data to back up the methodology.

We made a decision I am glad we made: we did not bring all of that speed to a regular user.

Only Marcia's account was manually unlocked, with all Georgian cards. In the other courses you can go faster than most spaced repetition apps allow, but you will start to get stronger and stronger warnings, and eventually it stops offering new lessons. That happens even if you are perfect.

> **IMAGE REQUEST:** Screenshot of the slow-down warning or the daily cut-off screen shown to a learner moving too fast. | alt: Languages for Nomads screen telling a learner they have reached today's limit for new material and should come back tomorrow, even with a perfect score.

## From Flashcards to a Travel App

Some time in August, a bit after Marcia started using the app for Georgian, we decided on the name Languages for Nomads and on what it should be: a travel language app. It was great to get real-time feedback from a moderately advanced learner on a course.

We also reworked the modules around travel: a standard travel syllabus of concepts, shared by every course.

<figure class="post-image">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-architecture-1536x864.webp" alt="Architecture diagram. The web and iOS clients are the same site, and both keep an offline cache of the review queue and an outbox of answers. CloudFront and S3 serve the Astro and React site. API Gateway sends the review queue down and takes answers up, backed by AWS Lambda, DynamoDB and Cognito." loading="lazy" />
</figure>

Languages for Nomads is a web app and a native iOS app. It is mostly built on AWS Lambda, for scaling and low cost whenever no one is using it much. Most of the sites in the JMacLabs and [The Long Way Mac](https://thelongwaymac.com) portfolio run on Astro, so I built it on that as well. Astro gives a lot of flexibility over what runs on the server and what runs on the device.

Getting the iOS app to parity where parity matters was important to me. So were actual on-device features you can only get in a native app, while keeping nearly all of the web app's capability. I think we hit that target pretty well. I do want to make the on-device passkey and biometrics experience smoother, because I rely on that heavily in other apps.

## The Flight to Turkey

People travelling are going to be on planes. The ability to do your reviews while not online was really important to us, mostly because we were getting on a plane to Turkey and needed that feature.

It did not work.

<figure class="post-image">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-connectivity-1536x864.webp" alt="Three states. Online: phone and server connected, works. Airplane mode: phone with local flashcards and no server, works offline. Wi-Fi with no route: phone shows Wi-Fi but cannot reach the server, failed." loading="lazy" />
</figure>

Offline review worked in every single test with airplane mode. Then it hit a bug where the app would try to refresh when it *thought* it had network connectivity but could not actually reach the server. That is exactly what happens on a plane that broadcasts its inflight wifi network without having it set up for the flight. On the plane, it was a pure white screen.

> **IMAGE REQUEST:** Screenshot of the app's offline state or offline indicator during a review session. | alt: Languages for Nomads review session running without a connection, with an indicator showing the app is offline and progress will sync later.

"Works offline" and "works when the network is lying to you" turned out to be different requirements. We had tested the first and assumed the second. We fixed it before shipping.

## Six Weeks, and a Surgery

In the last week of Georgia, health issues started. They ran through two weeks in Turkey and almost all of three weeks in Mumbai. There was a surgery.

There were three weeks with very little development. Three weeks reduced.

## Kuala Lumpur

We got into Kuala Lumpur on 8 November with a hard, self-imposed deadline to release a week later. I almost made it. We both work best to a deadline.

There is a reason for that beyond temperament. You can *always* find one more feature you want to add. It is an amazing feature. It changes the game and redefines the genre. And it really doesn't need to make it in this version.

It was the usual: multiple sleepless nights, and more than one "Oh, that feature was marked done. It's not done." The next post covers the worst of those. Nearly everything made it in anyway.

## The Honest Score

I set out to find a way to make a language stick. Did it work for me?

Ha. No, of course not. I moved on to building the app and stopped using it myself. We unreleased the Old English and runes courses to focus on travel.

I have got my Georgian alphabet down a bit. And I am proud of a lot of the alphabet work in the app, because that has all been for me. I also like the little tidbits we have on each letter, and the mouth diagrams.

> **IMAGE REQUEST:** Screenshot of a Georgian letter page showing the tracing exercise and the per-letter tidbits. | alt: A Georgian Mkhedruli letter on screen with a stroke-order tracing guide, its pronunciation, and a short note about the letter's history.

> **IMAGE REQUEST:** John's existing mouth-diagram screenshot for letter sounds. | alt: Diagram of a mouth in profile showing tongue and lip position for producing a letter's sound, shown beside the letter in the app.

Marcia's score is better than mine. She knows her Georgian letters. She is not using tracing right now, because we are in Malaysia, which uses Latin lettering, but she plans to use it the next time we are in Thailand.

> My world became so much easier navigating Tbilisi when I could read the signs (even roughly.)

## My Favourite Feature

The feature I love most is not very useful for learning.

Every word we teach has a concept page: that meaning, in every language we teach. Open the page for "hello" and you see hello in every course at once. It does almost nothing for a learner. For a traveller, it is amazing. It is one of my favourite features.

> **IMAGE REQUEST:** Screenshot of the concept page for "hello" showing the word across every supported language. | alt: The Languages for Nomads concept page for "hello", listing the greeting in each supported language with its script and pronunciation.

## What Comes Next

Homeric Greek, Old English, and Futhorc are definitely coming, but probably in their own app. That is what [Odyssey for Today](https://www.odysseyfortoday.com) is for. We also think the framework is going to work really well for other concepts and courses, so more is coming.

We do intend, probably, to bring out a classroom-focused product in the future, with different limits and a different syllabus.

The travel courses have a lot more audio to add. That work deserves its own space, and I'll talk about our audio process in future posts.

I have tons more ideas. I also think it is great as it is.

## Try It

Languages for Nomads is free right now. The initial travel phrases will always be free. We plan to add paid tiers for future features on a subscription basis.

Marcia's one-sentence pitch for it is better than mine:

> Anyone who wants to be able to decipher signs and have basic communication skills in order to function in a society that speaks a language we support should download this app and try it out.

I have been on teams that shipped App Store releases. I had never done one myself. Now I have.

It is [on the App Store](https://apps.apple.com/us/app/languages-for-nomads/id6811356501) and at [languagesfornomads.com](https://languagesfornomads.com).

## Further Reading

- Nicholas J. Cepeda, Harold Pashler, Edward Vul, John T. Wixted, and Doug Rohrer, ["Distributed Practice in Verbal Recall Tasks: A Review and Quantitative Synthesis"](https://pubmed.ncbi.nlm.nih.gov/16719566/), *Psychological Bulletin*, 2006. The meta-analysis behind most modern thinking on how far apart reviews should be spaced.
- Mark A. McDaniel, Henry L. Roediger III, and Kathleen B. McDermott, ["Generalizing Test-Enhanced Learning from the Laboratory to the Classroom"](https://profiles.wustl.edu/en/publications/generalizing-test-enhanced-learning-from-the-laboratory-to-the-cl/), *Psychonomic Bulletin & Review*, 2007. Producing an answer yourself beats picking one from a list.
- Jeffrey D. Karpicke and Henry L. Roediger III, ["The Critical Importance of Retrieval for Learning"](https://pubmed.ncbi.nlm.nih.gov/18276894/), *Science*, 2008. Practising retrieval, not restudying, is what makes something stick.
- John Dunlosky, Katherine A. Rawson, Elizabeth J. Marsh, Mitchell J. Nathan, and Daniel T. Willingham, ["Improving Students' Learning With Effective Learning Techniques"](https://scholars.duke.edu/publication/954654), *Psychological Science in the Public Interest*, 2013. A review of ten common study techniques. Practice testing and spaced practice came out on top.
- Burr Settles and Brendan Meeder, ["A Trainable Spaced Repetition Model for Language Learning"](https://aclanthology.org/P16-1174/), *ACL*, 2016. Duolingo fitting a forgetting model to real learner data.
- Michael Nielsen, ["Augmenting Long-term Memory"](https://augmentingcognition.com/ltm.html), 2018. A long, practical essay on living with a spaced repetition system, from someone who actually did it.
- Junyao Ye, Jingyong Su, and Yilong Cao, ["A Stochastic Shortest Path Algorithm for Optimizing Spaced Repetition Scheduling"](https://doi.org/10.1145/3534678.3539081), *KDD*, 2022. The research behind FSRS.
