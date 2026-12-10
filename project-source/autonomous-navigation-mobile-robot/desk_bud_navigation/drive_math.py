import math


def normalized_wheel_speeds(
    linear_velocity: float,
    angular_velocity: float,
    wheel_separation: float,
    max_wheel_speed: float,
) -> tuple[float, float]:
    values = (linear_velocity, angular_velocity, wheel_separation, max_wheel_speed)
    if not all(math.isfinite(value) for value in values):
        raise ValueError("Drive values must be finite numbers")
    if wheel_separation <= 0 or max_wheel_speed <= 0:
        raise ValueError("Wheel separation and maximum wheel speed must be positive")

    left = linear_velocity - angular_velocity * wheel_separation / 2.0
    right = linear_velocity + angular_velocity * wheel_separation / 2.0
    peak = max(abs(left), abs(right))
    if peak > max_wheel_speed:
        scale = max_wheel_speed / peak
        left *= scale
        right *= scale
    return left / max_wheel_speed, right / max_wheel_speed
