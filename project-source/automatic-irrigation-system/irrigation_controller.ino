#include <Arduino.h>

namespace {
constexpr uint8_t kChannelCount = 2;
constexpr uint8_t kMoisturePins[kChannelCount] = {A0, A1};

// Configure these after confirming the driver board and wiring.
constexpr int kPumpPins[kChannelCount] = {-1, -1};
constexpr int kPumpOffLevels[kChannelCount] = {-1, -1};
constexpr int kBuzzerPin = -1;
constexpr int kDryThreshold = -1;
constexpr int kWetThreshold = -1;

constexpr uint8_t kSamplesPerReading = 8;
constexpr unsigned long kSampleIntervalMs = 1000;
constexpr unsigned long kBuzzerIntervalMs = 1000;
constexpr unsigned int kBuzzerFrequencyHz = 2000;
constexpr unsigned long kBuzzerToneMs = 120;

bool configurationReady = false;
bool pumpOn[kChannelCount] = {false, false};
unsigned long lastSampleAt = 0;
unsigned long lastBuzzerAt = 0;

bool isOutputPin(int pin) {
  return pin >= 2 && pin <= 13;
}

bool validateConfiguration() {
  if (!isOutputPin(kBuzzerPin)) return false;
  if (kDryThreshold < 0 || kWetThreshold > 1023 ||
      kDryThreshold >= kWetThreshold) {
    return false;
  }
  if (kPumpPins[0] == kPumpPins[1] ||
      kPumpPins[0] == kBuzzerPin ||
      kPumpPins[1] == kBuzzerPin) {
    return false;
  }
  for (uint8_t channel = 0; channel < kChannelCount; ++channel) {
    if (!isOutputPin(kPumpPins[channel])) return false;
    if (kPumpOffLevels[channel] != LOW && kPumpOffLevels[channel] != HIGH) {
      return false;
    }
  }
  return true;
}

int readMoisture(uint8_t channel) {
  long total = 0;
  for (uint8_t sample = 0; sample < kSamplesPerReading; ++sample) {
    total += analogRead(kMoisturePins[channel]);
    delay(5);
  }
  return static_cast<int>(total / kSamplesPerReading);
}

void setPump(uint8_t channel, bool enabled) {
  pumpOn[channel] = enabled;
  const int outputLevel = enabled
      ? (kPumpOffLevels[channel] == HIGH ? LOW : HIGH)
      : kPumpOffLevels[channel];
  digitalWrite(kPumpPins[channel], outputLevel);
}
}  // namespace

void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);

  if (!validateConfiguration()) {
    digitalWrite(LED_BUILTIN, HIGH);
    Serial.println(
        "Not configured: set pump pins/off levels and calibrate dry/wet thresholds.");
    return;
  }

  for (uint8_t channel = 0; channel < kChannelCount; ++channel) {
    digitalWrite(kPumpPins[channel], kPumpOffLevels[channel]);
    pinMode(kPumpPins[channel], OUTPUT);
    setPump(channel, false);
  }
  pinMode(kBuzzerPin, OUTPUT);
  digitalWrite(kBuzzerPin, LOW);
  digitalWrite(LED_BUILTIN, LOW);
  configurationReady = true;
  Serial.println("Dual-zone irrigation controller ready.");
}

void loop() {
  if (!configurationReady) return;

  const unsigned long now = millis();
  if (now - lastSampleAt < kSampleIntervalMs) return;
  lastSampleAt = now;

  bool anyWet = false;
  for (uint8_t channel = 0; channel < kChannelCount; ++channel) {
    const int moisture = readMoisture(channel);
    if (!pumpOn[channel] && moisture <= kDryThreshold) {
      setPump(channel, true);
    } else if (pumpOn[channel] && moisture >= kWetThreshold) {
      setPump(channel, false);
    }

    anyWet = anyWet || moisture >= kWetThreshold;
    Serial.print("zone=");
    Serial.print(channel + 1);
    Serial.print(" moisture_raw=");
    Serial.print(moisture);
    Serial.print(" pump=");
    Serial.println(pumpOn[channel] ? "on" : "off");
  }

  if (anyWet && now - lastBuzzerAt >= kBuzzerIntervalMs) {
    tone(kBuzzerPin, kBuzzerFrequencyHz, kBuzzerToneMs);
    lastBuzzerAt = now;
  } else if (!anyWet) {
    noTone(kBuzzerPin);
  }
}
