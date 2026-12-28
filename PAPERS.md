# Adding another paper

The existing papers preserve original wording, illustrations and page layout by rendering the PDF pages as WebP backgrounds and adding HTML controls over them. This avoids manually rewriting every question. Use papers you have permission to publish.

1. Run `python render_paper.py "path/to/source.pdf" new-folder` with Pillow and pypdfium2 installed. The source is preserved. The tool renders each page at 1500 px wide and prints the corresponding 470-unit reference grid height.
2. Copy BM_Tahun3_2023.html and bm3-2023.js under new names. Change the title, heading, original PDF link, marking instructions and config script. Keep paper.js and paper.css shared. For a paper with numbered questions, inspect BM_SJK_Tahun3_2023.html and bm3-sjk.js.
3. Use the reference page grid to place controls. Rectangles are [left, top, width, height]. Config folder names refer to the WebP directory. width and height match the reference grid (both current papers use 470 × 665). Each section sets page (or defaults to section index + 2); clip:[top,bottom] splits a source page into a visible region while preserving original page coordinates. The SJK paper uses this for questions 2 and 3 on the same page.
4. Supported types:
   - match: options, source rectangles, answer boxes, optional image targets and names. key is the zero-based option index for each answer. capital optionally capitalizes displayed choices.
   - choice: options and boxes are nested arrays per question. key is zero-based per question.
   - short: text inputs and exact normalized key (case and hyphen whitespace normalized).
   - written / essay: text areas and samples with manual mark controls. points applies per marked question. groups maps each marked question to multiple field indices.
5. Set section guide, points, answer keys or samples. Set labels, unit and manual where the paper uses numbered questions instead of A–F. The reader computes total marks and answer count from the configuration. If no official answer key is supplied, label the answers as suggested and allow parents to assess written answers.
6. Add a card to index.html with a data-paper attribute equal to the HTML filename without its extension. Register the exact same ID in BOTH Supabase quiz_student (score saving) and quiz_writing (draft saving and retrieval). See SUPABASE.md. Otherwise the paper will display but cloud storage will reject requests.
7. Check every page at tablet width, including clipped pages and overlays. Verify answer submission lock, reload, manual marks, word count for essays, final score and homepage progress. Check cloud restore across browser sessions.

## Existing paper IDs

- BM_Tahun3_2023 — original PSA paper, sections A–F, 50 marks.
- BM_SJK_Tahun3_2023 — SJK revision paper, questions 1–6, 50 marks.

Paper cloud payload stores page index, parts (answers/marks/locked), completion count, percent and final flag. Drafts are separate per student and paper. The submitted snapshot is updated at section submission and final result. Teacher feedback is separate so original answers remain available.
