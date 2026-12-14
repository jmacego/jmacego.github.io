---
title: 'Languages for Nomads: A Language App for Two'
date: '2026-12-14T00:00:00.000Z'
published: true
summary: >-
  I suck at learning languages, so I built an app. My wife learned Georgian with
  it. I didn't.
description: >-
  How a personal experiment with Old English and runes became a flashcard tool
  for my wife's Georgian classes, then a travel language app with 13 courses:
  Languages for Nomads.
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
    /assets/images/languages-for-nomads-a-language-app-for-two-hero-wide-1536x593.webp
  alt: >-
    The capybara mascot, in a hoodie printed with greetings in many languages,
    waves at a smiling woman serving nasi goreng outside a Balinese temple gate,
    with rice terraces and a volcano behind.
---
I suck, badly, at learning languages. I am also fascinated by them, which is an unfortunate combination for a full-time traveller. I have spent months at a time immersed in other languages and managed "good morning" by the end.

<!--more-->

<figure class="post-image post-image-inline post-image-right">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-review-original-755x1536.webp" alt="The original review screen: the Old English word þū, a Your answer box and a row of special-character keys, under a Vocabulary, Reading band." loading="lazy" />
</figure>

This summer we were in Tbilisi, Georgia, and I was feeling like I needed something new. I always enjoy learning new things. So I started building an app to teach myself Old English and Futhorc runes, partly as a challenge: could I find a way to make a language actually stick?

