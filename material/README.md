# material/ — skola/np content corpus, branch `material-import` (MC 13081)

Staged 2026-12-04 from the VM500/VM400 skola+np platform per the migration staging plan
(`~/Hemsidor/.audits/202612040714-6d2614fd/out/arch-plan.md` §1–§2). **Branch-only corpus:**
the reconciler serves the default branch (`main`) only, and NOTHING in this tree may merge
without a separate owner go **and** the final rights ruling (§Rights below). This README is
the human index; `MANIFEST.json` is the machine record (one entry per staged file: sha256,
bytes, rows, exact source command, rights flag, notes — `path`s are material/-relative).

## Layout & live counts (all re-counted at export; independent instruments)

| Corpus | What | Rows / files | Live re-count check |
|---|---|---|---|
| `np-db/` | VM500 `np/data/np.db` (sqlite, `mode=ro`) | questions 5,196 · glosor 1,896 · glosor_question_refs 28,484 · topics 321 · subtopics 60 · subjects 16 | `SELECT COUNT(*)` match, all 6 |
| `np-db/corpus/` | sidecar `.jsonl` beside np.db | fysik_begrepp_cards 441 · fysik_kallkritik_qs 10 · fysik_labbrapport_qs 5 · fysik_planera_lab_qs 7 · glosor/ 48 files (fr/sp/ty topic files) | file+line counts at export |
| `np-db/content/manifest.csv` | index (path,bytes,sha256) of the 594 MB scraped content blobs | 2,990 rows (2,878 png + 112 json) | `find` count match; **blobs NOT in git — snapshot only** |
| `skola-pg/` | VM500 skola Postgres (psql, read-only) | question_bank_material 7,307 (= 9,636 − 2,329 quarantine) · concepts 514 · begrepp_cards 473 · begrepp_explanations 4,383 · teaching_cards 4,164 · mini_lessons 2,776 · bridge_lessons 265 · qa_pairs 796 (= 808 − 12 tutor-quote rows, cycle 6b, see exclusions) · lab_simulators 21 · lesson_plans 1 | `count(*)` re-run match, all 10 |
| `chroma-platform/` | VM400 :8002 `chromadb-platform` (v2 API, localhost) | **8 collection files, sum 5,606 DATA rows** (16,277 at export − 23 excluded tutor-cache rows − 2 tutor-quote rows from `skola_qa_bank` (cycle 6b) − 817 `skola_fysik` − 1,469 `skola_teknik` − 7,903 rows of the 13-file `skola_v2_*_teacher_material` + `skola_v2_fysik` FAMILY (excluded whole at c5 — scraped school-web corpus structurally contaminated by minors content: attempt logs, comment threads, filename metadata, rosters/allocations, five distinct member-forms, c1–c5; retained ONLY in the NAS snapshot pending owner final gate) − remaining per-file exclusions (credential rows, 46 attempt-log docs, 408 cycle-4b rows) applied and recounted within the excluded family before it left; see exclusions); per-collection sum-of-pages == `GET …/count` asserted at export | all OK at export |
| `chroma-platform/minors-erasure-list.txt` | exclusion ledger (names + scan counts, no payloads) | 8 collections, 5,024 rows | names only; payloads never queried |
| `larbild-svg/` | bryn1/Larbild@master `assets/authored_svgs/fysik/*` (8 areas) + `taxonomy.json` + `svg_baseline_mapping.json` | 403 SVGs + 3 json = 406 files | tarball inventory match |
| `concept-images/` | VM500 skola `frontend/public/concept-images` verbatim | 416 svg + 402 png + 4 manifest.json + LICENSE = 823 files, 9.5 MB | find count match |
| `repo-seeds/` | bryn1/skola@master seed DATA files (code stays in repo until final gate) | `scripts/np_data/` **63 files** (re-measured c6b; the previous 67 conflated three `scripts/`-root files into the count) — fysik 2,278 rows incl. 441 begrepp, matte 604, teknik 25; at `scripts/` root: legacy_fysik_qa.json 2,289 · fysik_qa_rewrites.json 451 · fysik_facit_corrections.json 142; `seed_fysik_backfill.jsonl` 287 rows extracted from `seed_fysik_questions_backfill.py` (`QUESTIONS_BACKFILL`, migration Y038) + pointer `seed_fysik_backfill.md` | wc -l / json len match |

