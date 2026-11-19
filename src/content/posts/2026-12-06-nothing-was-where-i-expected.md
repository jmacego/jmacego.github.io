---
title: "Nothing Was Where I Expected: Shipping My First App Store Release Alone"
date: 2026-12-06
description: "I had shipped App Store releases with teams for years, but never on my own. Releasing Languages for Nomads showed me how much invisible work a team quietly absorbs for its leaders."
categories: [Leadership, Technology]
tags: [app store, ios, invisible work, privacy, localisation, product launch, languages for nomads]
published: false
---

<!-- IMAGE REQUEST: Photo of Marcia's App Store notebook, one open page with highlighter marks and post-it flags, if she agrees. Real photo only; no photo means no image. | alt: An open notebook of handwritten notes on Apple's App Store submission rules, organised into sections with highlighter marks and coloured post-it flags along the page edge. -->

I have been on teams with software for a long time, including App Store releases. I had never done one myself.

[Languages for Nomads](/blog/languages-for-nomads-a-language-app-for-two/) changed that. It is a personal app Marcia and I built for the two of us, and in November it became my first solo App Store release.

The single most useful thing I can tell you about that experience is this: *nothing was where I expected.* I cannot say that often enough.

<!--more-->

This is the third of three posts. The [first](/blog/languages-for-nomads-a-language-app-for-two/) covers how the app came to be. The [second](/blog/running-an-agent-fleet-is-a-management-job/) covers the agent fleet that built most of it. This one is about the part that no agent, and no amount of prior experience on a team, prepared me for.

## Every Role Was Mine

On past team releases, someone else did most of this work. A release manager. Someone in marketing. Legal, for the privacy policy.

This time, all of those were mine.

That included a lot of time spent against fairly obscure, to me, European privacy law. It included naming, copy, screenshots, localisation, privacy disclosures, and the review itself.

## The Easy Parts Were Easy

Some things went better than I expected.

Setting up the developer account, signing, and TestFlight was super easy. It is documented, and AI handled it with ease.

The hard part was everything around the code.

## Weeks of Working Out What Goes Where

The Apple App Store submission process probably makes a lot of sense to someone doing a lot of apps. I know the next release is going to go pretty well.

But it was weeks of trying to sort out what needed to be filled out, what would be displayed where, how to localise, what was required for this, and what privacy option affected that display.

None of it is hidden, exactly. It is scattered. Every page answers its own question well and assumes you already know which question to ask.

## Naming

Naming was its own project. We workshopped names on and off for weeks.

The name originally didn't have the "s". I kept making the typo on the domain name, so I bought the second domain too. Then we workshopped between ourselves and friends before opting for the plural.

The capybara came early on. Sunway Putra mall in Kuala Lumpur gave Marcia a capybara keychain after hosting an "exotic" animal zoo for a few days, which included things like an American skunk and a few other animals familiar to us. I have no idea why a Malaysian mall was giving out stuffed South American rodents as keychains, but we felt if it was that international we wanted something similar. You'd be hard pressed, I think, to see any resemblance, and their mascot is a giant inflatable (and furry!) maneki-neko with a bell, but we thought it was fun as a concept.

<!-- TODO(John): Confirm how the capybara appears in LFN (app icon, mascot, or both) and the order of events: "The Capybara was early on" versus the KL keychain arriving in November. Adjust this section to match. -->

## Privacy Labels

The privacy section is actually pretty important.

I am almost entirely certain that we show up as taking more data than we do. We have absolutely no sharing with third parties. We even do analytics wholly in-house across our site portfolio.

But web logs have your IP address. Every single web server online does. That is technically coarse location information, right?

It is also almost useless for geolocation. Just ask the family on the Kansas farm. For years, MaxMind, a widely used IP geolocation database, assigned any US address it could not place to a default point near the geographic centre of the country, rounded to 38.0000, -97.0000. That point fell on a farm near Potwin, Kansas. More than 600 million IP addresses mapped there. Over roughly a decade, the people living there were visited by FBI agents, federal marshals, IRS collectors, police looking for runaway children, and ambulances looking for people in crisis, all because of a rounding decision in a database. Kashmir Hill's reporting for Fusion in 2016 made it a national story, and the company said it would move its defaults into bodies of water.

That is what "coarse location" from an IP address is worth. It still goes on the label.

In the end, I went with everything I thought there was a possibility of being dinged on.

There is one more wrinkle. We did not ship the newsletter opt-in in version one, so there is currently no way to sign up. But it is listed in the privacy disclosures, so that we can potentially ship it mid-cycle, if I can figure out what you are allowed to do in the EU.

<!-- IMAGE REQUEST: Screenshot of the App Privacy section as it displays on the live LFN App Store listing. (Claude proposal; not yet confirmed by John.) | alt: The App Privacy section of the Languages for Nomads App Store page, listing the data categories declared, including coarse location. -->

## Where the Agents Helped, and Where They Didn't

After days of my own time on it, I had multiple agents in web browsers picking through it with me.

They were almost zero help in identifying what we needed to do to submit. They were quite good at ensuring everything *was* filled out afterwards.

