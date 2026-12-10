import math
import unittest

from desk_bud_navigation.drive_math import normalized_wheel_speeds


class NormalizedWheelSpeedTests(unittest.TestCase):
    def test_straight_command_moves_both_sides_equally(self):
        self.assertEqual(normalized_wheel_speeds(0.5, 0.0, 0.4, 1.0), (0.5, 0.5))

    def test_rotation_commands_opposite_wheel_directions(self):
        left, right = normalized_wheel_speeds(0.0, 1.0, 0.4, 1.0)
        self.assertAlmostEqual(left, -0.2)
        self.assertAlmostEqual(right, 0.2)

    def test_scales_both_sides_to_preserve_turn_ratio(self):
        left, right = normalized_wheel_speeds(1.0, 1.0, 0.4, 0.5)
        self.assertAlmostEqual(left, 2.0 / 3.0)
        self.assertAlmostEqual(right, 1.0)

    def test_rejects_unconfigured_or_nonfinite_drive_parameters(self):
        with self.assertRaises(ValueError):
            normalized_wheel_speeds(0.1, 0.0, -1.0, 1.0)
        with self.assertRaises(ValueError):
            normalized_wheel_speeds(math.nan, 0.0, 0.4, 1.0)


if __name__ == "__main__":
    unittest.main()
