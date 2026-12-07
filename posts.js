/* SnoozeSOC blog posts. All fiction. The "real lesson" boxes are real. */
window.POSTS = [
{
  slug: 'series-z', tag: 'Company news', emoji: '🎉', bg: 'linear-gradient(135deg,#c4b5fd,#fbcfe8)',
  title: 'SnoozeSOC raises $0 in Series Z funding',
  desc: 'Led by nobody, with participation from no one. Here is what the money (none) will be used for.',
  author: 'The Founder (asleep)', date: 'Dec 2026', read: '3 min read',
  body: '<p>Today we are thrilled to announce that SnoozeSOC has raised $0 in our Series Z round. The round was led by nobody, with strong participation from no one, and a small strategic investment from the analyst\'s mom, who sent a tiffin.</p><p>We skipped Series A through Y because, honestly, we were asleep for those.</p><h3>What we will do with the money</h3><p>Nothing. Same as before. But now with confidence. Our roadmap for next year includes a second pillow for the SOC, a louder alarm clock that the analyst can also ignore, and a brand-new dashboard that shows the same flat line in a more premium shade of purple.</p><p>We would like to thank our customers, who trust us with their most sensitive data, and our attackers, who trust us to not notice.</p>',
  lesson: 'Real security companies spend their money on people, monitoring tools and training. If a security vendor can\'t explain what they actually do, how fast they respond, or who is watching at 3 AM, that\'s a red flag.'
},
{
  slug: 'lost-4tb', tag: 'Post-mortem', emoji: '🧘', bg: 'linear-gradient(135deg,#bae6fd,#c4b5fd)',
  title: 'How we lost 4TB of customer data and found inner peace',
  desc: 'A blameless post-mortem, in which we blame the intern.',
  author: 'Head of Blame', date: 'Nov 2026', read: '5 min read',
  body: '<p>At 02:14 AM on a Tuesday, approximately 4 terabytes of customer data left our servers. At 02:15 AM, our analyst rolled over. At 09:30 AM, we found out from a very well-designed website the attackers made about it.</p><h3>Timeline</h3><p>02:14 — Data begins leaving. Monitoring shows a flat line, which we read as "calm".<br>03:47 — Alert fires. Alert is snoozed.<br>06:00 — Alarm clock fires. Alarm clock is also snoozed.<br>09:30 — We read the attackers\' blog. Honestly, great writing.</p><h3>Root cause</h3><p>After a long and blameless investigation, we determined the root cause was the intern. He has been promoted to Head of Root Causes.</p><h3>What we learned</h3><p>We learned to let go. The data was never really ours. It was our customers\'. And now it belongs to everyone.</p>',
  lesson: 'Real post-mortems are "blameless" on purpose: they look for the broken process, not a person to blame. And data leaving your network at 2 AM is exactly the kind of thing real monitoring is built to catch, with a human who actually responds.'
},
{
  slug: 'firewall-sign', tag: 'Engineering', emoji: '🪧', bg: 'linear-gradient(135deg,#fde68a,#fbcfe8)',
  title: 'Why we replaced our firewall with a sign that says "please don\'t"',
  desc: 'A deep dive into our new trust-based perimeter.',
  author: 'Firewall Whisperer', date: 'Oct 2026', read: '4 min read',
  body: '<p>Firewalls are complicated. They have rules, ports, logs. Our new solution has one rule, printed on A4 paper and taped to the server rack: <b>"please don\'t"</b>.</p><p>Early results are promising. In the first week, the sign was read by 0 attackers and blocked 0 attacks, which is exactly the same as our old firewall, which we never configured.</p><h3>Performance</h3><p>The sign has 100% uptime, never needs updates, and has not once been involved in a breach, because it was not involved in anything.</p>',
  lesson: 'A firewall only helps if it\'s configured: block everything by default and only allow what you actually need. "Default allow" plus good intentions is how most real breaches start.'
},
{
  slug: 'five-signs', tag: 'Guides', emoji: '🔍', bg: 'linear-gradient(135deg,#a7f3d0,#bae6fd)',
  title: '5 signs you\'ve been breached (we missed all of them)',
  desc: 'A practical checklist from experts in not noticing.',
  author: 'Junior Incident Ignorer', date: 'Sep 2026', read: '4 min read',
  body: '<p><b>1. Your passwords stopped working.</b> We assumed it was a Monday thing.</p><p><b>2. Your files were renamed to .locked.</b> We thought it was a new, more secure file format.</p><p><b>3. A stranger is moving your mouse.</b> We thought the PC was being helpful.</p><p><b>4. You got an email from yourself that you didn\'t send.</b> We thought: wow, productive.</p><p><b>5. Your company is trending online.</b> Finally, some good marketing.</p>',
  lesson: 'These are genuinely real warning signs: sudden lockouts, renamed or encrypted files, remote control you didn\'t start, and emails you didn\'t send. If you see them, disconnect from the internet, don\'t pay anyone, and report it. In India, call the cybercrime helpline 1930.'
},
{
  slug: 'phishing-training', tag: 'Culture', emoji: '🎣', bg: 'linear-gradient(135deg,#fecaca,#fde68a)',
  title: 'Our phishing training went great (everyone clicked)',
  desc: '100% engagement. Our best metric ever.',
  author: 'Chief Excuse Officer', date: 'Aug 2026', read: '3 min read',
  body: '<p>Last month we sent every employee a fake phishing email titled "URGENT: Free iPhone, click within 5 minutes". We are proud to report 100% engagement.</p><p>Three people entered their password. Two entered someone else\'s. The analyst replied asking if the iPhone came in purple.</p><h3>Next steps</h3><p>Due to the overwhelming success, we will be sending the real version next month.</p>',
  lesson: 'Phishing works by rushing you: "urgent", "within 5 minutes", "you won". Slow down, check the sender\'s actual address, and never type your password on a page you reached from an email link.'
},
{
  slug: 'mean-time', tag: 'Metrics', emoji: '⏱️', bg: 'linear-gradient(135deg,#ddd6fe,#a5f3fc)',
  title: 'Introducing MTTZ: Mean Time To Zzz',
  desc: 'We invented a metric we are finally good at.',
  author: 'Senior Napping Engineer', date: 'Jul 2026', read: '2 min read',
  body: '<p>The industry measures MTTD (mean time to detect) and MTTR (mean time to respond). We were bad at both, so we invented MTTZ: mean time to zzz.</p><p>Our current MTTZ is 4 minutes from the start of a shift. Our goal for next year is 2.</p>',
  lesson: 'MTTD and MTTR are real metrics. Good security teams try to shrink both: spot attacks in minutes, not months, and respond fast with a practised plan.'
}
];