That split is worth noticing. Agents are good at checking work against a list. They are much weaker at building the list when the knowledge is spread across dozens of pages and depends on context that lives in your head.

## Marcia's Notebook

So I finally asked Marcia just to read it all: line by line, page by page, every single sublink.

It took her three days. She wrote all of the notes down in a notebook. She described it like this:

> This was like a school assignment. You and I needed to understand the documentation, and it was somewhat scattered, so I decided I needed to grab a notebook, some highlighters and post-it flags and handle it like a textbook I had to understand.

Her method mattered as much as her persistence. At first she clicked on too many blue links, which just confused her. What worked was reading the whole page, taking notes, and then going back to click only the links that still looked useful.

> I think there is so much information added in those blue links that it was overwhelming. Digesting the whole page, then clicking the link for more information was the only way to chunk it in an understandable way for me.

At the end, she could explain it, and we had a notebook with the information outlined so we could refer to it.

That is the kind of work a good team does for its leaders constantly, and that leaders rarely see. Somebody reads all of it. Somebody organises it. Somebody hands you a version you can act on.

## The Subtitle Trap

Even with the notebook, it still took me a day and a half to work out how to do a localised product tagline.

Despite looking *exactly* the same there, you have to go to another place, click the plain text that is *not* a dropdown until after you click it, and select another language for the subtitle field, on a different page, for its plain en-US text to now become a dropdown.

I shook my fist at the screen.

<!-- IMAGE REQUEST: Two App Store Connect screenshots of the subtitle localisation trap: first the plain-text subtitle field, then the same field as a language dropdown after a second language has been added elsewhere. | alt: Two App Store Connect screens side by side, the first showing the subtitle as plain text with no language option, the second showing the same field after adding a language, now a dropdown listing locales. -->

## Store Graphics

Roughly 20 to 30 hours went into search images, a header, and the scripts to take and create the localised screenshots.

There is still no header or search image in the App Store.

<!-- IMAGE REQUEST: A grid of the localised App Store screenshots from the 1.0 App Store asset set. | alt: A grid of Languages for Nomads App Store screenshots, the same screens repeated in several interface languages. -->

## One Hour Out

We had a small mistake in the original English copy, and it had already been localised into every language. So there is a section, in all languages, that is AI-written with zero native-speaker validation. Another model from another vendor checked it, but we were an hour out from our self-imposed deadline.

I don't remember which sentence it is. I hope it's right!

## The Review Itself

We agonised. The review itself took about 90 minutes.

Nearly all of that time, I suspect, went on our screenshots, documentation, and similar. They did hit the privacy page multiple times.

## Fairness to Apple

Honestly, Apple's individual documentation pages are quite good. The problem was never the quality of any one page. It was knowing which pages existed, in what order they mattered, and how a choice in one place changed what showed up in another.

That is also what experience on a team gives you. Somebody has already built the map.

## Version 1.1

1.1 is going to be a much lower-stress release. We will still work out a planned feature list and a series of sprints to get there. But having done everything once in App Store Connect and the developer portal, it is much more familiar. We have a game plan.

Marcia did ask me recently whether she should throw out the notebook. I said to keep it.

## What I Understand Now

I have spent a long time leading teams that shipped software. I thought I understood the shape of a release.

I understood the shape. I did not understand the weight. The developer account took no time at all. The words around the app, the privacy disclosures, the localised tagline, and the graphics took weeks. A team absorbs that work so quietly that its leaders can approve it for years without ever feeling it.

<!-- TODO(John): your own takeaway for leaders, if any. -->

## What's Next

Before 1.1, my goal is an iOS version of [PlotThing](https://plotthing.com), the writing tool I built for myself and still use. I have worked on it on and off. Its markdown-first, human-readable-in-anything formats work really well with iCloud's native file sync.

I *love* PlotThing's cloud backups, account matching, and cross-device and cross-platform capabilities, but they are somewhat expensive to provide to people. A purely on-device version that backs up natively to your existing iCloud account, and recovers when a device is lost, would, I think, fill a niche for a lot of people without any recurring cost to me. So I see it as a completely free offering. People can buy in for all of the other features. But an author just having fun on an iPad could use a really solid professional tool that does a lot of things I desperately wish other, very expensive tools offered.

This time, at least, I will know where things are.

<!-- TODO(John): Decide whether PlotThing iOS closes this post or becomes its own post. If it moves, end on the 1.1 section and the notebook. -->

## Further Reading

- Kashmir Hill (Fusion), excerpted by *The Week*, 2016, ["How an Internet Mapping Glitch Turned This Kansas Farm Into Digital Hell"](https://theweek.com/articles/624040/how-internet-mapping-glitch-turned-kansas-farm-into-digital-hell). The full story of the Potwin farm and the default coordinate behind it.
- Apple Developer, ["App Privacy Details on the App Store"](https://developer.apple.com/support/app-privacy-on-the-app-store/). The official guide to the privacy label questions, worth reading in full before you start, not after.
- Apple Developer, ["App Review Guidelines"](https://developer.apple.com/app-store/review/guidelines/). The rules the 90-minute review is checking against.
