# Method, provenance and limitations

Research date: 23 September 2026. This is an editorial research collection, not a systematic bibliometric review or an exhaustive list of COMPAS users.

1. Inspected local site package entries, then downloaded the live Mission Control fleet and materials JSON. The fleet snapshot was generated 2026-09-23; materials 2026-09-20.
2. Searched explicit COMPAS, COMPAS FAB, RRC, XR, Timber, Slicer, FEA, CRA and associated project terms across institution, researcher, repository, publisher and proceedings sources. Expanded from institutional pages to cited papers and project galleries.
3. Checked primary evidence where accessible: methods sections, project descriptions, repository requirements and author affiliations. Search crawl dates were not used as publication dates.
4. Read downloaded PDFs as text and visually checked the Cloud Cities title/affiliation/abstract page. That page resolved a previously ambiguous Bartlett lead. The verification render is in `verification/`.
5. Extracted page image/video URLs and bibliographic metadata into a manifest. Images are candidates, not a curated photo library: some have multiple resolutions or belong to neighbouring content on multi-project pages. Review subject, dimensions, crop and rights before use.
6. Generated readable Markdown, JSON/CSV inventories and a BibTeX working bibliography from the saved evidence.

## Evidence categories

- `explicit_use`: primary source describes an implemented workflow; the record's type still distinguishes software, teaching, ongoing research and a built project.
- `explicit_credit`: named package contribution in project credits, without detailed methods.
- `explicit_dependency`: project repository explicitly requires a package.
- `explicit_use_companion_paper`: project image page paired with a verified methods paper.
- `published_project_statement`: published project text identifies use, but evidence is not an independently inspected implementation.
- `primary_metadata_secondary_fulltext`: institutional publication metadata verified; implementation text located in an author-uploaded copy.
- `author_portfolio_mention`: useful firsthand lead, but technical scope needs confirmation.
- `citation_only`: background/reference, not demonstrated use.
- `publication_venue_only`: hosting or publishing relevant work, not institutional adoption.

## Access limitations

The source manifest records curl exit codes, response URLs, content types, timestamps, hashes and local paths. Publisher/SSRN 403 responses and Princeton PDF 401 were retained as failures, with available indexed/institutional evidence distinguished in the annotations. No authentication or access restrictions were bypassed. HTTP 200 alone does not prove a full readable article: some sites use client-side rendering. The Striatus project site, for example, yielded no useful plain text; the structural paper is the stronger evidence.

The raw directory contains public HTML/PDF research snapshots, including full proceedings and theses (roughly 310 MB in this collection). These are for local research, not website redistribution. Figures and photographs have their own credits and rights. License notes are source observations, not a blanket clearance.

## Reproducing

From the repository root:

```sh
python3 __temp/_crawled_content/scripts/crawl_sources.py --resume
python3 __temp/_crawled_content/scripts/build_catalogue.py
```

The crawler uses Python's standard library and `curl`. It requests up to six sources concurrently with time/size limits. `--resume` retains successful snapshots and retries failures/new URLs; omit it to refresh all sources. Re-running can change dated content, so preserve the existing manifest if an immutable audit trail is needed. PDF text extraction used local Poppler `pdftotext -layout`; it is not required to regenerate the catalogues.

No site content was published, no third parties were contacted, and no application/package code was changed.


## Community supplement

See [COMMUNITY_USAGE.md](COMMUNITY_USAGE.md) for the forum/issue review and coverage limits. Its 21 records remain separate from the publication/project references and are not added to the bibliography or counted as distinct completed projects. `self_reported_implemented` means a public author describes using the software; `self_reported_software_release` means an announced extension; `self_reported_partial_success` distinguishes working portions from unresolved capabilities; `attempted_workflow` and `prospective_workflow` do not establish successful adoption. Same-author reports and overlap with existing research are flagged.

The community API crawl indexed 767 non-PR issues from core, FAB, FEA, RRC and Timber. Core pages 11–16 returned HTTP 422, so the oldest core reports are not fully covered. Comments were not systematically reviewed. Original JSON and per-request timestamps/hashes are retained. Community media URLs are leads, not publication permission. Rebuild the curated supplement with `python3 __temp/_crawled_content/scripts/build_community.py`.


## Scholarly-index expansion

[OpenAlex and Semantic Scholar follow-up](SCHOLARLY_EXPANSION.md) adds ten verified papers, for 31 literature records and 55 publication/project references overall. The query/citation corpus contains 118 deduplicated records and 82 citation edges. Search throttling, fragmented software-version citations and unrelated COMPAS namesakes prevent interpreting this as an exhaustive census. New source downloads and media candidates are included in the main manifest and catalogue.
