# KS-05 Ingest Pipeline for PDFs and Other Documents

**Summary**: Background worker that turns an uploaded file into indexed chunks: parse, chunk, split identifiers, embed, upsert, with visible job status.
**Phase**: 1 - Core retrieval
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/03-qdrant-collections]], [[tasks/hosted-brain/04-embedding-service]]
**Last updated**: 2026-12-26

---

## Scope

- SQLite tables `documents` (id, title, source_name, category, sha256, size, uploaded_by, created_at, chunk_count, status, error) and `jobs` (id, doc_id, kind ingest/reindex/delete, status, timestamps, error).
- Worker loop: picks the oldest queued job, runs parse -> chunk -> identifier split -> encode in batches -> upsert, updates status per step.
- Parsers for PDF (text layer), Markdown/TXT, DOCX; scanned PDFs fail with "no text layer, OCR not supported".
- Duplicate check by SHA-256.
- Re-index deletes old points first; delete job removes points then the file.
- Crash safety: a job left `embedding` after restart is re-queued.

## Acceptance criteria

- [ ] A 100-page text PDF ends `indexed` with a chunk count and page numbers on every chunk.
- [ ] A scanned PDF ends `failed` with the OCR message; nothing is upserted.
- [ ] Re-uploading the same file is refused as a duplicate.
- [ ] Killing the app mid-ingest and restarting finishes the job without duplicate points.
- [ ] Searches answer normally while a large ingest runs.

## Knowledge basis

- [[patterns/document-ingest-and-chunking]] - formats, chunk sizes, payload.
- [[patterns/identifier-splitting-at-ingest]] - splitter.
- [[decisions/background-ingest-jobs]] - job states, single worker.
- [[concepts/hosted-knowledge-server]] - expected size (~100 docs, ~30k chunks).
- [[concepts/current-brain-limits]] - no silent skips.

## Related pages

- [[tasks/backlog]]