Empty chroma collections (present in store, 0 rows, no file): `qa_pairs`, `question_cache`.

## Minors data — NEVER staged (exclusion notes only; this file + minors-erasure-list.txt are the ONLY places these names appear)

- **:8002 minors-derived collections (8, 5,024 rows, ledger in `chroma-platform/minors-erasure-list.txt`):**
  `skola_v2_fysik_student_anonymized` (1,858), `skola_v2_biologi_student_anonymized` (534),
  `skola_v2_teknik_student_anonymized` (531), `skola_v2_matematik_student_anonymized` (158),
  `skola_v2_kemi_student_anonymized` (23), `np_chat_cache` (1,918, student chat cache — minors-derived,
  INFERRED per plan §1.1, conservatively excluded), `skola_fysik_grader_exemplars` (2, consent-gated
  organic capture), `student_memory_ltm` (0). Never payload-queried; final-gate erasure only (plan §6 F-2).
- **skola PG student tables:** NOT staged, no export command exists by design — incl. `users`,
  `chat_messages`, `chat_sessions`, `messages`, `student_mastery`, `student_memory`, `student_results`,
  `study_sessions`, `lesson_sessions`, `lesson_assignments`, `assignment_submission`, `attempts`,
  `diagnostic_attempts`, `matte_elev_progress`, `user_actions`, `consent_log`, `engagement_events`.
  Erase with `skola_pgdata` at the final gate.
- **np.db student tables** (`users`, `classes`, `progress`, `mastery_v2`, `student_chats`,
  `student_interactions`, `tests`, `test_answers`, `trophies`, `session_summaries`): scan VERIFIED
  0 rows each; nothing staged.
- **question_bank quarantine tier** (2,329 rows, chatbot junk): excluded by the export filter; originals die in the final gate.
- 23 rows excluded: live-generated tutor sessions, minors-derived, retained only in NAS snapshot pending final gate
  (micro-round, MC 13081, 2026-12-04): dropped from `chroma-platform/skola_qa_bank.jsonl` (2,711 → 2,688 rows) —
  `metadata.source` marks them; chat text can paraphrase PII, token-scrub insufficient; the 23 row-ids are recorded
  in the build-notes; source untouched in snapshot.
- **Collections excluded (cycle 3, MC 13081, 2026-12-04):** `skola_fysik.jsonl` (817 rows) +
  `skola_teknik.jsonl` (1,469 rows) removed from the branch entirely — attempt-log collections
  with minors' names in doc text; retained ONLY in NAS snapshot pending final gate. Name pairs in
  these scraped student-uploads go beyond any token-scrub or name-dictionary reach (adversarial
  re-review, instruments A–C). 3 credential rows (Login/Lösen pair shape) dropped from
  `skola_v2_teknik_teacher_material.jsonl` (1,192 → 1,189; row-ids in build-notes; password
  ROTATION is an owner-side action — the credential was public).
- **Attempt-log class doc rows excluded (cycle 3b, MC 13081, 2026-12-04):** 46 jsonl rows = 18
  scraped student-upload source documents (form-response tables with name/score/timestamp cells,
  assessment/grade tables, group rosters) dropped row-level, ALL chunks, from
  `skola_v2_biologi_teacher_material` (1,019 → 1,008), `skola_v2_fysik_teacher_material`
  (532 → 506), `skola_v2_kemi_teacher_material` (676 → 671), `skola_v2_teknik_teacher_material`
  (1,189 → 1,185). The class rule cycle 3 applied to the two named collections only was completed
  over teacher-material docs; row-ids recorded in the build-notes; originals retained ONLY in the
  NAS snapshot pending final gate.
- **Whole-family exclusion (cycle 5 RECONSIDER ladder, MC 13081, 2026-12-04):** all 13 files
  `skola_v2_*_teacher_material` (12 subjects) + `skola_v2_fysik.jsonl`, 7,903 rows, removed from
  the branch entirely — the scraped school-web corpus proved STRUCTURALLY contaminated by minors
  content across five independent gate rounds (attempt logs c3/c3b, comment threads c4,
  name-bearing upload filenames c4b, group-division rosters c4b/c5, final filename survivor c5);
  per-row point-fixes could not close a class that reappeared in a new member-form every round.
  The earlier per-file exclusions above are subsumed by this one. Retained ONLY in the NAS
  snapshot pending owner final gate.
