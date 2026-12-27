# Hitler News — aggregation rails

Static chronological link reader for Nausicäa. No affiliation with Hacker News or Y Combinator. Historical and contemporary comparisons require independent evidence; no extremist advocacy.

The reader loads `hn/sources.json` and `editions/index.json` directly. Each HN entry and each linked source cited in a Gerda edition counts as one reference. Exact resolved HTTP(S) URLs share one headline. Query strings and fragments stay distinct. Dated source readers and related links supply context. The Gerda edition count covers the subtitle files separately.

Open [repeated](https://hn.nausicaa.report/#repeated) for all recurring sources, or expand the reference count beneath any recurring headline. Search includes earlier labels, dates and edition titles. Each citation links to the archived SRT and the dated reader when supplied. An HN entry keeps its own date, title, editorial status, note, tags and related link. For sources found only in Gerda, the newest citing edition supplies the headline and sort date. An edition date may differ from the publication date. Imported links are not freshly verified. Tags are discovery aids, not legal conclusions. No fabricated points, votes or comments.

Run `node --test hn/archive.test.mjs` from the repository root with Node 22.18 or newer to check the reader against both feeds. The site needs no build step or additional manifest.

Add entries to sources.json with title, url, ISO date, tags (array), status, note, and optional reader link. Use date of publication when known; otherwise identify the observation date explicitly. Distinguish primary records, reporting, research and submissions. Preserve corrections in commit history and mark superseded claims. SAVE, CAT, IHRA / WWII and Brigid are distinct research tracks. Do not publish private user records.

The public reader is served by the repository-root index.html; the Gerda subtitle reader is at gerda/index.html. The hn/index.html route redirects to the publication root for legacy links. Continue to maintain hn/sources.json on main; no duplicate manifest or separate repository is needed. The intended custom hostname is hn.nausicaa.report; activation requires GitHub Pages custom-domain configuration and a Cloudflare DNS CNAME to phillipberetta.github.io. No automated external crawling is included.

## Brigid and HN: entitlement and performance

Apply [BURDENS.md](BURDENS.md) to consequential source notes and Brigid research: identify the office or contract, entitlement holder, burden of production, burden and standard of persuasion, claimed discharge, and actual performance. Wood's judicial-oath analysis and operative servicer contracts anchor this method. Preserve the distinction between congestion, directional bias and unexplained variability; investigate a supported corruption hypothesis without turning an anomaly, association or procedural disposition into a finding. Changing the label does not change the entitlement or discharge the obligation.