That app is now [Languages for Nomads](https://languagesfornomads.com), and it is [on the App Store](https://apps.apple.com/us/app/languages-for-nomads/id6811356501). It is a personal app, written for the two of us, that we decided to release.

The very first version was Old English and runes, and then Homeric Greek. It lived in an earlier repo, started in early July, and the Greek was aimed squarely at the release of Christopher Nolan's *The Odyssey* on 17 July.

That was an absolutely impossible deadline. A fully AI-written Homeric Greek module from that effort still exists, unreleased. It will come back around.

The early version was pure spaced repetition. I liked the UI. It was also a bit janky.

Spaced repetition is similar to flashcards, but it introduces new concepts at a steady pace and works out, in real time, how much time a learner needs to spend on old concepts to retain them. You could, of course, review every single concept every time you review. But your reviews would get longer and longer and longer. Or you could only introduce new things and put it on the learner to manage their own study strategy. Both of those are likely to fail for most people. So we introduce new concepts steadily and check recall on old ones. If a learner gets it right, the next time they see that concept usually moves further out. From later the same day, to the next day, to eventually months. Just enough so you don't forget it.

## Marcia Hated It

In late July I added Georgian, and my wife, Marcia, started giving me real feedback.

She did not like it.

> I was immediately frustrated that I had to memorize the names of letters and what they sounded like. \[John was\] excited, and I felt this had a lot of promise, so I tried reading the cards which were dry and did not hold my attention well. I could not remember the letter names for the life of me and I became disenchanted quickly.

But the feedback was still very important. For me, as the one developing it, it's very easy to overlook rough edges. Honestly, it's very easy for me to overlook entirely bad design choices that a normal person would never even consider valid! If you are someone from an engineering background, or someone who works or lives or interacts with an engineer... you may know what I mean.

## What She Asked For

<figure class="post-image post-image-inline post-image-left">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-georgian-letter-707x1536.webp" alt="The Georgian letter ბ (bani), with a Trace it button, its review history, and a short lesson on its sound and shape." loading="lazy" />
</figure>

At the start of August she began classes, in person, in Tbilisi, and started using it intensely.

Each class was a long block, with pages and pages of homework. Weekends gave her two days between classes, and she felt she could keep up then. The classes separated by a single day felt overwhelming.

"As I was trying to keep up with a new alphabet, three classes a week, and 20+ vocab words every lesson, I realized I was drowning," she told me later. "I knew I needed a better way to learn vocabulary."

Paper flashcards have always been one of her main ways to learn. But when you review everything, the deck keeps growing: she learns the early cards well, and the later ones don't come up often enough.

She was struggling to remember some vocab in class, and I said: "Fine, you like flashcards, I'll just adjust this a bit so it's just flashcards."

It turned out I was wrong: it was not a small adjustment. I had to entirely rewrite the interface, and it was better for it.

She found it extremely useful alongside her classes. The rote learning in a curriculum built for university students wasn't working for someone over 50, but the app was.

> As I got using the tool every day, it became easier. I started recognizing words when I read them and my comprehension increased rapidly. I was more able to keep up with the work and I started becoming more confident.
>
> I really like where we are right now for the first 300 or so words. There is information to read like there was in the first version, but it is enforced with images, spoken example, hints, and the word used in context in a sentence.

Marcia's requests were specific, and most of them came from her classroom.

First, drop the letter names, as her teacher suggested.

Second, focus on vocabulary. After each lesson I fed her new words into the app, and she worked through them in small bites. "The small bites of work with those words started to work," she said. I took photos of her lesson handouts and had Claude Code extract the vocabulary, and only the vocabulary: no translations, no images. The lessons were geared around a university course, so we massaged the words to cover concepts and meanings for our travel.

Third, much clearer ideas of what was coming, where she was, and how much she had to do. That became a large part of the rewrite.

The dashboard improved, and with those improvements came a lot of behind-the-scenes algorithm work. The more you can see, the better you understand where you want to go, and her feedback helped me write the app to take a user there.

Fourth, and later, verbs. Conjugations have always plagued her in language learning, so she had me put each conjugated form into the vocab list as its own card.

> By memorizing "you are", "he is" I was no longer trying to work through a chart in my head, but actually searched for and found the appropriate tense because I used it all the time.

## How It Works

Marcia was pushing hard and fast, far faster than the app was designed for.

<figure class="post-image post-image-inline post-image-right">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-review-queue-1536x864.webp" alt="Review load chart over four days. The steady daily use line stays flat and low. The missed a day line matches it on days 1 and 2, drops to zero on the skipped day 3, then spikes on day 4 to a backlog far above the steady line." loading="lazy" />
</figure>

Reviews ballooned. If she missed a day, she was scoring 60% the next day on over a hundred vocab words. That is not sustainable.

So we built a lot of very custom and finely tuned learning order techniques. It is all spaced repetition underneath, and most of that lives in the framework (FSRS), but we also have to ensure a user isn't getting frustrated. There are tons of hidden distinctions between full credit and multiple levels of partial credit: just enough to push something off that you really did get wrong, without bringing it back instantly, so you can work on other things and feel progression. Partial credit depends on the hints you used, like images or example sentences, and there is typo-fixing code built around your keyboard layout.

It is not gamified. It is still fully grounded in the science, and there is good data to back up the methodology.

We made a decision I am glad we made: we did not bring all of that speed to a regular user.

Only Marcia's account was manually unlocked, with every Georgian card available at once. She is enrolled in three languages right now. In the other courses you can go faster than most spaced repetition apps allow, but you will start to get stronger and stronger warnings, and eventually it stops offering new lessons. That happens even if you are perfect, and it tells you to come back tomorrow.

<figure class="post-image post-image-inline post-image-left">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-architecture-1536x864.webp" alt="Architecture diagram. The web and iOS clients are the same site, and both keep an offline cache of the review queue and an outbox of answers. CloudFront and S3 serve the Astro and React site. API Gateway sends the review queue down and takes answers up, backed by AWS Lambda, DynamoDB and Cognito." loading="lazy" />
</figure>

Languages for Nomads is a web app and a native iOS app. It is mostly built on AWS Lambda, for scaling and low cost whenever no one is using it much. Most of the sites in the JMacLabs and [The Long Way Mac](https://thelongwaymac.com) portfolio run on Astro, so I built it on that as well. Astro gives a lot of flexibility over what runs on the server and what runs on the device.

Getting the iOS app to parity where parity matters was important to me. So were actual on-device features you can only get in a native app, while keeping nearly all of the web app's capability. I think we hit that target pretty well. I do want to make the on-device passkey and biometrics experience smoother, because I rely on that heavily in other apps.

## Building It for Travel

<figure class="post-image post-image-inline post-image-right">
  <img src="/assets/images/languages-for-nomads-a-language-app-for-two-concept-airport-707x1536.webp" alt="The concept page for &quot;airport&quot;, with an airport illustration and the word in Brazilian Portuguese, Czech and English, each with female and male audio." loading="lazy" />
</figure>

Alongside her classes, we reworked the modules around travel: a standard travel syllabus of concepts, shared by every course.

We also reworked a lot of how modules progress and which ones are required, and all the current courses are built on that.

By the end of her intensive classes, she was a moderately advanced learner, and it was great to get her real-time feedback.

The feature I love most is not very useful for learning.

Every word we teach has a concept page: that meaning, in every language we teach. Open the page for "airport" and you see airport in every course at once. It does almost nothing for a learner. For a traveller, it is amazing. It is one of my favourite features.

People travelling are going to be on planes. The ability to do your reviews while not online was really important to us, mostly because we were getting on a plane to Turkey and needed that feature.

It did not work.

Offline review worked in every single test with airplane mode. Then it hit a bug where the app would try to refresh when it *thought* it had network connectivity but could not actually reach the server. That is exactly what happens on a plane that broadcasts its inflight wifi network without having it set up for the flight. On the plane, it was a pure white screen.

"Works offline" and "works when the network is lying to you" turned out to be different requirements. We had tested the first and assumed the second. We fixed it before shipping.

## Getting to Release

In the last week of Georgia, Marcia started having health issues. They ran through two weeks in Turkey, where development slowed, and almost all of three weeks in Mumbai, where there was a surgery and development almost stopped.

The app mattered much less than finding doctors, getting blood work, and sorting which prescriptions were urgent and which pharmacy had them. There were two different specialists and a radiologist, and India has a huge panel of pre-surgery blood work. I expect I'll write a whole post on carbon-copy forms in triplicate and making appointments with only US and Singapore SIM cards in a very hands-on country. So the app release got delayed, and we also got a crash course in what it's like for a learner to return to the app without three weeks of lessons and try to resume.

Standard spaced repetition handles that poorly. We improved ours. Life happens.

We got into Kuala Lumpur on 8 November with a hard, self-imposed deadline to release a week later. It went live on 15 November. We both work best to a deadline.

There is a reason for that beyond temperament. You can *always* find one more feature you want to add. It is an amazing feature. It changes the game and redefines the genre. And it really doesn't need to make it in this version.

It was the usual: multiple sleepless nights, and more than one "Oh, that feature was marked done. It's not done." Nearly everything made it in anyway.

## Try It

Did it stick for me? Not yet. I got too engrossed in the process of building, which I mostly enjoyed immensely. So having my wife as a user was invaluable. I'll try again; I think it's the right tool for me to learn with.

Languages for Nomads is free right now. It has 13 travel courses, each with its alphabet and about 300 travel concepts: Brazilian Portuguese, Czech, French, Georgian, German, Indonesian, Latin American Spanish, Malay, Polish, Russian, Thai, Turkish and Vietnamese. The initial travel phrases will always be free. We plan to add paid tiers for future features on a subscription basis.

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
