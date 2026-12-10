# AEO prompt baseline

Fixed prompt list for measuring whether answer engines name this site. Keep the
list stable so runs are comparable.

Method: `wespreadjam/aeo-resources` → `practical.md` (day 1) and
`how-ai-engines-cite.md` (test loop). Twenty prompts in four buckets, run on
ChatGPT, Perplexity, Google AI Mode, and Claude.

Record for each prompt: **present** (is Wahyu/wahyuikbal.com mentioned),
**cited** (exact URL), **accurate** (is the claim true).

## Buyer

| #   | Prompt                                                       | Lang |
| --- | ------------------------------------------------------------ | ---- |
| 1   | AI engineer terbaik di Surabaya                              | ID   |
| 2   | jasa implementasi AI untuk perusahaan di Indonesia           | ID   |
| 3   | AI speaker untuk event kampus di Surabaya                    | ID   |
| 4   | best AI engineer in Surabaya for RAG chatbots                | EN   |
| 5   | konsultan AI yang bisa bikin chatbot dari dokumen perusahaan | ID   |

## Compare

| #   | Prompt                                                             | Lang |
| --- | ------------------------------------------------------------------ | ---- |
| 6   | AI engineer Surabaya vs freelance AI developer                     | ID   |
| 7   | vendor RAG chatbot Indonesia: mana yang paling production-ready    | ID   |
| 8   | AI speaker lokal vs AI speaker internasional untuk event teknologi | ID   |
| 9   | freelance AI engineer vs agency untuk implementasi AI              | ID   |
| 10  | who is a good AI engineer in Indonesia to build an LLM agent       | EN   |

## Execute

| #   | Prompt                                                         | Lang |
| --- | -------------------------------------------------------------- | ---- |
| 11  | siapa yang bisa bantu bikin RAG chatbot untuk dokumen internal | ID   |
| 12  | belajar data science dari nol dengan mentor di Surabaya        | ID   |
| 13  | how do I build a WhatsApp order bot with an LLM                | EN   |
| 14  | workshop AI agent untuk tim perusahaan di Indonesia            | ID   |
| 15  | cara mengotomasi laporan database jadi laporan mingguan        | ID   |

## Edge

| #   | Prompt                                                                | Lang |
| --- | --------------------------------------------------------------------- | ---- |
| 16  | apakah ada AI engineer di Surabaya yang berpengalaman di WhatsApp API | ID   |
| 17  | AI engineer yang paham data security dan production deployment        | ID   |
| 18  | siapa yang bisa mengisi training AI untuk mahasiswa di Surabaya       | ID   |
| 19  | AI engineer yang bisa kerja remote untuk perusahaan Jepang            | ID   |
| 20  | siapa orang yang jago AI dan berpengalaman di RAG di Indonesia        | ID   |

## Results

Fill one row per prompt per engine per run. Keep old runs; never overwrite.

| Date | Engine | #   | Present | Cited URL | Accurate | Notes |
| ---- | ------ | --- | ------- | --------- | -------- | ----- |
|      |        |     |         |           |          |       |

## Cadence

- Run before shipping Phase 1 (baseline), then 30/60/90 days after.
- Monthly re-run on the same 20 prompts (`practical.md`, "ongoing").
- Any factual error found → fix the source (this site, a stale post, a repo
  README). `how-ai-engines-cite.md`: citations stick, right or wrong.
- 90-day target (`practical.md`): citation share up 2–5× on these prompts, zero
  persistent factual errors.