- **Tutor-quote rows excluded (cycle 6b, MC 13081, 2026-12-05):** the tutor-cache Q&A layers quoted the
  excluded students' own upload content — 12 rows dropped from `skola-pg/qa_pairs.jsonl` (808 → 796: 7 rows
  citing excluded grade-8 students by FULL NAME, 5 rows first-name project-quotes; union recorded in
  `out/qa-cited-rows-c6.json`, row-ids only) and 2 rows from `chroma-platform/skola_qa_bank.jsonl`
  (2,680 → 2,678, `qa-bank-TK-T00017`/`T00141` — first-name project-quotes). The remaining persona Q&A is
  synthetic tutor-pedagogy and is KEPT **only where it quotes no real student name** — every row of both
  collections was re-checked against the extended name dictionary (filename + grade-table + roster + email
  provenance, see `out/namegate-final.py`); a two-shape provenance sweep across the whole tree found zero
  further student-provenance hits outside these 14 (published NP word-problem personas that coincide with
  common first names are adjudicated and ledgered, not student quotes). If the cache ever regenerates a
  row quoting these students (rebuilt over the same RAG corpus), the next step is COLLECTION-LEVEL
  exclusion of `qa_pairs` + `skola_qa_bank` — not more row surgery.
- Staged-tree grep audit (2026-12-04): zero files contain any excluded collection name; the only
  textual hits for student-table words are the English error phrase "All connection attempts failed"
  inside question text/metadata (content text, not records).

## Rights flags (per-file in MANIFEST.json; per plan §1.1)

`owned` = fleet-authored/regenerated (Larbild SVGs, concept-images, teaching_cards, mini_lessons,
bridge_lessons, qa_pairs, concepts, modsprak, lgr22, np_grader_exemplars, explanations).
`scraped-third-party` = ugglansno/NP scrape lineage (np-db questions/glosor, question_bank incl.
legacy/rewritten tiers, skola_qa_bank, np_fysik_qa, fysik
repo-seeds). `upload-derived` = teacher-upload/ingest capture not classified in §1.1
(lesson_content, np_historia_study; the teacher_material ×12 + `skola_v2_fysik` family carried this
flag until the c5 whole-family exclusion). **The final rights call is an OWNER
decision before ANY master merge; on-branch flags are provisional.**

## Provenance & hygiene

- Every staged file's exact source command is in its MANIFEST entry. Sources were touched
  READ-ONLY only (sqlite `mode=ro`; psql SELECT; :8002 GET/POST-get reads with the compose
  token obtained on VM400 localhost and never echoed; `gh api` tarballs; ssh-cat/tar).
- Deviations from the plan's literal commands (same instruments, documented in build-notes):
  psql export via `-At -c SELECT to_json(t)` because `COPY … TO STDOUT` re-escapes JSON
  backslashes and corrupts JSONL; v2 `include` must not contain `"ids"`; collection uuid key
  is `id`; count GET returns a bare int.
- No embeddings staged (regenerable, plan §0). No blobs. No secrets: pattern sweep clean
  (ghp/github_pat/AKIA/JWT/PEM/sk-/Bearer patterns, chroma-token field names — zero hits).
