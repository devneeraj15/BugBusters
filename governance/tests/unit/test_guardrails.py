"""Rule H2: nothing we produce may claim legal compliance. H6: no penalty figures.
The single allowed phrase is the GUIDANCE_NOTICE itself (it says we do NOT make anyone compliant)."""
import re
import unittest
import _helpers as h
from gov import notices
from gov.contracts import GUIDANCE_NOTICE, NOT_COVERED

BANNED = re.compile(r"legally compliant|fully compliant|guarantee|100% compliant|\b250\s*cr", re.I)


def clean(text: str) -> str:
    return text.replace(GUIDANCE_NOTICE, "")


class GuardrailTests(unittest.TestCase):
    def test_templates_have_no_banned_claims(self):
        for p in (h.GOV / "templates").glob("*.txt"):
            self.assertIsNone(BANNED.search(clean(p.read_text(encoding="utf-8"))), p.name)

    def test_rendered_outputs_have_no_banned_claims_and_carry_guidance(self):
        inc = {"id": "inc_1", "detected_at": "2026-11-20T18:00:00", "fields": ["name", "phone"], "people_count": 3,
               "rules_fired": [{"rule": "R-EXPORT"}], "endpoint": "/api/admin/export", "actor": "staff_9",
               "board_report_due": "2026-11-23T18:00:00"}
        person = {"user_id": "u", "fields": ["name", "phone"], "first_name": "A"}
        outs = [notices.render_alert(person, inc, lang, "c") for lang in ("en", "hi", "kn")]
        outs += [notices.render_retention_notice(person, "a", "b", 48, lang, "c") for lang in ("en", "hi", "kn")]
        outs.append(notices.render_regulator_draft(inc, "c")["markdown"])
        for o in outs:
            self.assertIn(GUIDANCE_NOTICE, o)
            self.assertIsNone(BANNED.search(clean(o)))

    def test_not_covered_list_is_present(self):
        self.assertGreaterEqual(len(NOT_COVERED), 4)

    def test_docs_and_readme_have_no_penalty_figures(self):
        for p in [h.REPO / "README.md", *(h.REPO / "docs").glob("*.md")]:
            self.assertIsNone(re.search(r"\b250\s*cr", p.read_text(encoding="utf-8"), re.I), p.name)


if __name__ == "__main__":
    unittest.main()
