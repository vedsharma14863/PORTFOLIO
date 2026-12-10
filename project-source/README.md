# Generated project starters

These are local starter implementations for the five curated portfolio studies and the five repositories currently returned by the public GitHub account API. Hardware starters require the documented wiring and calibration before they will operate. They are new examples, not recovered original project source.

## Curated portfolio projects

| Project | Folder | Main files |
|---|---|---|
| Autonomous navigation mobile robot | `autonomous-navigation-mobile-robot/` | ROS 2 Humble, SLAM Toolbox, Nav2, configurable L298N base and camera nodes |
| Automatic irrigation system | `automatic-irrigation-system/` | Arduino Uno, two moisture sensors, two pumps, and buzzer |
| Home automation system | `home-automation-system/` | Arduino Uno, IR door sensor, moisture-controlled window, sound-triggered lights |
| Joystick-controlled robotic arm | `joystick-controlled-robotic-arm/` | NodeMCU ESP8266, PCA9685, ADS1115-template joystick input, two modes |
| Hotel management system | `hotel-management-system/` | Oracle schema and transactional PL/SQL package |

## Current GitHub repositories

| Repository | Folder |
|---|---|
| `N.A.M.I_bot` | `nami-bot/` |
| `JAVA-CODE` | `java-code/` |
| `JAVA-CODES` | `java-codes/` |
| `23jan-assignment` | `23jan-assignment/` |
| `hitbullseye-assignment` | `hitbullseye-assignment/` |

The public API listed five non-fork, non-archived repositories when these starters were generated. Repository names and current contents can change. Two repositories could not be opened during generation; their starter folders are explicitly marked as title-based assumptions. The accessible assignment repositories informed their respective C++ starter topics.

## Before connecting hardware or deploying

- The portfolio descriptions do not include exact board revisions, wiring, electrical ratings, robot geometry, maps, sensor calibration, or model weights. Read each folder's `README.md` and verify its assumptions before use.
- Motor, pump, relay, servo, and robot power stages must be independently rated and wired safely. Do not power motors, pumps, or servos directly from microcontroller I/O pins.
- The ROS 2 navigation package includes Nav2 and SLAM Toolbox launches but requires a configured robot description, odometry source, transforms, GPIO map, and sensor drivers.
- The camera node requires a compatible ONNX model and label file to perform model inference.
- The hotel database starter targets Oracle Database 19c or newer. It is an educational example, not a production hotel system.
- The NAMI bot is an offline command-line intent demo; it does not claim to reproduce an unavailable original robot assistant.

