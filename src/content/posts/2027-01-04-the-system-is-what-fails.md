---
title: The System Is What Fails
date: '2027-01-04'
published: false
tags:
  - systems thinking
  - reliability
  - incident response
  - aviation
  - healthcare
  - leadership
categories:
  - Leadership
  - Technology
---
> **EDITOR:** How this draft works. Boxes like this one are notes for you and get deleted. Plain paragraphs are drafted detail for you to edit, cut or rewrite. The title and headings are placeholders. Quotes and numbers in the plain paragraphs were checked against the sources.

> **EDITOR:** Opening is yours: the knee. What you told me: "medicine includes the simple things like writing left and right on knees before surgery. Or YES/NO I think actually is what they did. I had knee surgery at 20... so 2002?" Worth adding if you remember it: who wrote on you, whether they asked you which knee first, and what you thought of it at the time.

<!--more-->

> **EDITOR:** Where you learned this, also yours. What you told me: your family is medical, you studied human anatomy, you are a pilot and studied aviation. Medicine: "I think in school". Aviation: "just in discussing with other pilots and such I think, but also likely my flight instructors Phil and Chris". Decide whether to name them.

## Yes and No

In 1998 the American Academy of Orthopaedic Surgeons started a campaign called Sign Your Site. It asked surgeons to put their initials on the correct spot before they operated. On 1 July 2004 the Joint Commission, which accredits hospitals in the US, made it mandatory as part of three steps: check the patient and the procedure beforehand, mark the site, and stop for a time-out right before starting.

What you write matters as much as writing something. An X seems obvious until you ask what it means. Is it "cut here" or "not this one"? A 2009 review of the rules lists the X as a mistake for exactly that reason. It asks for a word nobody can misread, like YES, in permanent marker, with the surgeon's initials next to it.

Nobody came up with this because surgeons don't know left from right. They came up with it because someone who knows left from right perfectly well will still, on some morning, with some patient already draped and asleep, get it wrong.

And the marker wasn't enough on its own. Pennsylvania hospitals and surgical centers reported 25 wrong-site knee procedures in the nine years after those rules took effect, and 23 of them were on the wrong knee. In 15 of those, the mistake was an injection of local anesthetic into the wrong knee at the very start. The needle usually went in before anyone had stopped for a proper time-out.

