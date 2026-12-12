# Welcome to the Course

A hands-on, task-based course where you learn by doing. There are no slides. **This repository is your course material.**

---

## About this course

This course is built around practice, not theory. You will write code, build real things and get comfortable working with modern tools, including AI.

You do not need any prior programming experience. You only need curiosity and a willingness to make mistakes and fix them.

## How it works

- **Live classes.** You work alongside the instructor and complete tasks during the session.
- **After-class tasks.** You finish additional tasks on your own, then submit them.
- **One repository.** Everything you need lives here. Tasks and materials are added to this repository as the course goes on.

Every student is expected to complete the tasks. Doing the work is how you learn.

## Before you begin

Finish the setup for your computer **before the first live class**. It takes about 35 to 50 minutes.

| Your computer | Setup guide |
|---------------|-------------|
| 🍎 **Mac** | [macOS setup instructions](class-1/docs/class-1-setup-mac.md) |
| 🪟 **Windows** | [Windows setup instructions](class-1/docs/class-1-setup-windows.md) |

At the end of the guide you will run a small check to confirm everything works, and send a screenshot to the course group.

> Don't skip this. If setup isn't done, you will spend class time fixing your laptop instead of learning.

## Class 2: Python fundamentals

**What we cover:** Python version, the `.py` file, print and input, variables and types, conditionals, loops and functions.

No extra setup is needed. Your Class 1 setup is enough.

**What is in the `class-2` folder**

| Folder | What it is |
|--------|------------|
| [`docs/`](class-2/docs) | Class slides |
| [`live-practice/`](class-2/live-practice) | Practice questions we solve together in class. Each file has the problem and the expected output in comments. Write your code under the comment. |
| [`homework/`](class-2/homework) | Three tasks to finish after class. Push your work to your GitHub repo. |

## Class 3: JavaScript and the web platform

**What we cover:** where JavaScript runs (browser and Node.js), browser DevTools and the Console, JavaScript inside a web page, running files with Node.js, and npm packages.

We do not relearn loops and functions. You port what you learned in Python, then run it in the browser Console and in Node.

No extra setup is needed. Chrome (or Edge) and the Node.js from Class 1 are enough.

**What is in the `class-3` folder**

| Folder | What it is |
|--------|------------|
| [`docs/`](class-3/docs) | Class slides, and the [`lecture/`](class-3/docs/lecture) notes and code we show in class (start at its README) |
| [`live-practice/`](class-3/live-practice) | Practice tasks we do together in class. Each file has the problem and the expected output in comments. |
| [`homework/`](class-3/homework) | Four tasks to finish after class: the three Class 2 Python tasks again in JavaScript (run with `node`), and a small interactive website. Extra optional tasks are in `homework/optional`. Push your work to your GitHub repo. |

Run a JavaScript file with `node file.js`. For the Console tasks, paste your code into the Console tab in DevTools.

## Class 4: Backend with FastAPI

**What we cover:** the big picture (frontend, backend, API, JSON), installing FastAPI, building simple routes (values in the URL, `POST`, a to-do API with list, add and delete), the free `/docs` page, a web page that calls your API, and how we will use AI to build the app.

You need Python from Class 1. We install FastAPI in class (`pip install "fastapi[standard]"`).

**What is in the `class-4` folder**

| Folder | What it is |
|--------|------------|
| [`docs/`](class-4/docs) | Class slides, and the [`lecture/`](class-4/docs/lecture) notes and code we show in class (start at its README) |
| [`live-practice/`](class-4/live-practice) | Three API tasks we do together in class. Each file has the problem and the expected output in comments. |
| [`homework/`](class-4/homework) | Three tasks to finish after class: an even numbers API, a temperature API and a notes API. Push your work to your GitHub repo. |

Install FastAPI once with `pip install -r class-4/requirements.txt` (Mac: `pip3`). Run an API file with `fastapi dev file.py`, then test it at `http://127.0.0.1:8000/docs`.

## Class 5: HTML, CSS and Vanilla JS

**What we cover:** the core HTML tags, CSS (selectors, the box model, colours), layout with flexbox, and plain JavaScript in the browser (find, listen, change). We use all of it to build a small **Linktree clone** live in class: a link-in-bio page with your photo, name, link buttons and a dark mode button. In Class 6 we rebuild this same page in React so you can see what React improves.

No extra setup is needed. Chrome (or Edge) and VS Code from Class 1 are enough.

