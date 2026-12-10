import autonomousBaseDriver from "../../project-source/autonomous-navigation-mobile-robot/desk_bud_navigation/base_driver.py?raw";
import autonomousCameraPerception from "../../project-source/autonomous-navigation-mobile-robot/desk_bud_navigation/camera_perception.py?raw";
import autonomousDriveMath from "../../project-source/autonomous-navigation-mobile-robot/desk_bud_navigation/drive_math.py?raw";
import autonomousLaunch from "../../project-source/autonomous-navigation-mobile-robot/launch/navigation.launch.py?raw";
import irrigationController from "../../project-source/automatic-irrigation-system/irrigation_controller.ino?raw";
import homeAutomation from "../../project-source/home-automation-system/home_automation.ino?raw";
import roboticArm from "../../project-source/joystick-controlled-robotic-arm/robotic_arm.ino?raw";
import hotelSchema from "../../project-source/hotel-management-system/schema.sql?raw";
import hotelApi from "../../project-source/hotel-management-system/hotel_api.sql?raw";
import hotelSmokeTest from "../../project-source/hotel-management-system/smoke_test.sql?raw";

export type ProjectCategory =
  | "Robotics"
  | "Embedded systems"
  | "Automation"
  | "Software";

export type SourceLanguage = "python" | "cpp" | "sql";

export interface ProjectSourceFile {
  name: string;
  language: SourceLanguage;
  languageLabel: string;
  code: string;
  githubUrl: string;
}

export interface Project {
  title: string;
  category: ProjectCategory;
  summary: string;
  image: string;
  imageAlt: string;
  githubUrl?: string;
  sourceFiles?: ProjectSourceFile[];
  liveUrl?: string;
  updatedAt?: string;
  tools: string[];
  hardware: string[];
  software: string[];
  architecture: string;
  principle: string;
  considerations: string;
  sample: string;
  sampleLanguage: string;
  gallery: { src: string; alt: string }[];
}