> **EDITOR:** Sources for this section: [campaign history](https://pmc.ncbi.nlm.nih.gov/articles/PMC6947675/), [the 2009 review](https://pmc.ncbi.nlm.nih.gov/articles/PMC2712460/), [the Pennsylvania advisory](https://patientsafety.pa.gov/ADVISORIES/Pages/201503_19.aspx). Engineering parallel if you want it: the check has to sit in front of the first irreversible step, not the one everybody thinks of as the operation.

## Six Weeks Earlier

> **EDITOR:** Pilot section. Your own story goes here if you have one: a checklist, a controller or an instructor that caught something, or a NASA report you filed.

On 1 December 1974, TWA Flight 514 was inbound to Dulles through cloud and turbulence. The crew misunderstood a clearance, descended too early, and hit a mountain in Virginia. Everyone on board was killed.

Six weeks earlier, a United crew had made the same mistake on an approach to the same airport, at night. They got away with it, and only found out after they landed. They reported it to their company, and United sent a warning to all of its own pilots. There was no way to send it to anyone else's.

That gap is why the Aviation Safety Reporting System exists. The FAA wanted a national system, and realized that pilots were not going to confess mistakes to the agency that could take away their license. So it asked NASA to run it, because NASA had no power to punish anyone. In the early days it took in about 400 reports a month. Now it averages more than 10,000, and it has passed 2.3 million in total.

Every one of those is somebody writing down something that nearly went wrong, or did, so that a stranger doesn't have to find out the hard way.

> **EDITOR:** Sources: [NASA on why the system exists](https://asrs.arc.nasa.gov/docs/rs/60_Case_for_Confidential_Incident_Reporting.pdf), [program numbers through 2025](https://asrs.arc.nasa.gov/docs/ASRS_ProgramBriefing.pdf). The deal for pilots is in [FAA AC 00-46F](https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_00-46F.pdf): file within 10 days and the penalty can be waived, but not for accidents, crimes or deliberate acts. You will know how this works in practice better than the paper does.

> **EDITOR:** Another aviation option: the [NTSB's 2019 report on the 737 MAX](https://www.ntsb.gov/investigations/AccidentReports/Reports/ASR1901.pdf). Boeing assumed pilots would respond in time, and did not test the combined alerts they would really face. The engineering version is "the on-call will notice".

## Four Days in Four Hours

> **EDITOR:** This is the paper I think beats the NHS one you always find: the [fluorouracil report](https://www.ismp-canada.org/download/reports/FluorouracilIncidentMay2007.pdf), ISMP Canada, 2007. The NHS one is almost certainly [An organisation with a memory](https://qi.elft.nhs.uk/wp-content/uploads/2026/02/r_02-an-organisation-with-a-memory-l-donaldson.pdf), 2000.

A patient at a Canadian cancer clinic was sent home with a small pump that was supposed to deliver chemotherapy over four days. It delivered all of it in four hours, and the patient died.

The pump should have been set to 1.2 milliliters an hour. It was set to 28.8. The nurse had missed a step in the calculation, dividing by the 24 hours in a day. That should have looked wrong, except the pharmacy label also had 28.8 printed on it, as the dose for a whole day. The nurse looked at the label, saw the same number, and was reassured by it.

There was a second check. Another nurse came over on the way to do something else, couldn't find a calculator, worked it out mentally and on paper, and confirmed it. Both of them signed.

You could stop there and blame two nurses. The investigators didn't. They had five experienced clinical staff set up the same kind of pump, and three of them entered the wrong data. One typed in 28.8 and never noticed. The investigators also went looking for other cases like it and found seven. All seven patients had died.

They ended up with 16 separate causes, and a sentence that belongs on the wall of any operations team: "Practices that rely on an expectation of perfect performance by human beings are doomed to fail."

> **EDITOR:** Your anatomy and family background fit here. Also useful: James Reason's line from [the 2000 BMJ paper](https://qi.elft.nhs.uk/wp-content/uploads/2026/02/r_03-james-reason-2000-human-error.pdf), "We cannot change the human condition, but we can change the conditions under which humans work." That is the Swiss cheese paper.

## Now Do It With Servers

> **EDITOR:** Your outage story goes here, no names needed: one person got the blame, or nearly did, and the system was the real cause. If you have one, it should come before GitLab and Amazon, and they can shrink.

Read that pump story again as an engineer. The units were ambiguous. The input had no limits. The reviewer was busy and approved it. The same failure had happened elsewhere and nobody had passed it on. Plenty of engineers have sat through that postmortem.

In 2017 a GitLab engineer meant to wipe a secondary database and wiped the primary. They stopped it within a second or two, and about 300 GB was already gone. That's one mistake. But the backups had been failing silently, because they were running the wrong version of the backup tool. The emails saying so were being rejected. GitLab's own writeup asks why nobody had tested the backups, and answers it: "Because there was no ownership, as a result nobody was responsible for testing this procedure."

A month later, an Amazon engineer following an established playbook mistyped one input and took down S3 on the US East Coast, along with a good part of the internet. Amazon could have written "be more careful" in the playbook. What it wrote was that "the tool used allowed too much capacity to be removed too quickly." Then it changed the tool, so that it removes servers more slowly and refuses to go below a safe minimum.

That is the YES on the knee. It doesn't ask anyone to be a better person.

> **EDITOR:** Sources: [GitLab](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), [Amazon](https://aws.amazon.com/message/41926/). A third if you want money in it: [Knight Capital, SEC order, 2013](https://www.sec.gov/litigation/admin/2013/34-70694.pdf). One server out of eight was missed in a deployment, 97 warning emails went out before the market opened, and the company lost over $460 million in about 45 minutes. The SEC site blocks me, so open that one yourself before using the numbers.

## A Checklist Nobody Reads

> **EDITOR:** Your point, in your words: "making checklists real and work and not just something you skip is important". This is the section where a pilot has the most to say.

This is where most people stop, add a checklist, and call it safety culture.

Ontario did that. When the province's hospitals adopted a surgical safety checklist, they reported using it 92% of the time, and then never less than 98%. Researchers compared more than 200,000 procedures at 101 hospitals before and after. There was no significant change in deaths.

A US study explains some of that. The paperwork said 100% of the checklists were completed. People standing in the room counted, on average, 4 of the 13 items actually being done.

Part of the problem is that medicine borrowed the cockpit checklist without the cockpit. In a plane, a checklist verifies things and a briefing is where you talk about what could go wrong, and they are kept separate. The surgical version mixes the two.

Then there is the fix that isn't one. A hospital put the wrong lens in a patient's eye. It investigated, and came back with a new protocol telling the surgeon to choose the right lens, a training program, better documentation, and a poster about double checks. A year later, in the same hospital, a different surgeon put the wrong lens in a different patient.

If the action items from your last outage were "update the docs" and "be more careful", you made a poster.

> **EDITOR:** Sources: [Ontario](https://anesthesiology.queensu.ca/sites/anesthesiology/files/inline-files/2014%20April%2023.pdf), [checklists in aviation and healthcare](https://pmc.ncbi.nlm.nih.gov/articles/PMC4484042/), [the problem with root cause analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC5530340/). Pilots aren't perfect at it either: [NASA observers on 60 airline flights](https://ntrs.nasa.gov/api/citations/20110011145/downloads/20110011145.pdf) logged 899 deviations, many trivial, and only 18% were caught or discussed. From your old checklist draft, worth stealing: "experts need checklists more than novices do."

## The Person Still Matters

> **EDITOR:** The pushback you will get is that this lets people off the hook. Your answer as a leader goes here. Raw material below.

None of this means nobody is responsible. One study spent more than 660 hours watching how five hospitals actually worked, and found that some failures really did come down to a person. It also makes the point that people "are not somehow 'outside' and separate from the system." They build it. If you lead a team, you build more of it than anyone. You set the deadline, you decide whether the backup test gets an owner, and you decide what happens to the first person who admits a mistake.

> **EDITOR:** Source: [the five-hospital study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4755229/). For theory, [Rasmussen, 1997](https://backend.orbit.dtu.dk/ws/files/158016663/SAFESCI.pdf): cost and time pressure push normal work toward the edge, so removing one "root cause" just leaves the next one waiting. One thing not to claim: I found no controlled study showing that blameless postmortems reduce outages.

> **EDITOR:** Close is yours. Lead-in to the follow-up: agents aren't afraid of getting in trouble, so none of the culture part applies to them. All that's left is the system you put around them. Opening for that post: in April a coding agent deleted a startup's production database, and [the hosting company's writeup](https://blog.railway.com/p/your-ai-wants-to-nuke-your-database) says its dashboard had a 48-hour undo but the API the agent used had none.

## Further Reading

- ISMP Canada, ["Fluorouracil Incident Root Cause Analysis"](https://www.ismp-canada.org/download/reports/FluorouracilIncidentMay2007.pdf), 2007. The full investigation of the pump, including the test where other people made the same mistake.
- NASA, ["ASRS: The Case for Confidential Incident Reporting Systems"](https://asrs.arc.nasa.gov/docs/rs/60_Case_for_Confidential_Incident_Reporting.pdf). Why pilots report to NASA and not the FAA.
- James Reason, ["Human Error: Models and Management"](https://qi.elft.nhs.uk/wp-content/uploads/2026/02/r_03-james-reason-2000-human-error.pdf), *BMJ*, 2000. The short paper behind the Swiss cheese model.
- Robyn Clay-Williams and Lacey Colligan, ["Back to Basics: Checklists in Aviation and Healthcare"](https://pmc.ncbi.nlm.nih.gov/articles/PMC4484042/), *BMJ Quality & Safety*, 2015. What medicine missed when it copied the cockpit.
- Mohammad Farhad Peerally et al., ["The Problem With Root Cause Analysis"](https://pmc.ncbi.nlm.nih.gov/articles/PMC5530340/), *BMJ Quality & Safety*, 2017. Why investigations so often end in a poster.
- Jens Rasmussen, ["Risk Management in a Dynamic Society: A Modelling Problem"](https://backend.orbit.dtu.dk/ws/files/158016663/SAFESCI.pdf), *Safety Science*, 1997. How ordinary pressure moves good teams toward the edge.
- Richard Cook, ["How Complex Systems Fail"](https://how.complexsystems.fail/). Eighteen short points. If you only read one, read this.