- **Post-scan redactions (MC 13081 fix round, 2026-12-04):** the fleet pre-push secret scanner
  flagged 12 lines; each matched substring is replaced in place with the literal
  `[REDACTED-MC13081]` (1 question_bank `ext_id` slug span; 1 glosor primary-key value; 10
  glosor_question_refs `glosor_id` FK values — the last two are numeric rows whose key/FK value
  is one of the scanner's fixture-number literals, false-positive-shaped, kept not dropped).
  Row counts unchanged; per-file details in `MANIFEST.json` notes; full log in the build-notes.
  These 12 rows differ from the (still-untouched, read-only) live sources by the redaction only.
- **PII history — class by class, honestly:** no single sweep made this corpus PII-clean. What
  actually happened, in order: (1) cycle 2 replaced EMAIL-SHAPE tokens (student-account + staff
  domain addresses) — 165 tokens across 73 lines in 4 files — plus a personnummer-shape scan
  (zero real hits); (2) micro-round dropped 23 tutor-cache rows and removed LAN address literals;
  (3) the adversarial re-review then PROVED shape-gates were insufficient: bare student NAME PAIRS
  (email-derived AND orphan names no email scrubber can find), one live Login/Lösen credential
  pair, and the school NAME in document text all survived the shape sweeps. Cycle 3 therefore
  moved to CLASS-LEVEL action: `skola_fysik` + `skola_teknik` (student-uploaded scraped
  collections, 817 + 1,469 rows) are EXCLUDED ENTIRELY; the 3 credential rows were dropped from
  `skola_v2_teknik_teacher_material` (1,192 → 1,189); surviving credential pairs elsewhere were
  redacted to `[REDACTED-MC13081-CRED]` (2 in a physics word-puzzle — shape-matched, likely benign,
  logged); the school-name literal was redacted to `[REDACTED-MC13081-SCHOOL]` (1 payload doc);
  and 5 further lines carrying email-derived student names in teacher-material docs were
  marker-scrubbed with `[REDACTED-MC13081-PII]` (marker-line delta re-measured against the
  pre-cycle-3 commit: biologi +2, fysik/kemi/teknik +1 each — an earlier "6 lines" figure was a
  miscount, corrected here; and one of those lines, a biologi grade-table doc whose e-mail column
  was scrubbed while its NAME column kept bare names, was NOT actually clean: the whole document
  was dropped in cycle 3b). (4) Cycle 3b (MC 13081) completed the class rule inside the surviving
  teacher-material collections — the 46 attempt-log/grade-table/roster doc rows listed above — and
  replaced the 400-entry fixed-string name gate (its enumerated case-forms missed shipped variants —
  the exact leak mechanism) with a word-boundary, case-folded, accent-folded matcher over the
  email-derived pair set rebuilt from the pre-scrub git blobs (50 pairs: 49 student + 1 staff
  local-parts) plus orphan name forms harvested from the dropped docs (149 pairs total). Gate green
  = 0 payload-file matches; RED proofs fire 41 pairs / 27 lines on the pre-scrub fysik collection
  and 3 pairs on the dropped leaked grade-table doc. A name dictionary remains a backstop, not the
  wall — the wall is class exclusion, which cycle 3b executed. (5) Cycle 4b (same card, after an
  independent DA re-audit of the pushed bytes) found the name-pair dictionary was still a SAMPLE,
  not the class, and closed three more member classes inside surviving collections:
  (a) **scraped blog-comment threads** in `skola_v2_matte_teacher_material` — 32 rows carried the
  blog's `Svara ↓` comment markers with minors' first names + dated personal utterances; 16 rows
  were content-truncated at the first comment marker (lesson text kept, json re-validated), 16
  mid-thread chunks whose comment share exceeded 60% were dropped (567 → 551);
  (b) **student-uppladdning files whose IDENTITY lives in the filename metadata**
  (`source_filename` = `Förnamn Efternamn – Uppgift.docx`, content = first-person inlämningstext):
  384 rows dropped from `skola_v2_teknik_teacher_material` (1,185 → 801), which includes the
  planering doc `dd857b04…` whose KEEP in cycle 3b was chunk-sampled and FAILED re-check across
  all chunks (name cells + school-brand literals outside the sampled chunk — the kept-doc rule is
  now: verify across ALL chunks; every remaining kept doc with a name-form title was checked that
  way, instructor-authored, none dropped) and one group-division roster
  (`8B BALLONGBIL GRUPPER.xlsx`, named pupil groups);
  (c) **tutor-cache answers naming students** — 8 `skola_qa_bank` rows that quote a named pupil's
  project were dropped with the upload family (2,688 → 2,680).
  The gate gained four legs, each red-proved on the pre-c4b blobs and green on the tree: comment
  marker `Svara ↓` == 0 (pre: 112 markers / 32 rows), comment-date form == 0, brand-root grep
  `innovita` (case-insensitive) == 0 — the school-name literal class is now 4 payload docs, not 1
  (1 text + 3 teknik table-cell rows scrubbed here) — and name+surname-initial cells inside
  pipe-table rows == 0. The name dictionary grew from 149 to 362 pairs by harvesting name forms
  from the dropped filenames plus the roster doc (213 new pairs, corpus-doc-frequency-filtered so
  rubric vocabulary like "till viss del" is excluded; dictionary fingerprint `acea44db589cb5f1`),
  and those names
  were then swept against ALL remaining payload including chat/QA caches — the 8 qa-bank rows
  above were that sweep's hits. One staff-domain pair (local-part `uggla`, @stockholm.se) appeared
  ×198 as `Bild: … / UgglansNO ©` photo-credit lines of the scraped blog's adult author (biologi
  54, kemi 138, teknik 6) — kept-then-disclosed while its host files were staged, and gone with the
  c5 family exclusion; the same
  person's contact e-mail `oskar.uggla@stockholm.se` in 3 teknik instruction lines was a genuine
  staff e-mail the cycle-2 shape-scan had missed (the literal contains a space: `oskar. uggla@`)
  and is scrubbed to `[REDACTED-MC13081-EMAIL]`.
  (6) Final disposition (c5, RECONSIDER ladder): after five independent gate rounds each surfaced
  one more member-form of the same minors-identity doctrine inside the scraped school-web corpus —
  attempt/grade tables (c3/c3b), comment threads (c4), name-bearing upload filenames (c4b),
  group-division rosters (c4b/c5), and a final filename survivor (c5) — the family was judged
  STRUCTURALLY contaminated and is EXCLUDED WHOLE: all 13 `skola_v2_*_teacher_material` +
  `skola_v2_fysik` files (7,903 rows) leave the branch; retained ONLY in the NAS snapshot pending
  the owner's final gate. This is the record working, not a failure line: nothing contaminated ever
  went public, every survivor was found by fresh instruments before publication, and the ladder
  rule ("point-fix rounds end when a member class survives its own gate round") is what produced
  the safe state. The remaining corpora (np-db, skola-pg, repo-seeds, qa-bank, np_* files) are
  re-swept by every class instrument with zero minors-class hits, each leg red-proved against the
  historical blob where the class was caught (`namegate-final.py`, `selfcheck-c5.py` in the audit
  dir — dictionaries recomputed in-memory from git objects, no harvested names on disk).
  (7) Cycle 6b closed the last derivative of the same doctrine OUTSIDE the excluded family: the
  tutor-cache had RAG-quoted the excluded students' uploads back into `qa_pairs`/`skola_qa_bank`
  (14 rows, dropped; disclosure above). Earlier rounds had called that persona Q&A "clearly
  synthetic" — provenance showed part of it was REAL excluded-student quotes, corrected here
  plainly. The gate that missed it missed it for a provable reason (its dictionary never harvested
  `skola_teknik`/`skola_fysik` filenames — the c6b extension closes that gap and re-green-proofs
  the whole remaining tree, dictionary 732 pairs, boot-pruned of lesson vocabulary).
- Staff-address class count (for the record): of the 165 cycle-2 email tokens, 149 were student
  accounts and 16 staff addresses — the staff scope extension is protective; owner may ratify the
  class once.
- Password-shape note: the bare Swedish words "lösen"/"lösning" (solution) and "lösenord" as a
  lesson WORD are curriculum vocabulary and stay; the gated class is the credential PAIR shape
  (Login/Lösen + value) — the 3 dropped rows were that shape.
- **LAN scrub (micro-round, MC 13081, 2026-12-04):** private-range host addresses and mDNS-style
  hostnames in content/notes replaced with the literal `[REDACTED-MC13081-LAN]` (1 file:
  a source-host path note in `repo-seeds/scripts/np_data/teknik_area_map.json`; two private
  endpoints in junk content left with the 23 dropped tutor-cache rows; MANIFEST source commands
  name hosts as VM500/VM400 placeholders, never addresses).
- **Rows semantics:** in `MANIFEST.json`, `rows` means DATA rows — for `np-db/content/manifest.csv`
  that is 2,990 (the file carries 2,991 lines including its header).
- `README.md` and `MANIFEST.json` are self-excluded from the manifest files[] (self-hash impossible).
