# Maintaining the AI OS field guide

The Markdown chapter files in `chapters/` are the source of truth for the web edition and the PDF. Templates in `templates/` are linked from the landing page. The working manual interview and session closeout prompt downloads are generated from their named sections in Chapter 1.

## Add or revise a chapter
1. Edit the chapter Markdown or add the next numbered file, e.g. `02-personal-context.md`.
2. Use a top-level chapter title followed by sections in the format `## Understand | Headline` (or Design, Build, etc.). Use paragraphs, simple lists and third-level headings. Keep each section concise; split longer material into additional sections.
3. Update `CHANGELOG.md` and the displayed version in the generator when issuing the next edition.
4. From the repository root, install the optional local PDF dependencies (`python3 -m pip install reportlab pypdf`) and run `python3 scripts/build-ai-os.py`.
5. Render/inspect every PDF page, verify download links and review the website on desktop and mobile. Commit the source and generated HTML/PDFs together. The first chapter has custom diagrams/layouts; subsequent chapters use the reusable paragraph/list layout by default.
6. Open a pull request. The existing Docusaurus deployment copies the static assets without additional Python dependencies.

The cumulative PDF stays at `downloads/ai-os-field-guide.pdf`. Individual chapter PDFs stay at `downloads/chapter-NN.pdf`. Do not expose internal work examples, personal data, or unapproved employer materials in the public guide.
