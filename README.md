# Net 90

![Net 90](preview.jpg)

A short browser game in the spirit of a border-checkpoint paperwork sim, except you are a creator and the paperwork is brand deals. Each day brings a queue of offers: an email or DM, a contract, a brand profile, and sometimes a brief. Find the bad clause, then stamp Accept, Negotiate or Decline. Rent is due on days 3, 5 and 7, and clauses you signed come back later.

Seven days, 24 offers, about eight minutes, six endings. The end screen lists what you missed and why each clause matters.

This is a game, not legal advice. Every brand is invented, and all web addresses use the reserved `.example` domain.

## Run it

```
node serve.js
```

Then open http://localhost:8090. There is nothing to install or build. Any other static server works too.

## Play

- Click a line to flag it, then stamp. You can also drag papers around, and drag a stamp onto the contract.
- Keyboard: Tab and Space to flag, `A` `N` `D` to stamp, Enter to move on, `M` to mute.
- Progress is saved in your browser, so a reload can continue the run. Nothing is sent anywhere.

## Test

```
node --test
```

Checks that every offer can be solved with rules already taught, that a perfect run wins, that accepting, declining or flagging everything loses, and that money and consequences land on the right day.

## Structure

| Path | What it holds |
| --- | --- |
| `js/data/rules.js` | The 13 rules: text, consequence and plain-English reason for each |
| `js/data/offers-*.js` | The offers, as plain data. `offers.js` explains the format |
| `js/config.js` | Every tunable number (rent, starting cash, trust) |
| `js/engine.js` | Pure game logic. Each function takes state and returns new state |
| `js/endings.js` | Endings and how one is chosen |
| `js/ui/`, `js/main.js` | Views, dragging, input and saving |
| `js/audio.js` | Sound effects made with WebAudio |

To add an offer, append it to an `offers-*.js` file and tag its bad lines with a rule id. The correct answer is worked out from the tags, and the tests check it.

Fonts are Archivo and Gochi Hand, both under the SIL Open Font License (see `fonts/`).
