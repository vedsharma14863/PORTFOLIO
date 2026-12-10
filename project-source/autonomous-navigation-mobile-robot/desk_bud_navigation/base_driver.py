import math
import time

import rclpy
from geometry_msgs.msg import Twist
from rclpy.node import Node

from desk_bud_navigation.drive_math import normalized_wheel_speeds


class L298NDifferentialDrive(Node):
    def __init__(self) -> None:
        super().__init__("l298n_differential_drive")
        for name in (
            "left_enable_pin",
            "left_forward_pin",
            "left_reverse_pin",
            "right_enable_pin",
            "right_forward_pin",
            "right_reverse_pin",
        ):
            self.declare_parameter(name, -1)
        self.declare_parameter("wheel_separation_m", -1.0)
        self.declare_parameter("max_wheel_speed_mps", -1.0)
        self.declare_parameter("cmd_vel_timeout_s", 0.5)

        pins = {
            name: int(self.get_parameter(name).value)
            for name in (
                "left_enable_pin",
                "left_forward_pin",
                "left_reverse_pin",
                "right_enable_pin",
                "right_forward_pin",
                "right_reverse_pin",
            )
        }
        if any(pin < 0 or pin > 27 for pin in pins.values()):
            raise ValueError("Set all L298N pins to valid Raspberry Pi BCM GPIO numbers (0-27)")
        if len(set(pins.values())) != len(pins):
            raise ValueError("Each L298N input must use a distinct BCM GPIO pin")

        self.wheel_separation = float(self.get_parameter("wheel_separation_m").value)
        self.max_wheel_speed = float(self.get_parameter("max_wheel_speed_mps").value)
        self.command_timeout = float(self.get_parameter("cmd_vel_timeout_s").value)
        if not all(math.isfinite(value) for value in (
            self.wheel_separation,
            self.max_wheel_speed,
            self.command_timeout,
        )):
            raise ValueError("Drive calibration and timeout values must be finite")
        if self.wheel_separation <= 0 or self.max_wheel_speed <= 0:
            raise ValueError(
                "Set measured wheel_separation_m and calibrated max_wheel_speed_mps"
            )
        if self.command_timeout <= 0:
            raise ValueError("cmd_vel_timeout_s must be positive")

        from gpiozero import Motor

        self.left_motor = Motor(
            forward=pins["left_forward_pin"],
            backward=pins["left_reverse_pin"],
            enable=pins["left_enable_pin"],
        )
        self.right_motor = Motor(
            forward=pins["right_forward_pin"],
            backward=pins["right_reverse_pin"],
            enable=pins["right_enable_pin"],
        )
        self.last_command_at = time.monotonic()
        self.subscription = self.create_subscription(
            Twist, "/cmd_vel", self.on_velocity, 10
        )
        self.watchdog = self.create_timer(0.1, self.stop_if_command_stale)
        self.stop_motors()

    @staticmethod
    def set_motor(motor, speed: float) -> None:
        if speed > 0:
            motor.forward(speed)
        elif speed < 0:
            motor.backward(-speed)
        else:
            motor.stop()

    def on_velocity(self, message: Twist) -> None:
        left, right = normalized_wheel_speeds(
            message.linear.x,
            message.angular.z,
            self.wheel_separation,
            self.max_wheel_speed,
        )
        self.set_motor(self.left_motor, left)
        self.set_motor(self.right_motor, right)
        self.last_command_at = time.monotonic()

    def stop_motors(self) -> None:
        self.left_motor.stop()
        self.right_motor.stop()

    def stop_if_command_stale(self) -> None:
        if time.monotonic() - self.last_command_at > self.command_timeout:
            self.stop_motors()

    def destroy_node(self) -> None:
        self.stop_motors()
        self.left_motor.close()
        self.right_motor.close()
        super().destroy_node()


def main(args=None) -> None:
    rclpy.init(args=args)
    node = None
    try:
        node = L298NDifferentialDrive()
        rclpy.spin(node)
    finally:
        if node is not None:
            node.destroy_node()
        if rclpy.ok():
            rclpy.shutdown()


if __name__ == "__main__":
    main()