export const projects: Project[] = [
  {
    title: "Autonomous Navigation Mobile Robot",
    category: "Robotics",
    summary:
      "ROS 2 mobile robot using SLAM Toolbox, Nav2, an RPLIDAR, Raspberry Pi camera recognition, and an L298N-driven four-wheel base.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Research robot in a modern lab",
    githubUrl: "https://github.com/vedsharma14863/N.A.M.I_bot",
    sourceFiles: [
      {
        name: "base_driver.py",
        language: "python",
        languageLabel: "Python · ROS 2",
        code: autonomousBaseDriver,
        githubUrl: "https://github.com/vedsharma14863/N.A.M.I_bot/blob/main/desk_bud_navigation/base_driver.py",
      },
      {
        name: "drive_math.py",
        language: "python",
        languageLabel: "Python",
        code: autonomousDriveMath,
        githubUrl: "https://github.com/vedsharma14863/N.A.M.I_bot/blob/main/desk_bud_navigation/drive_math.py",
      },
      {
        name: "camera_perception.py",
        language: "python",
        languageLabel: "Python · OpenCV",
        code: autonomousCameraPerception,
        githubUrl: "https://github.com/vedsharma14863/N.A.M.I_bot/blob/main/desk_bud_navigation/camera_perception.py",
      },
      {
        name: "navigation.launch.py",
        language: "python",
        languageLabel: "Python · ROS 2 Launch",
        code: autonomousLaunch,
        githubUrl: "https://github.com/vedsharma14863/N.A.M.I_bot/blob/main/launch/navigation.launch.py",
      },
    ],
    tools: ["ROS 2 Humble", "SLAM Toolbox", "Nav2", "Raspberry Pi 4", "RPLIDAR"],
    hardware: [
      "Raspberry Pi 4 Model B",
      "RPLIDAR",
      "Raspberry Pi Camera",
      "Four DC motors in left/right pairs",
      "L298N dual H-bridge",
    ],
    software: ["ROS 2 Humble", "SLAM Toolbox", "Nav2", "Camera-based image recognition"],
    architecture:
      "RPLIDAR scans feed SLAM Toolbox; Nav2 plans RViz goals and publishes velocity commands. A Raspberry Pi node translates them for the L298N motor channels, while camera images feed perception.",
    principle:
      "SLAM builds a map, Nav2 plans routes to RViz goals, and the differential-drive controller converts velocity commands into wheel speeds. Camera perception runs separately.",
    considerations:
      "GPIO assignments, wheel geometry, odometry, sensor frames and topics, and the camera model require configuration and hardware validation.",
    sampleLanguage: "Python · ROS 2",
    sample: `# Differential-drive mapping from ROS 2 velocity to wheel speeds.
left_mps = linear_x - angular_z * wheel_separation_m / 2.0
right_mps = linear_x + angular_z * wheel_separation_m / 2.0

# Scale both sides together to preserve the requested turn ratio.
peak = max(abs(left_mps), abs(right_mps))
if peak > max_wheel_speed_mps:
    scale = max_wheel_speed_mps / peak
    left_mps *= scale
    right_mps *= scale

left_pwm = left_mps / max_wheel_speed_mps
right_pwm = right_mps / max_wheel_speed_mps`,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80",
        alt: "Engineering workbench with technical equipment",
      },
      {
        src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        alt: "Close-up of an electronic circuit board",
      },
    ],
  },
  {
    title: "Automatic Irrigation System",
    category: "Embedded systems",
    summary:
      "Arduino Uno controller for two moisture-sensing zones, independently controlled pumps, and a wet-soil buzzer alert.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Garden irrigation scene with plants and watering equipment",
    githubUrl: "https://github.com/vedsharma14863/automatic-irrigation-system",
    sourceFiles: [
      {
        name: "irrigation_controller.ino",
        language: "cpp",
        languageLabel: "C++ · Arduino Uno",
        code: irrigationController,
        githubUrl: "https://github.com/vedsharma14863/automatic-irrigation-system/blob/main/irrigation_controller.ino",
      },
    ],
    tools: ["Arduino Uno", "C++", "Soil-moisture sensors", "DC pumps", "Buzzer"],
    hardware: [
      "Arduino Uno",
      "Two analog soil-moisture sensors",
      "Two DC pumps with external driver channels",
      "Buzzer",
    ],
    software: ["Arduino C++", "Two-zone moisture thresholds", "Pump and buzzer control"],
    architecture:
      "The Arduino reads two analog soil sensors and controls the corresponding pumps through external driver channels. A buzzer alerts when either zone reaches the wet threshold.",
    principle:
      "Separate dry and wet thresholds control each pump; the buzzer sounds while either zone remains wet.",
    considerations:
      "Confirm driver wiring, output pins, relay polarity, and sensor calibration. Do not power pumps directly from the Arduino.",
    sampleLanguage: "C++ · Arduino Uno",
    sample: `// Independent two-zone control with a wet threshold for buzzer alert.
for (uint8_t zone = 0; zone < 2; ++zone) {
  const int moisture = readMoisture(zone);
  if (!pumpOn[zone] && moisture <= dryThreshold) {
    setPump(zone, true);
  } else if (pumpOn[zone] && moisture >= wetThreshold) {
    setPump(zone, false);
  }
  anyWet = anyWet || moisture >= wetThreshold;
}
if (anyWet) {
  tone(buzzerPin, 2000, 120);
}`,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        alt: "Microelectronics circuit board",
      },
      {
        src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80",
        alt: "Electronics prototyping workspace",
      },
    ],
  },
  {
    title: "Home Automation System",
    category: "Automation",
    summary:
      "Arduino Uno automation for an IR-triggered door, moisture-responsive window, and sound-controlled lighting.",
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Connected-home interior",
    githubUrl: "https://github.com/vedsharma14863/home-automation-system",
    sourceFiles: [
      {
        name: "home_automation.ino",
        language: "cpp",
        languageLabel: "C++ · Arduino Uno",
        code: homeAutomation,
        githubUrl: "https://github.com/vedsharma14863/home-automation-system/blob/main/home_automation.ino",
      },
    ],
    tools: ["Arduino Uno", "C++", "IR sensor", "Moisture sensor", "Sound sensor", "Servos"],
    hardware: [
      "Arduino Uno",
      "IR sensor",
      "Moisture sensor",
      "Sound sensor",
      "Door and window servos",
      "Light relay/driver",
    ],
    software: ["Arduino C++", "IR-triggered door control", "Moisture-triggered window control", "Sound-triggered light toggle"],
    architecture:
      "The Arduino reads IR, moisture, and sound sensors. Servos operate the door and window; a relay or driver switches the lights.",
    principle:
      "IR detection triggers the door, moisture readings control the window, and sound events toggle the lights.",
    considerations:
      "Verify pin assignments, sensor thresholds and polarity, light-driver isolation, servo range, and external power before operation.",
    sampleLanguage: "C++ · Arduino",
    sample: `// Sound events are edge-triggered and require quiet before re-arming.
const int sound = analogRead(soundPin);
if (sound <= soundRearmThreshold) {
  soundArmed = true;
} else if (soundArmed && sound >= soundTriggerThreshold) {
  setLights(!lightsAreOn);
  soundArmed = false;
}`,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80",
        alt: "Smart home lighting and connected controls",
      },
      {
        src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80",
        alt: "Electronics engineering setup",
      },
    ],
  },
  {
    title: "Joystick-Controlled Robotic Arm",
    category: "Robotics",
    summary:
      "Two-mode joystick control for a four-servo robotic arm using a NodeMCU ESP8266 and PCA9685.",
    image:
      "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Industrial robotic arm in a workshop",
    githubUrl: "https://github.com/vedsharma14863/joystick-controlled-robotic-arm",
    sourceFiles: [
      {
        name: "robotic_arm.ino",
        language: "cpp",
        languageLabel: "C++ · NodeMCU ESP8266",
        code: roboticArm,
        githubUrl: "https://github.com/vedsharma14863/joystick-controlled-robotic-arm/blob/main/robotic_arm.ino",
      },
    ],
    tools: ["NodeMCU ESP8266 V3", "PCA9685", "I2C ADC (model to verify)", "4-DOF arm"],
    hardware: [
      "NodeMCU ESP8266 V3",
      "PCA9685 servo driver",
      "Two-axis joystick and push button",
      "Four servos: base, shoulder, elbow, gripper",
      "External ADC (model to verify)",
    ],
    software: ["Arduino C++", "Two-mode joystick control", "PCA9685 PWM", "Debounced mode switch"],
    architecture:
      "The NodeMCU reads a two-axis joystick through an external I2C ADC and uses the PCA9685 to drive four servos. A button switches between control modes.",
    principle:
      "Mode 1 controls the base and shoulder; Mode 2 controls the elbow and gripper. Axis input sets movement speed within calibrated servo limits.",
    considerations:
      "Confirm the ADC model and address, button pin, and each servo's range, pulse width, speed, and home position. The firmware currently uses an ADS1115 template.",
    sampleLanguage: "C++ · NodeMCU ESP8266",
    sample: `void updateActiveServos(const JoystickInput& input, float elapsedSeconds) {
  uint8_t xServo;
  uint8_t yServo;
  if (activeMode == ControlMode::ArmPositioning) {
    xServo = kBaseChannel;
    yServo = kShoulderChannel;
  } else {
    xServo = kElbowChannel;
    yServo = kGripperChannel;
  }

  moveServoFromAxis(xServo, input.x, joystickCenterX, elapsedSeconds);
  moveServoFromAxis(yServo, input.y, joystickCenterY, elapsedSeconds);
}`,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&w=900&q=80",
        alt: "Robotic arm for laboratory automation",
      },
      {
        src: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80",
        alt: "Robotics engineering environment",
      },
    ],
  },
  {
    title: "Hotel Management System",
    category: "Software",
    summary:
      "Oracle PL/SQL system for hotel rooms, guests, employees, reservations, and cancellations.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Software team workspace",
    githubUrl: "https://github.com/vedsharma14863/hotel-management-system",
    sourceFiles: [
      {
        name: "schema.sql",
        language: "sql",
        languageLabel: "SQL · Oracle",
        code: hotelSchema,
        githubUrl: "https://github.com/vedsharma14863/hotel-management-system/blob/main/schema.sql",
      },
      {
        name: "hotel_api.sql",
        language: "sql",
        languageLabel: "SQL · PL/SQL",
        code: hotelApi,
        githubUrl: "https://github.com/vedsharma14863/hotel-management-system/blob/main/hotel_api.sql",
      },
      {
        name: "smoke_test.sql",
        language: "sql",
        languageLabel: "SQL · Oracle",
        code: hotelSmokeTest,
        githubUrl: "https://github.com/vedsharma14863/hotel-management-system/blob/main/smoke_test.sql",
      },
    ],
    tools: ["PL/SQL", "Database design", "Reservations", "Records management"],
    hardware: ["Development computer"],
    software: ["PL/SQL", "Relational database concepts"],
    architecture:
      "Relational tables connect guests, employees, rooms, reservations, and cancellations.",
    principle:
      "PL/SQL procedures create and cancel reservations while validating dates and room availability.",
    considerations:
      "Review constraints, transaction handling, and access controls before production use.",
    sampleLanguage: "SQL · PL/SQL",
    sample: `-- Example only; see the repository for complete source.
CREATE TABLE passenger (
  passenger_id NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  full_name    VARCHAR2(120) NOT NULL
);

CREATE TABLE employee (
  employee_id NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  full_name   VARCHAR2(120) NOT NULL
);

CREATE TABLE staff (
  staff_id    NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  employee_id NUMBER NOT NULL REFERENCES employee(employee_id),
  department  VARCHAR2(80) NOT NULL
);

CREATE TABLE reservation (
  reservation_id NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  passenger_id   NUMBER NOT NULL REFERENCES passenger(passenger_id),
  check_in       DATE NOT NULL,
  check_out      DATE NOT NULL,
  status         VARCHAR2(20) DEFAULT 'CONFIRMED' NOT NULL,
  CONSTRAINT reservation_dates CHECK (check_out > check_in)
);

CREATE TABLE reservation_cancellation (
  cancellation_id NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  reservation_id  NUMBER NOT NULL UNIQUE
    REFERENCES reservation(reservation_id),
  cancelled_at    TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL
);

CREATE OR REPLACE PROCEDURE cancel_reservation(
  p_reservation_id IN NUMBER
) AS
BEGIN
  UPDATE reservation
  SET status = 'CANCELLED'
  WHERE reservation_id = p_reservation_id
    AND status = 'CONFIRMED';

  IF SQL%ROWCOUNT = 0 THEN
    RAISE_APPLICATION_ERROR(-20001, 'Active reservation not found');
  END IF;

  INSERT INTO reservation_cancellation (reservation_id)
  VALUES (p_reservation_id);
END;
/
`,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80",
        alt: "Software development team collaborating at a desk",
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
        alt: "Analytics dashboard on a laptop screen",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming",
    icon: "code",
    skills: ["C++", "Python", "Java"],
  },
  {
    title: "Robotics & Automation",
    icon: "robot",
    skills: [
      "ROS / ROS 2",
      "PLC",
      "HMI",
      "SCADA",
      "Sensors & actuators",
      "Embedded systems",
      "Control systems",
    ],
  },
  {
    title: "Engineering Software",
    icon: "draft",
    skills: [
      "MATLAB",
      "AutoCAD",
      "SolidWorks",
      "CATIA V5",
      "Raspberry Pi",
      "Logix Pro",
    ],
  },
  {
    title: "Data & Productivity",
    icon: "database",
    skills: ["MySQL", "MS Excel", "Google Sheets"],
  },
] as const;

