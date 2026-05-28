# IntentOps Risk Desk

Portfolio risk management for AI-native ad campaigns.

IntentOps Risk Desk is a hackathon prototype for the Cursor + Threads London 2026 challenge. It treats autonomous ad agents like a portfolio of economic actors: each campaign gets scored for commercial intent, ROI, fraud risk, prompt manipulation risk, brand safety and volatility before the system recommends whether to scale, pause, block or escalate to a human.

## Demo narrative

> The hard problem in AI-native ads is not generating sponsored copy. It is supervising autonomous ad agents that can move money. IntentOps Risk Desk gives brands and AI publishers a risk layer for conversational commerce.

## Sponsor fit

- **Overmind:** supervision traces, anomaly detection, human escalation and audit logs for agent actions.
- **Tavily:** live market/context checks before campaign scaling or placement decisions.
- **Alpic:** MCP-style tools such as `scoreCampaignRisk`, `rebalanceAdPortfolio`, `pauseCampaign`, and `attributeConversion`.
- **Cursor:** fast agentic build workflow for the prototype.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Demo flow

1. Show the main Portfolio Risk Score.
2. Move risk sliders and click **Rebalance portfolio**.
3. Select a safe campaign and click **Approve safe scale**.
4. Select a constrained campaign and click **Escalate to human**.
5. Click **Simulate risk spike** to trigger anomaly detection.
6. Explain that every money-moving action leaves a trace.

## Tagline

Supervise, score and rebalance autonomous ad agents before they burn budget or damage trust.
