import unittest

from update_mentor_roster import (
    ROOT, START, END, read_slots, registered_mentors, render_roster, replace_roster,
)


def comment(login, body, kind="User"):
    return {"user": {"login": login, "type": kind}, "body": body}


class MentorRosterTests(unittest.TestCase):
    def setUp(self):
        self.slots = read_slots((ROOT / "cohorts/2026-winter/README.md").read_text())

    def test_schedule(self):
        self.assertEqual(len(self.slots), 23)
        self.assertNotIn("2026-12-29", self.slots)
        self.assertEqual(min(self.slots), "2026-12-31")
        self.assertEqual(max(self.slots), "2027-02-20")
        self.assertEqual(self.slots["2027-02-06"], "개최 확인 중")

    def test_registration_multiple_mentors_edits_deletions(self):
        comments = [
            comment("fixture-one", "당번 신청: 2026-12-31, 2027-01-07"),
            comment("fixture-two", "2026-12-31"),
            comment("fixture-one", "당번 신청: 2026-12-31"),
        ]
        self.assertEqual(registered_mentors(comments, self.slots)["2026-12-31"],
                         {"fixture-one", "fixture-two"})
        comments[0]["body"] = "2027-01-09"
        del comments[2]
        result = registered_mentors(comments, self.slots)
        self.assertEqual(result["2026-12-31"], {"fixture-two"})
        self.assertNotIn("2027-01-07", result)
        self.assertEqual(result["2027-01-09"], {"fixture-one"})

    def test_invalid_dates_and_untrusted_content(self):
        comments = [
            comment("fixture-one", "2026-12-29, 2027-01-02"),
            comment("fixture-two", "2027-01-02 <bad markup>"),
            comment("bad|name", "2027-01-02"),
            comment("fixture-bot", "2027-01-02", "Bot"),
        ]
        result = registered_mentors(comments, self.slots)
        self.assertEqual(dict(result), {"2027-01-02": {"fixture-one"}})
        table = render_roster(self.slots, result)
        self.assertNotIn("bad markup", table)
        self.assertIn("https://github.com/fixture-one", table)
        self.assertIn("미등록", table)
        self.assertEqual(table.count("| 202"), 23)

    def test_only_roster_section_replaced(self):
        body = f"header\n{START}\nprevious\n{END}\nfooter"
        table = render_roster(self.slots, {})
        self.assertEqual(replace_roster(body, table), f"header\n{table}\nfooter")
        with self.assertRaises(ValueError):
            replace_roster("missing markers", table)


if __name__ == "__main__":
    unittest.main()
