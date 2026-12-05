# Class 7: React, explained with your portfolio

Slides: [`docs/class-7-slides.pptx`](docs/class-7-slides.pptx)
Project: [`example/my-portfolio`](example/my-portfolio)
Homework: [`homework/README.md`](homework/README.md): build your own portfolio in React, ready to deploy next class

Each slide explains one React idea. The links below open the place in the portfolio
where that idea is used. Links with `#L10` open at that line on GitHub; in VS Code,
open the file and press **Ctrl + G** to go to the line.

## Run the portfolio

```
cd class-7/example/my-portfolio
npm install
npm run dev            # open http://localhost:5173
```

Every place in the code is marked with a `React topic:` comment. Search for it with
**Cmd + Shift + F** (Mac) or **Ctrl + Shift + F** (Windows).

## Slide by slide

| Slide | Topic | Where it is in the portfolio |
|-------|-------|------------------------------|
| 5 | React is client-side rendering (CSR) | [`index.html` line 10](example/my-portfolio/index.html#L10): the empty `#root`, filled by [`src/main.jsx` line 18](example/my-portfolio/src/main.jsx#L18) |
| 6 | The project folders, and where React starts | [`index.html` line 10](example/my-portfolio/index.html#L10) → [`src/main.jsx` line 13](example/my-portfolio/src/main.jsx#L13) → [`src/App.jsx`](example/my-portfolio/src/App.jsx) → [`src/components/`](example/my-portfolio/src/components); files served as they are: [`public/`](example/my-portfolio/public) |
| 7 | JSX: HTML inside JavaScript | [`src/components/Hero.jsx` line 23](example/my-portfolio/src/components/Hero.jsx#L23): `{ }` and `className`; [`src/App.jsx` line 19](example/my-portfolio/src/App.jsx#L19): `<> </>`; [`src/components/ContactForm.jsx` line 71](example/my-portfolio/src/components/ContactForm.jsx#L71): `htmlFor` |
| 8 | Components: import and export | [`src/components/Hero.jsx` line 5](example/my-portfolio/src/components/Hero.jsx#L5): `export`; [`src/App.jsx` line 4](example/my-portfolio/src/App.jsx#L4): `import`; [`src/main.jsx` line 5](example/my-portfolio/src/main.jsx#L5): default import |
| 9 | Props: pass data down | [`src/App.jsx` line 23](example/my-portfolio/src/App.jsx#L23): the parent passes them; [`src/components/Hero.jsx` line 5](example/my-portfolio/src/components/Hero.jsx#L5): the child takes them out |
| 10 | Events and forms | [`src/components/Header.jsx` line 37](example/my-portfolio/src/components/Header.jsx#L37): `onClick`; [`src/components/ContactForm.jsx` line 78](example/my-portfolio/src/components/ContactForm.jsx#L78): `value` and `onChange`; [line 69](example/my-portfolio/src/components/ContactForm.jsx#L69): `onSubmit` |
| 11 | State: useState and setState | [`src/components/Header.jsx` line 11](example/my-portfolio/src/components/Header.jsx#L11): `useState`; [line 51](example/my-portfolio/src/components/Header.jsx#L51): the setter on click; [line 54](example/my-portfolio/src/components/Header.jsx#L54): the page follows the state |
| 12 | useEffect: after drawing, and cleanup | [`src/theme/ThemeContext.jsx` line 20](example/my-portfolio/src/theme/ThemeContext.jsx#L20): runs when `theme` changes; [`src/components/Header.jsx` line 15](example/my-portfolio/src/components/Header.jsx#L15): adds a listener and removes it on [line 25](example/my-portfolio/src/components/Header.jsx#L25) |
| 13 | Styling in React | [`src/main.jsx` line 8](example/my-portfolio/src/main.jsx#L8): CSS import; [`src/components/Header.jsx` line 59](example/my-portfolio/src/components/Header.jsx#L59): class from state; [`src/components/ScrollProgress.jsx` line 11](example/my-portfolio/src/components/ScrollProgress.jsx#L11): inline `style` |
| 14 | npm packages | [`package.json` line 12](example/my-portfolio/package.json#L12): dependencies; [`src/components/Header.jsx` line 3](example/my-portfolio/src/components/Header.jsx#L3): importing from `react-icons` |

## More in the project

These are in the code but not on the slides. The project's
[`README.md`](example/my-portfolio/README.md) has the full topic table.

- Lists and keys: [`src/components/Skills.jsx` line 11](example/my-portfolio/src/components/Skills.jsx#L11)
- `children`: [`src/components/Section.jsx`](example/my-portfolio/src/components/Section.jsx)
- Passing a function to a child: [`src/components/Projects.jsx` line 72](example/my-portfolio/src/components/Projects.jsx#L72)
- Fetching data: [`src/components/Projects.jsx` line 17](example/my-portfolio/src/components/Projects.jsx#L17)
- Context: [`src/theme/ThemeContext.jsx`](example/my-portfolio/src/theme/ThemeContext.jsx)
- Custom hook: [`src/hooks/useScrollProgress.js`](example/my-portfolio/src/hooks/useScrollProgress.js)
