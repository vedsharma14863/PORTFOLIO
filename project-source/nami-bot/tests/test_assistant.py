import unittest

from src.assistant import respond


class RespondTests(unittest.TestCase):
    def test_normalizes_case_and_whitespace(self):
        self.assertEqual(respond("  HELLO ").name, "greeting")

    def test_empty_and_unknown_commands_are_distinct(self):
        self.assertEqual(respond("  ").name, "empty")
        self.assertEqual(respond("launch rocket").name, "unknown")


if __name__ == "__main__":
    unittest.main()
