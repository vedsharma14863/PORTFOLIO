#include <Arduino.h>
#include <Servo.h>

namespace {
// Set all pin numbers, sensor thresholds, and actuator positions before use.
constexpr int kIrPin = -1;
constexpr int kDoorServoPin = -1;
constexpr int kMoisturePin = -1;
constexpr int kWindowServoPin = -1;
constexpr int kSoundPin = -1;
constexpr int kLightRelayPin = -1;

constexpr int kIrActiveLevel = -1;
constexpr int kMoistureWetThreshold = -1;
constexpr int kMoistureWetDirection = 0;  // 1: higher is wet; -1: lower is wet.
constexpr int kSoundTriggerThreshold = -1;
constexpr int kSoundRearmThreshold = -1;
constexpr int kLightOnLevel = -1;

constexpr int kDoorClosedAngle = -1;
constexpr int kDoorOpenAngle = -1;
constexpr int kWindowOpenAngle = -1;
constexpr int kWindowClosedAngle = -1;
constexpr unsigned long kDoorCloseDelayMs = 1500;
constexpr unsigned long kSensorSampleIntervalMs = 100;
constexpr unsigned long kSoundSampleIntervalMs = 10;

Servo doorServo;
Servo windowServo;
bool configurationReady = false;
bool doorIsOpen = false;
bool windowIsClosed = false;
bool lightsAreOn = false;
bool soundArmed = true;
unsigned long lastIrDetectionAt = 0;
unsigned long lastMoistureSampleAt = 0;
unsigned long lastSoundSampleAt = 0;

bool validOutputPin(int pin) {
  return pin >= 2 && pin <= 13;
}

bool validAnalogPin(int pin) {
  return pin >= A0 && pin <= A5;
}

bool validateConfiguration() {
  const int outputs[] = {
      kDoorServoPin, kWindowServoPin, kLightRelayPin,
  };
  for (int pin : outputs) {
    if (!validOutputPin(pin)) return false;
  }
  if (!validOutputPin(kIrPin) ||
      !validAnalogPin(kMoisturePin) ||
      !validAnalogPin(kSoundPin)) {
    return false;
  }
  if (kIrActiveLevel != LOW && kIrActiveLevel != HIGH) return false;
  if (kLightOnLevel != LOW && kLightOnLevel != HIGH) return false;
  if (kMoistureWetThreshold < 0 || kMoistureWetThreshold > 1023) return false;
  if (kMoistureWetDirection != 1 && kMoistureWetDirection != -1) return false;
  if (kSoundTriggerThreshold < 0 || kSoundTriggerThreshold > 1023 ||
      kSoundRearmThreshold < 0 || kSoundRearmThreshold > 1023 ||
      kSoundRearmThreshold >= kSoundTriggerThreshold) {
    return false;
  }
  if (kDoorClosedAngle < 0 || kDoorClosedAngle > 180 ||
      kDoorOpenAngle < 0 || kDoorOpenAngle > 180 ||
      kWindowOpenAngle < 0 || kWindowOpenAngle > 180 ||
      kWindowClosedAngle < 0 || kWindowClosedAngle > 180) {
    return false;
  }
  if (kDoorClosedAngle == kDoorOpenAngle ||
      kWindowOpenAngle == kWindowClosedAngle) {
    return false;
  }
  if (kDoorServoPin == kWindowServoPin ||
      kDoorServoPin == kLightRelayPin ||
      kWindowServoPin == kLightRelayPin ||
      kIrPin == kDoorServoPin ||
      kIrPin == kWindowServoPin ||
      kIrPin == kLightRelayPin ||
      kMoisturePin == kSoundPin) {
    return false;
  }
  return true;
}

bool soilIsWet(int reading) {
  return kMoistureWetDirection == 1
      ? reading >= kMoistureWetThreshold
      : reading <= kMoistureWetThreshold;
}

void setDoor(bool open) {
  if (doorIsOpen == open) return;
  doorIsOpen = open;
  doorServo.write(open ? kDoorOpenAngle : kDoorClosedAngle);
}

void setWindow(bool closed) {
  if (windowIsClosed == closed) return;
  windowIsClosed = closed;
  windowServo.write(closed ? kWindowClosedAngle : kWindowOpenAngle);
}

void setLights(bool on) {
  lightsAreOn = on;
  const int offLevel = kLightOnLevel == HIGH ? LOW : HIGH;
  digitalWrite(kLightRelayPin, on ? kLightOnLevel : offLevel);
}
}  // namespace

void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);

  if (!validateConfiguration()) {
    digitalWrite(LED_BUILTIN, HIGH);
    Serial.println(
        "Not configured: set pins, sensor thresholds, relay polarity, and servo angles.");
    return;
  }

  pinMode(kIrPin, INPUT);
  const int lightOffLevel = kLightOnLevel == HIGH ? LOW : HIGH;
  digitalWrite(kLightRelayPin, lightOffLevel);
  pinMode(kLightRelayPin, OUTPUT);
  digitalWrite(kLightRelayPin, lightOffLevel);
  setLights(false);

  doorServo.write(kDoorClosedAngle);
  doorServo.attach(kDoorServoPin);
  windowServo.write(kWindowOpenAngle);
  windowServo.attach(kWindowServoPin);

  configurationReady = true;
  digitalWrite(LED_BUILTIN, LOW);
  Serial.println("Home automation controller ready.");
}

void loop() {
  if (!configurationReady) return;

  const unsigned long now = millis();
  if (digitalRead(kIrPin) == kIrActiveLevel) {
    lastIrDetectionAt = now;
    setDoor(true);
  } else if (doorIsOpen && now - lastIrDetectionAt >= kDoorCloseDelayMs) {
    setDoor(false);
  }

  if (now - lastMoistureSampleAt >= kSensorSampleIntervalMs) {
    lastMoistureSampleAt = now;
    const int moisture = analogRead(kMoisturePin);
    setWindow(soilIsWet(moisture));
    Serial.print("moisture_raw=");
    Serial.print(moisture);
    Serial.print(" window=");
    Serial.println(windowIsClosed ? "closed" : "open");
  }

  if (now - lastSoundSampleAt >= kSoundSampleIntervalMs) {
    lastSoundSampleAt = now;
    const int sound = analogRead(kSoundPin);
    if (sound <= kSoundRearmThreshold) {
      soundArmed = true;
    } else if (soundArmed && sound >= kSoundTriggerThreshold) {
      setLights(!lightsAreOn);
      soundArmed = false;
    }
  }
}
