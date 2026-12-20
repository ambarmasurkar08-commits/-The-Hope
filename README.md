# The Hope 2.0 🌿

<p align="center">
  <strong>Your space to feel better.</strong><br>
  A calm, supportive mental wellness website with daily check-ins,
  an AI companion, wellness activities, helpful resources, and support.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript">
</p>

---

## 🌐 Live Demo

👉 **[Open The Hope live](https://ambarmasurkar08-commits.github.io/-The-Hope/)**

---

## 📖 About the Project

**The Hope** is a mental wellness web application designed to give users a calm,
judgment-free space to understand and improve their emotional well-being.
Many people struggle silently with stress, anxiety, and low mood, and often
don't know where to start. The Hope solves this with small daily steps:
users check in with their mood, stress, and sleep every day, receive a
wellness score out of 100, and track their progress over time through a
personal mood-history dashboard with charts and streaks.

The platform also includes an AI companion that listens and responds with
supportive, topic-aware guidance, calming wellness activities, curated
mental-health resources, and clear pathways to professional support —
including India's Tele-MANAS helpline (14416) for crisis situations.

The project is built with pure HTML, CSS (Tailwind), and JavaScript, with
user accounts and mood history stored securely in the browser, and is
deployed live using GitHub Pages.

## ✨ Features

### New in 2.0
- **Login & Sign Up** — create an account (passwords are SHA-256 hashed) or use the demo account
- **Mood History Dashboard** — wellness score chart, day streak, average score, and recent check-ins
- **Smarter AI Companion** — understands topics like stress, anxiety, exams, sleep, and relationships, remembers the conversation, greets you by name, and shares helplines in a crisis
- **Saved Check-ins** — every daily check-in is saved to your personal mood history

### Core
- **Daily Check-in** — reflect on how you are feeling each day, with a wellness score out of 100
- **AI Companion** — a friendly space to talk and feel heard
- **Wellness Activities** — calming activities to slow down and recharge
- **Resources** — helpful mental wellness resources
- **Find Support** — guidance to reach support when you need it

## 🛠️ Technologies Used

| Technology | Where It's Used | Purpose |
|---|---|---|
| **HTML5** | All 8 pages | Page structure and semantic layout |
| **CSS3** | `style.css` | Custom animations, breathing circle, navigation effects, and responsive styling |
| **Tailwind CSS** | All pages (CDN) | Utility-first styling for the calm sage/forest/cream design system |
| **JavaScript (ES6)** | All `*.js` files | Interactive features — check-in scoring, chat logic, dashboard calculations |
| **Canvas API** | `dashboard.js` | Drawing the mood-history trend chart without any chart library |
| **localStorage** | `auth.js` | Storing user accounts, login sessions, and per-user check-in history in the browser |
| **Web Crypto API** | `auth.js` | SHA-256 password hashing so plain-text passwords are never stored |
| **Google Fonts** | All pages | DM Sans for body text and DM Serif Display for headings |
| **Git & GitHub** | Repository | Version control and project hosting |
| **GitHub Pages** | Deployment | Free live hosting of the website |

**Key concepts demonstrated:** DOM manipulation, event handling, form validation,
client-side authentication, data persistence, data visualization with Canvas,
sentiment/topic detection in the AI companion, and responsive web design.

---

## 📄 Pages

| Page | Description |
|---|---|
| `index.html` | Home page — "Slow down. How are you, really?" |
| `check-in.html` | Daily mood check-in |
| `companion.html` | AI companion chat |
| `activities.html` | Wellness activities |
| `resources.html` | Mental wellness resources |
| `support.html` | Find support |
| `login.html` | Sign in / create account |
| `dashboard.html` | Mood history chart, streak, and stats |

## 📁 Project Structure

```
The-Hope/
└── Fronted/
    ├── index.html         # Home page
    ├── check-in.html      # Daily check-in
    ├── companion.html     # AI companion
    ├── activities.html    # Wellness activities
    ├── resources.html     # Resources
    ├── support.html       # Find support
    ├── login.html         # Sign in / sign up
    ├── dashboard.html     # Mood history dashboard
    ├── auth.js            # Authentication + check-in history
    ├── dashboard.js       # Chart, stats, and streak logic
    ├── style.css          # Stylesheet
    └── *.js               # JavaScript for each page
```

## 🚀 How to Run This Project

1. Download or clone this repository:
   ```bash
   git clone https://github.com/ambarmasurkar08-commits/-The-Hope.git
   ```
2. Open the `Fronted` folder.
3. Open `index.html` in your browser.

No installation or build step is needed — it is a pure HTML, CSS, and JavaScript project.

## 📝 Resume Bullet Points

Copy-ready points for a resume or LinkedIn profile:

- Developed **The Hope 2.0**, a mental wellness web application using HTML, CSS (Tailwind), and JavaScript, deployed live on GitHub Pages.
- Implemented user authentication with sign-up/login and SHA-256 password hashing, plus a one-click demo account.
- Built a daily mood check-in system that calculates a wellness score (out of 100) from mood, stress, and sleep inputs.
- Created a personal mood-history dashboard with a Canvas-based trend chart, day streaks, average score, and recent check-in history using localStorage.
- Developed an AI companion chatbot with topic detection, sentiment awareness, conversation memory, and crisis-response helpline guidance.
- Designed a responsive, calming UI with 8 pages including wellness activities, resources, and support sections.

## 👤 Author

**Ambar**

- GitHub: [@ambarmasurkar08-commits](https://github.com/ambarmasurkar08-commits)
