# Document Ingest and Chunking

**Summary**: How uploaded files become searchable chunks: accepted formats, parsing, chunk size, metadata kept per chunk, and what happens on failure.
**Sources**: User's description on the call (2026-12-26: "adding document in term it is PDF or something"); my picks on 2026-12-26.
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Formats (my pick)

| Format | Parser | Notes |
| :--- | :--- | :--- |
| PDF with a text layer | `pypdf` | Page numbers kept |
| Markdown, plain text | built-in | Headings kept as section titles |
| Word `.docx` | `python-docx` | Headings kept |
| Scanned PDF (no text layer) | Rejected with a clear job error | OCR is out of scope for v1 |

Upload limit: 50 MB per file (my pick).

## Chunking (my pick)

- Target ~512 tokens per chunk with 64-token overlap, measured with the BGE-M3 tokenizer.
- Split on headings and paragraphs first, then sentences; never mid-word.
- Each chunk payload: `doc_id`, `title`, `source_name`, `category`, `page` (start page), `chunk_index`, `text`, `identifiers`.
- 100 docs x ~75 pages lands near 30,000 chunks ([[concepts/hosted-knowledge-server]]).

## Pipeline steps

1. Store file under `data/uploads/<doc_id>/`, record SHA-256; same hash re-upload is refused as a duplicate.
2. Parse -> chunks -> [[patterns/identifier-splitting-at-ingest]].
3. Encode in batches with BGE-M3 ([[concepts/bge-m3-embedding-model]]).
4. Upsert to Qdrant; on re-index, delete old points for `doc_id` first.
5. Mark job `indexed` with chunk count, or `failed` with the error ([[decisions/background-ingest-jobs]]).

## Related pages

- [[index]]
- [[patterns/index]]
- [[tasks/hosted-brain/05-ingest-pipeline]]
