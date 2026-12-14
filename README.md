# Fearless Draft Room — Cloud9 x JetBrains (Category 2)
Best-of-5 Fearless Draft board for LoL coaches: champions picked in earlier games are
automatically locked out for both teams, composition is scored explainably
(engage/peel/waveclear/scaling/damage mix), a macro plan (early/mid/late) is generated
from the actual draft, and a 30-second coach sheet exports as Markdown.
## Run
Open `index.html` / GitHub Pages demo. Auto-draft fills both sides; click champions to
draft manually; switch games to see fearless locks strike through the pool.
## Data
Champion names only, no Riot artwork/assets. Attribute scores are a labelled,
staff-editable sample; GRID data is optional per rules and can replace the pool
(same {name,role,dmg,engage,peel,wave,scale} shape in app.js).
## JetBrains tools
Built in WebStorm with Junie/Air-style agent workflow; `.idea/` committed as evidence.
See AI-WORKFLOW.md (also the Best AI-Powered Workflow Story bonus entry).
## Test
`node test.mjs` — fearless lock, duplicate pick, coach sheet, scoring.
Not affiliated with Riot Games or Cloud9.
