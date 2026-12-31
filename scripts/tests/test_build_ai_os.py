import importlib.util
from pathlib import Path
import shutil
import tempfile
import unittest
from unittest.mock import patch

from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("build_ai_os", ROOT / "scripts/build-ai-os.py")
generator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(generator)


class GeneratorTest(unittest.TestCase):
    def test_chapter_numbers_titles_and_build_sections(self):
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            (base / "chapters").mkdir()
            (base / "templates").mkdir()
            shutil.copy(generator.chapters[0], base / "chapters")
            for name, title in [
                ("03-gap.md", "Chapter 3: After the gap"),
                ("04-plain.md", "A title without a separator"),
                ("05-colon.md", "Foundations: The essentials"),
            ]:
                (base / "chapters" / name).write_text(
                    f"# {title}\n\n## Build | First\n\n- One\n\n"
                    "## Understand | Second\n\n- Two\n\n"
                    "## Design | Third\n\n- Three\n",
                    encoding="utf-8",
                )
            chapters = sorted((base / "chapters").glob("*.md"))
            with patch.object(generator, "BASE", base), patch.object(generator, "chapters", chapters):
                generator.main()

            html = (base / "index.html").read_text(encoding="utf-8")
            self.assertIn('href="#chapter-03"><span>CHAPTER 03</span><strong>After the gap</strong>', html)
            self.assertIn('id="chapter-03"', html)
            self.assertIn('href="downloads/chapter-03.pdf"', html)
            self.assertFalse((base / "downloads/chapter-02.pdf").exists())
            self.assertIn("03 / BUILD", PdfReader(base / "downloads/chapter-03.pdf").pages[0].extract_text())
            self.assertIn("<strong>A title without a separator</strong>", html)
            self.assertIn("<strong>Foundations: The essentials</strong>", html)
            chapter = html.split('<article id="chapter-03"', 1)[1].split("</article>", 1)[0]
            self.assertIn('<section class="window window--build"><div class="bar"><span>Build</span>', chapter)
            self.assertIn('<section class="window"><div class="bar"><span>Design</span>', chapter)
            self.assertEqual(chapter.count("window--build"), 1)


if __name__ == "__main__":
    unittest.main()
