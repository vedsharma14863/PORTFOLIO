# Home automation system

Arduino Uno starter reflecting the described functions:

- IR sensor opens the door; the servo closes it after the sensor clears.
- A moisture sensor closes the window when wet and reopens it when dry.
- A sound sensor toggles the lights on a sound/clap event.

## Configure before upload

Open `home_automation.ino` in Arduino IDE and select Arduino Uno. Set every `k...Pin`, sensor threshold/polarity, relay output level, and the four servo endpoint angles to match the actual wiring and mechanics. The sketch remains inactive with its unconfigured `-1` values.

The code assumes analog-output moisture and sound sensor modules. Confirm the sensor signal direction and calibrate `kMoistureWetThreshold`, `kSoundTriggerThreshold`, and `kSoundRearmThreshold` using the installed sensors. If the sound module's analog output decreases when sound is detected, invert the sound comparisons.

Use an external supply sized for both servos and connect grounds as required by the servo/driver instructions. Do not power servos or lights directly from an Arduino pin. Use a properly rated relay/driver for the light circuit; isolate mains voltage and have the wiring checked by a qualified person. Test actuators without loads before connecting doors or windows.