export const experience = [
  {
    organization: "New Gen Technologies",
    role: "Robotics Instructor & 3D-Printed Part Designer",
    duration: "1 July 2025 – Present",
    details: [
      "Teach practical robotics concepts through hands-on activities.",
      "Design 3D-printed components for robotics applications.",
      "Contribute to project development and prototyping.",
    ],
  },
  {
    organization: "CEPTA Infotech",
    role: "Student Intern",
    duration: "May 2022 – June 2022",
    details: [
      "Gained introductory exposure to PLC, HMI, and SCADA systems.",
      "Studied industrial automation, motor and servo control, PLC programming, and HMI design.",
    ],
  },
];

export const education = [
  {
    qualification: "Bachelor of Technology",
    focus: "Robotics and Automation",
    institution: "Lovely Professional University",
    duration: "2020–2024",
    result: "CGPA 6.7",
  },
  {
    qualification: "Senior Secondary",
    focus: "HPBOSE",
    institution: "Himachal Pradesh Board of School Education",
    duration: "2018–2019",
    result: "74%",
  },
  {
    qualification: "Secondary",
    focus: "HPBOSE",
    institution: "Himachal Pradesh Board of School Education",
    duration: "2016–2017",
    result: "89%",
  },
];

export const certifications = [
  { title: "Python Programming", date: "December 2022" },
  { title: "Electronics and PCB Design", date: "December 2022" },
  { title: "How to Make Drones", date: "October 2022" },
  { title: "CAD Modelling using CATIA V5", date: "March 2023" },
];

export const prototypingImages = [
  {
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
    alt: "Mechanical engineering prototype",
    label: "Mechanical Design",
  },
  {
    src: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=85",
    alt: "Engineering workshop with precision equipment",
    label: "Engineering Workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
    alt: "Engineering workbench and design tools",
    label: "Prototype Development",
  },
];
