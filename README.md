# Nausicäa — Hitler News and Gerda

- `/`: Hitler News documentary link reader; source manifest: `hn/sources.json`.
- `/gerda/`: Gerda, please calm yourself — independent satirical subtitle archive; data remains in `editions/` and `docs/`.
- `/hn/`: legacy reader route; redirects to the publication root.

GitHub Pages: publish `main` from `/ (root)`. Configure custom domain `hn.nausicaa.report` in Settings → Pages, and a DNS-only Cloudflare CNAME named `hn` pointing to `phillipberetta.github.io`. Enable HTTPS enforcement once the certificate is available. Existing archive files and the HN source aggregation path are unchanged.
