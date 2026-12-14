# Best AI-Powered Workflow Story — Fearless Draft Room
Problem: fearless-draft state across a Bo5 is exactly the kind of bookkeeping humans
botch in spreadsheets at game 4, and coaches have ~5 minutes between games.
Workflow: (1) Junie/Air-style agent drafted the Series state machine + scoring core
from a one-paragraph spec in WebStorm; (2) I wrote the invariants as tests first
(fearless lock throws, duplicate pick throws, coach sheet lists locks) and let the
agent iterate until green; (3) UI was generated against the tested core, never the
reverse — every button calls the same functions the tests cover; (4) explainability
was a hard requirement: scoring returns reasons, macro plan derives from draft
attributes, no template text.
Result: a working, tested draft room in one sitting, with the boring correctness
(locks, ledger, export) machine-verified and human time spent on coaching logic.
Honest limit: champion attributes are a sample dataset; GRID import is the next step.
