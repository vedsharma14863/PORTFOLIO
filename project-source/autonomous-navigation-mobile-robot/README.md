# Autonomous navigation mobile robot

ROS 2 Humble starter based on the project details provided: Raspberry Pi 4 Model B, RPLIDAR, Raspberry Pi Camera, four DC motors arranged as left/right pairs, and one L298N dual H-bridge. The ROS 2 mapping package is SLAM Toolbox; destination goals are sent using RViz/Nav2.

## What is included

- `base_driver.py`: maps Nav2 `Twist` commands to the left and right L298N channels using `gpiozero`; stops both motor channels if commands go stale.
- `drive_math.py`: pure differential-drive speed calculation with unit tests.
- `navigation.launch.py`: starts the motor node, camera inference, asynchronous SLAM Toolbox, Nav2, and the Nav2 RViz view.
- `camera_perception.py`: optional ONNX image classification node. No model or class labels were supplied, so inference stays disabled until configured.
- `slam_toolbox.yaml` and `nav2_params.yaml`: ROS 2 Humble parameter templates.

## Hardware configuration required before running

Several necessary details were not available, so the starter intentionally fails closed instead of guessing:

1. In `config/hardware.yaml`, replace every `-1` pin with the actual Raspberry Pi **BCM GPIO** wiring for L298N ENA/IN1/IN2 and ENB/IN3/IN4.
2. Measure the distance between the left and right wheel contact lines and calibrate maximum wheel speed; set `wheel_separation_m` and `max_wheel_speed_mps`.
3. In `config/nav2_params.yaml`, replace both `robot_radius: -1.0` values with a measured radius, or configure a measured polygon footprint.
4. Provide a real `/odom` source and TF transforms `odom -> base_link` and `base_link -> laser`. The motor driver does not invent odometry. No wheel encoder or odometry source was specified.
5. Start the driver for the exact RPLIDAR model and verify its scan topic is `/scan`; configure the laser frame and transform in the robot's URDF/TF.
6. Start a Raspberry Pi camera ROS 2 driver publishing `/camera/image_raw`. Set a compatible ONNX `model_path` and matching `labels_path` in `config/camera.yaml` to enable classification.

The four motors are described as paired by side on one L298N. Confirm the combined motor current is within the board's thermal and electrical ratings; do not connect motors until the driver, supply, and wiring have been checked. The base node only controls motor speed and direction; it does not provide encoder feedback.

## Build and launch

Install ROS 2 Humble, Nav2, SLAM Toolbox, RViz2, `rplidar_ros`, `cv_bridge`, OpenCV, `gpiozero`, and `colcon`. Put this package in a Humble workspace `src` directory, then:

```bash
colcon build --packages-select desk_bud_navigation
source install/setup.bash
ros2 launch desk_bud_navigation navigation.launch.py
```

The RPLIDAR, camera driver, robot description, transforms, and odometry publisher must be started/configured for the actual hardware. Once Nav2 is active, use the Nav2 Goal tool in RViz to send a destination. Test with the wheels raised and an accessible motor power disconnect before any floor test; verify stopping, direction, footprint, localization, and emergency-stop behavior before autonomous use.

