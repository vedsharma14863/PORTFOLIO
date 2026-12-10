# Automatic irrigation system

Arduino Uno starter for two analog soil-moisture sensors, two independently controlled DC pumps, and a buzzer. Each sensor controls its corresponding pump: a dry reading starts that pump; a sufficiently wet reading stops it. The buzzer gives a short beep periodically while either sensor reads above the wet threshold.

## Configure before upload

Open `irrigation_controller.ino` in Arduino IDE and select Arduino Uno. The analog sensor inputs are assumed to be A0 and A1. Set `kPumpPins`, `kPumpOffLevels`, `kBuzzerPin`, `kDryThreshold`, and `kWetThreshold` after confirming the actual wiring and sensor readings. The sketch intentionally does not operate with the unconfigured `-1` values.

Calibrate each sensor in the actual soil and confirm that higher ADC readings mean wetter soil. If the sensor direction is opposite, invert the comparisons in the sketch. Choose a dry threshold lower than the wet threshold so hysteresis prevents rapid relay switching.

Each DC pump needs a separately powered, correctly rated relay or motor-driver channel; never connect a pump directly to an Arduino pin. Confirm each driver's inactive polarity and safe default state before powering the circuit. Add suitable fusing and water-resistant separation between electronics and water. Test with the pumps disconnected first.

