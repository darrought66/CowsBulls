# Cows & Bulls

A browser game based upon a traditional paper game. The player guesses a hidden 4 symbol **code** where each symbol is one of six images. S/He gets up to **8** tries. After each guess, the row shows a score: correct digit **and** position vs correct digit in the **wrong** position.

**History & Details: [https://en.wikipedia.org/wiki/Bulls_and_cows](https://en.wikipedia.org/wiki/Bulls_and_cows)**

**Live Demo:** [http://www.darrought66.com/](http://www.darrought66.com/)

## How to Play

1. Click **Play Game** to start (the app also initializes a round after the first render).
2. Use the **active** row: click each peg to cycle through symbols. (? is a placeholder, not a word).
3. Press **Guess** to submit. Earlier rows stay locked; the next row unlocks until you win, lose, or restart.
4. **Win** if the score shows **4** correct positions (displayed as `4/0` in the UI—four “bulls”, zero “cows”).
5. **Lose** if you use all 8 rows without guessing the code; the secret row is then revealed.

## Tech Stack

- **Angular** 21 (standalone components, signals / `model()` where used)
- **TypeScript** 5.9
- **Unit tests:** `ng test` (Vitest via Angular’s test builder—see `angular.json`)
- Node v25.9.0

## Getting Started

```bash
npm install
npm start
```

Then open the URL shown in the terminal (usually `http://localhost:4200/`).

Other scripts:


| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run build` | Production build output         |
| `npm run watch` | Development build in watch mode |
| `npm test`      | Unit tests                      |


## Project layout (high level)


| Path                   | Role                                       |
| ---------------------- | ------------------------------------------ |
| `src/app/play-box/`    | Game shell: start round, scoring, win/lose |
| `src/app/secret-row/`  | Hidden code row                            |
| `src/app/play-row/`    | One guess row (items + Guess button)       |
| `src/app/control-row/` | Message + **Play Game**                    |
| `src/app/item/`        | Single peg: image, value, lock/cover       |
| `public/`              | PNG assets (`0.png`–`6.png`, `cover.png`)  |
| `docs/`                | Design notes (`design.txt`)                |


## Images & Preloading

Game images live under `**public/`** and are referenced from components (e.g. `cover.png`, `{value}.png`). `src/index.html` includes `**rel="preload"**` hints for those assets to reduce first-click lag.

## License

This project is licensed under the **Apache License 2.0**—see the `[LICENSE](./LICENSE)` file (copyright: Timorhy "Rob" Darrough Jr.).

## Contributing / contact

**darrought66@gmail.com**

**There is no bug tracker, just email me.**

It is Apache license, meaning your free to use it however you wish, whether that be an example in a course, book, Udemy or YouTube video or start your own project doing it your way. Indeed, I would love to know if you found this useful.

