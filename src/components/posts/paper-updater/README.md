# Paper Updater integration handoff

The post and its three figures are prepared, but this task explicitly reserves
registration for a later task and prohibits YAML edits. The post therefore has no
route or entry in the site's search index yet.

Review finding **F1 is valid and remains a merge blocker**. The content-contract
gate rejects the unregistered MDX file. A successful production build does not
mean that `npm run verify` passes. No gate waiver is claimed.

Before merging, the registration task must add the post to `content/posts.yml`
using the repository's content contract, including its slug, title, summary,
tags, file, date, project, source_ids, and generated status. Metadata and
provenance must come from approved evidence; this handoff supplies no invented
values. Keep the orphan check and privacy checks intact.

After registration, run:

```sh
npm ci --no-audit --no-fund
npm run verify
npm run build
```

Confirm that the post has a route and is included in the generated search index.
Check the cohort and verification-stage controls in light and dark mode and at
375 px width.
