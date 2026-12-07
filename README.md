<div align="center">

# 😴 SnoozeSOC

### *We protect you while we sleep.*

A parody cybersecurity startup where one very tired analyst is your entire Security Operations Center.

**[🌐 Live demo → harshsec.xyz](https://harshsec.xyz)**

![SnoozeSOC preview](og.png)

![HTML](https://img.shields.io/badge/HTML5-15142B?style=flat&logo=html5&logoColor=EC4899)
![CSS](https://img.shields.io/badge/CSS3-15142B?style=flat&logo=css3&logoColor=8B5CF6)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-15142B?style=flat&logo=javascript&logoColor=F7DF1E)
![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-15142B?style=flat&logo=vercel&logoColor=white)
![Parody](https://img.shields.io/badge/100%25-parody-8B5CF6?style=flat)

</div>

---

## What is this?

Real Security Operations Centers (SOCs) watch for attacks 24/7. **SnoozeSOC** watches whenever its analyst wakes up.

It looks like a polished, $50M enterprise security startup: clean design, pastel gradients, "AI-powered" everything. Then you read the words. It's a satire of over-hyped security marketing, and every joke comes with a note on how the real thing actually works.

> ⚠️ **This is a parody project.** No security service is provided, no data is collected, nothing you type is sent anywhere, and it is not affiliated with any real vendor. All companies, people, incidents and reviews are made up. Please do not enter real data into it.

## Pages

| Page | What's on it |
|---|---|
| **Home** (`/`) | Live "dashboard", analyst cam, buzzword translator, comparison table, breach calculator, pricing, reviews, FAQ |
| **Status** (`/status.html`) | Every service "asleep", 90-day uptime bars, fake incident history |
| **Careers** (`/careers.html`) | Perks like "unlimited sick leave, we won't notice", 5 fake jobs (Senior Napping Engineer, Head of Blame…) |
| **Blog** (`/blog.html`) | 6 fake post-mortems and "thought leadership" posts, each ending with a **real security lesson** |
| **Customer portal** (`/login.html`) | A password roaster that rates and roasts your password as you type (runs only in your browser) |
| **404** | "This page fell asleep." |

## Features

- 📉 **Live "dashboard"** with a flatline attack graph, a draining coffee meter, a "will to live" stat and a fake log feed
- 🚨 **Attack simulator**: the screen flashes red, alerts flood in, the analyst sleeps through it
- 📹 **Analyst cam**: night-vision CCTV of the sleeping analyst, clock stuck at 3:47 AM. Click to wake him up
- ⚖️ **Comparison table**: SnoozeSOC vs a real SOC vs "Doing nothing" (spoiler: we tie with doing nothing)
- 🧮 **Breach calculator**: sliders that estimate how much you'll lose with SnoozeSOC (all of it, calmly)
- 💬 **"Snoozy" sales chat bot**: "Typically replies in 3–5 business weeks"
- 🔐 **Password roaster** with a strength meter and honest advice
- 🔍 **Fake network scan** that finds "Wi-Fi named FBI Surveillance Van 3"
- 🧠 **Buzzword translator** and **"real lesson" boxes**: every joke explains what real security does
- 🍪 **Cookie banner** with two "Accept" buttons and a "Decline" button that runs away from your mouse

## Tech

Zero dependencies, no build step. Plain HTML, CSS and vanilla JavaScript (Canvas API for the attack chart). Fonts: Plus Jakarta Sans and JetBrains Mono via Google Fonts. Built with AI assistance.

```
index.html      home
status.html     status page
careers.html    careers
blog.html       blog (posts load from posts.js)
login.html      customer portal / password roaster
404.html        not found
style.css       shared styles
app.js          shared behaviour: nav, chat bot, cookie banner, dashboard, calculator, roaster…
posts.js        blog posts
```

## Run locally

```bash
git clone https://github.com/rootharsh/snoozesoc.git
cd snoozesoc
npx serve .
```

Use a local server (not just double-clicking the file) so the links between pages work.

## Deploy

Import the repo into [Vercel](https://vercel.com/new), set the framework preset to **Other** (no build command), and deploy. Every `git push` redeploys automatically.

## Author

**Harsh R.** is a cybersecurity student and guitarist who finds this funny because real security is the opposite.

- 🌐 Portfolio: [harshsec.in](https://harshsec.in)
- 💻 GitHub: [@rootharsh](https://github.com/rootharsh)
- 📸 Instagram: [@harsh.sec](https://instagram.com/harsh.sec)

---

<div align="center"><sub>© 2026 SnoozeSOC (not a real company) · Designed and built by Harsh R.</sub></div>