**What is in the `class-5` folder**

| Folder | What it is |
|--------|------------|
| [`docs/`](class-5/docs) | Class slides, and the [`lecture/`](class-5/docs/lecture) notes and code we show in class (start at its README) |
| [`live-practice/`](class-5/live-practice) | Three small tasks we do together in class: add your own content to the Linktree page, change a card's style, and change the dark mode colours. Each file has the problem and the expected output in comments. |
| [`homework/`](class-5/homework) | Build your own portfolio in three steps: HTML, then CSS, then a dark mode button (`index.html`, `style.css`, `script.js`). Push your work to your GitHub repo. |

Open a page with `open index.html` (Mac) or `start index.html` (Windows). Open DevTools to see errors in the Console.

## Class 6: Build an app with AI

**What we cover:** a short, hands-on class where we build a **portfolio website** with AI. We set up AI tools in VS Code (GitHub Copilot, Claude Code, Cline), give the AI a CV and short prompts, write it down in a `docs` folder (the app, the MVP, then what to build and how), keep a `docs/context.txt` memory, and, once the document is clear, have the AI build it in React. We then check, fix and save it.

Before class, check that `node --version` shows 22.12 or newer, update VS Code, sign in to GitHub and have your CV ready as a PDF.

**What is in the `class-6` folder**

| Folder | What it is |
|--------|------------|
| [`docs/`](class-6/docs) | Class slides |
| [`example/my-portfolio/`](class-6/example/my-portfolio) | A finished sample to refer to: `docs/context.txt`, the three documents, a sample CV and the working portfolio website. In that folder run `npm install`, then `npm run dev`. |
| [`homework/`](class-6/homework) | Rebuild your Class 5 Linktree clone page in React with AI, the same way: three documents and a `docs/context.txt`. |

## Class 7: React, explained with your portfolio

**What we cover:** the core ideas of React, shown in the portfolio the AI built in Class 6: client-side rendering and what runs in the browser (state, routing, data), the project folders, how React starts, JSX and what it turns into, components with `import` and `export`, props, events and forms, state, `useEffect`, styling and npm packages. The code itself is explained in the project.

Start with [`class-7/README.md`](class-7/README.md): each slide, with links to where it is used in the portfolio.

**What is in the `class-7` folder**

| Folder | What it is |
|--------|------------|
| [`docs/`](class-7/docs) | Class slides. Every slide shows real code from the example and the file it comes from. |
| [`example/my-portfolio/`](class-7/example/my-portfolio) | The Class 6 portfolio, grown so that every topic is in it. Each place is marked with a `React topic:` comment, and its README has a table of where each topic is. In that folder run `npm install`, then `npm run dev`. |

## Class 8: deploy your portfolio, and finish the course

**What we cover:** putting the portfolio online with a real link. `npm run build` and the `dist` folder, all the site content in `public/data/` (`portfolio.json` and `resume.pdf`) loaded by a `usePortfolio` hook, publishing the project to GitHub with GitHub Desktop, deploying on Vercel (the free `*.vercel.app` address), updating the site by pushing again, and using the link on your CV and LinkedIn. Then a look back at the 8 weeks.

Start with [`class-8/README.md`](class-8/README.md): each slide, with links to the project.

**What is in the `class-8` folder**

| Folder | What it is |
|--------|------------|
| [`docs/`](class-8/docs) | Class slides. |
| [`example/my-portfolio/`](class-8/example/my-portfolio) | The Class 7 portfolio, ready to deploy: all its content is in `public/data/`. Its README has the short steps to run it, change it and deploy it. |
| [`homework/`](class-8/homework) | Put your own data and resume in the project, deploy it, and send your link to the group. |

---

## What you need

- A laptop (Mac or Windows) with internet access
- About 2 GB of free disk space
- A free GitHub account (the setup guide shows you how to create one)

## Getting help

1. Check the **Troubleshooting** section at the bottom of your setup guide first: [macOS](class-1/docs/class-1-setup-mac.md#troubleshooting) or [Windows](class-1/docs/class-1-setup-windows.md#troubleshooting).
2. Ask in the course group.
3. When you ask, include your operating system, what you did, and the **full** error message (copy-paste or screenshot).

---

Ready? Start with the setup guide for your computer: **[macOS](class-1/docs/class-1-setup-mac.md)** or **[Windows](class-1/docs/class-1-setup-windows.md)**.
