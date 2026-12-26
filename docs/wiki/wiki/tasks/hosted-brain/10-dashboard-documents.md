# KS-10 Dashboard Document Management

**Summary**: Pages to upload, list, inspect, re-categorize, re-index and delete documents, with live ingest status.
**Phase**: 3 - Dashboard
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/05-ingest-pipeline]], [[tasks/hosted-brain/09-dashboard-auth-and-users]]
**Last updated**: 2026-12-26

---

## Scope

- Upload form: one or more files, title (defaults to file name), category from the six values; size and type checked before saving.
- Document list: title, category, pages, chunks, status badge, uploaded by, date; filter by category and status; HTMX polling updates status while jobs run.
- Document page: metadata, job history with error text, first chunks preview, buttons Re-index, Change category, Delete (with confirm).
- Category change updates Qdrant payload without re-embedding.

## Acceptance criteria

- [ ] Uploading a PDF shows `queued`, then `parsing`, `embedding`, `indexed` without a page reload.
- [ ] A failed document shows the error text on its page.
- [ ] Delete asks for confirmation and removes the file, the row and all its points.
- [ ] Changing category is reflected in search filters immediately.
- [ ] Pages are usable with keyboard only and have form labels (accessibility).

## Knowledge basis

- [[patterns/document-ingest-and-chunking]] - formats, limits, duplicates.
- [[decisions/background-ingest-jobs]] - job states shown here.
- [[patterns/remote-brain-in-max-modes]] - the six category values.
- [[concepts/current-brain-limits]] - failures must be visible.

## Related pages

- [[tasks/backlog]]
