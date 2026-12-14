# Hitler News — aggregation rails

Static chronological link reader for Nausicäa. No affiliation with Hacker News or Y Combinator. Historical and contemporary comparisons require independent evidence; no extremist advocacy.

The reader loads sources.json and the existing Gerda editions/index.json. It deduplicates exact resolved URLs and imports edition dates (not necessarily source publication dates). Imported links are not freshly verified. Tags are discovery aids, not legal conclusions. No fabricated points, votes or comments.

Add entries to sources.json with title, url, ISO date, tags (array), status, note, and optional reader link. Use date of publication when known; otherwise identify the observation date explicitly. Distinguish primary records, reporting, research and submissions. Preserve corrections in commit history and mark superseded claims. SAVE, CAT, IHRA / WWII and Brigid are distinct research tracks. Do not publish private user records.

No automated external crawling or DNS configuration is included. The current Pages path is /gerda/hn/. A distinct custom hostname requires a separate routing or hosting configuration; do not change the root Gerda custom domain without approval.
