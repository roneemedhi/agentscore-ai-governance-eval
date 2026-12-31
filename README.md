# AgentScore AI Governance Eval

> An agent that demos well can still behave badly. Score the behaviour, not the demo.

AgentScore is an evaluation workspace for checking AI-agent alignment, safety and governance signals, so teams can compare results and decide what needs fixing first. Sample scores shown in the app are illustrative, not claims about real models.

🚀 **Live Interactive Demo:** [Launch App](https://agentscore-ai-governance-eval.pages.dev/)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![AgentScore home screen, Judge alignment, with rubric and golden-set actions and an illustrative sample scorecard](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

Teams evaluating agents for internal or customer-facing use who need a repeatable scorecard rather than one-off impressions.

## What it does

- Rubric builder, score frontier models against criteria you control.
- Golden-set scenarios, log the cases that must keep passing.
- Groundedness and citation accuracy signals, watched over time.
- Alignment and safety scorecard, so the weakest signal is visible first.
- Compare runs after a change, instead of relying on memory.
- Light and dark themes (saved choice wins, else your system setting), WCAG AA text in both, typed rubric weights limited to 0 to 100 with a plain-English note, and stored weights and results repaired on load.

## What to try first

1. Build the rubric for one agent task.
2. View the golden set and score a run against it.
3. Review the alignment and safety signals that scored lowest, fix those first.

## Status

Free interactive demo on a pages.dev domain, no custom domain assigned yet. No payments. Premium help is enquiry only via [productbyronee.me](https://productbyronee.me).

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Tech stack

React, TypeScript, Tailwind CSS and Vite.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, keep changes focused, and describe how you tested them. Never commit secrets, API keys or personal information.

## Licence

MIT, see [LICENSE](LICENSE).
