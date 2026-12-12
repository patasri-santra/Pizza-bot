# Pizza Shop FAQ Agent 🍕

A small RAG (Retrieval-Augmented Generation) agent built with plain Node.js. It answers customer questions using only the shop's facts, and says "I don't know" when it has no answer.

## How it works

1. **Embed facts:** each fact is converted into a fixed-length list of numbers (embedding) that captures its meaning. This is done once at startup.
2. **Embed the question:** the customer's question is converted the same way.
3. **Retrieve:** cosine similarity finds the fact closest in meaning to the question.
4. **Threshold check:** if the best score is below 0.73, the agent replies "I don't know" and skips the LLM.
5. **Generate:** otherwise, the fact and question go to the LLM, which answers using only that fact.

Plain code decides whether to answer. The LLM only writes the reply.

## Project structure

| File | Purpose |
|---|---|
| `facts.mjs` | the shop's knowledge (array of facts) |
| `embed.mjs` | turns text into an embedding |
| `cosineSimilarity.mjs` | compares two embeddings |
| `search.mjs` | finds the best fact, or `null` |
| `llm.mjs` | generates the final answer from the fact |
| `main.mjs` | runs the full pipeline |

## Setup

```bash
npm install
```

Create a `.env` file (see `.env.example`):

```
GEMINI_API_KEY=your_key_here
```

## Run

```bash
node --env-file=.env main.mjs
```

## Tech

Node.js, Google Gemini API (embeddings and text generation).

## Design decisions

- Fact embeddings are cached in a `Map`, so each question costs one embedding call.
- The 0.73 threshold was chosen by testing relevant and irrelevant questions, not guessed.
- The system prompt restricts the LLM to the retrieved fact, to reduce hallucination.

## Limitations

- Keyword-level typos and very vague questions can score low.
- The threshold is tuned on a small fact set and should be retested for new data.