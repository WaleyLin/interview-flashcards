# ⚡ PrepCards — CS Interview Flashcards

A spaced repetition flashcard app built with **Svelte** to help CS students and developers ace their technical interviews. No account needed, no backend — everything runs in the browser and progress is saved to localStorage.

![Svelte](https://img.shields.io/badge/Svelte-4.x-FF3E00?style=flat-square&logo=svelte)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 📚 What's Inside

**25 handcrafted flashcards** across 6 categories:

| Category | Cards | Topics |
|---|---|---|
| 🌳 Data Structures & Algorithms | 8 | Sorting, trees, graphs, DP, complexity |
| 🏗️ System Design | 5 | Scaling, CAP theorem, load balancing, CDN, databases |
| 🧠 Behavioral | 3 | STAR method, conflict, pressure, learning |
| ⚙️ Operating Systems | 3 | Processes vs threads, deadlock, virtual memory |
| 🌐 Networking | 3 | TCP/UDP, DNS, REST, what happens when you type a URL |
| 📐 OOP & Design Patterns | 3 | SOLID, Singleton, four pillars of OOP |

---

## ✨ Features

- 🧠 **Spaced repetition** — cards you get right are shown less frequently; missed cards come back sooner
- 🔥 **Streak tracking** — see how many times in a row you've got a card right
- 📊 **Progress dashboard** — per-category progress bars and overall accuracy
- 🎯 **Filter by category and difficulty** — focus on what you need
- 📖 **Browse mode** — read all cards like a reference guide
- 💾 **Persistent progress** — saved to localStorage, survives page refresh
- ⌨️ **Keyboard shortcuts** — Space to reveal, ← / → to mark answer
- 📱 **Responsive** — works on mobile

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/interview-flashcards.git
cd interview-flashcards

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — deploy it anywhere static files are served (GitHub Pages, Netlify, Vercel).

---

## 🗂️ Project Structure

```
interview-flashcards/
├── src/
│   ├── App.svelte          ← Main app component (all views)
│   ├── main.js             ← Entry point
│   └── lib/
│       ├── questions.js    ← All flashcard data
│       └── store.js        ← Svelte stores + spaced repetition logic
├── index.html              ← HTML entry point
├── vite.config.js
├── package.json
└── README.md
```

---

## 🧠 How Spaced Repetition Works

When you answer a card:

- **Got it ✓** → the card's interval increases (1 → 3 → 7 → 14 → 30 → 60 days)
- **Missed it ✗** → the interval resets to 1 day

Cards due today are shown first. The more you use it consistently, the less time you'll spend reviewing cards you already know well.

---

## ➕ Adding Your Own Cards

Open `src/lib/questions.js` and add to the `questions` array:

```js
{
  id: 26,                    // unique id
  category: 'dsa',          // dsa | system | behavioral | os | networking | oop
  question: 'Your question here?',
  answer: 'Your answer here.',
  difficulty: 'medium',     // easy | medium | hard
  tags: ['tag1', 'tag2']
}
```

---

## 🚀 Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

npm run deploy
```

---

## 📄 License

MIT — free to use, modify, and share.
