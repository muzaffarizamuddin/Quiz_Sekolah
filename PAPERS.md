# Adding another paper

1. Run `python render_paper.py "path/to/source.pdf" new-folder` with Pillow and pypdfium2 installed. Keep the PDF for the original-paper link.
2. Copy BM_Tahun3_2023.html and bm3-2023.js under new names. Change the HTML title, heading, PDF link, scoring instructions and configuration script. Keep paper.js and paper.css shared.
3. Set folder and reference dimensions in the configuration. Coordinates are [left, top, width, height] on the printed grid. The default layout assumes one cover and one page per section. For other layouts set page on each section. Sections may use match, choice, short, written or essay. Choice and match keys are zero-based indices. For written responses, use one sample per marked question. Set groups to lists of zero-based field indices when a question has multiple fields.
4. Add the card to index.html with data-paper equal to the HTML filename without its extension. Use the same ID in the Supabase quiz_student allowed task list before enabling cloud scores.
5. Check alignment, answers, manual marks, reload and the final total at tablet width. Only use papers you have permission to publish.

