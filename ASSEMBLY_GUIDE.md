# 🎯 Quiz Buzzer System - Complete Assembly Guide

## 📋 Table of Contents
1. [Components Required](#-components-required)
2. [Circuit Diagram](#-circuit-diagram)
3. [Step-by-Step Wiring](#-step-by-step-wiring)
4. [Arduino IDE Setup](#-arduino-ide-setup)
5. [Upload Code](#-upload-code)
6. [Testing](#-testing)
7. [Troubleshooting](#-troubleshooting)

---

## 🛒 Components Required

| # | Component | Quantity | Notes |
|---|-----------|----------|-------|
| 1 | ESP32 Dev Board | 1 | You already have this! |
| 2 | Push Buttons (Momentary) | 6 | 5 contestants + 1 reset |
| 3 | LEDs (5mm) | 5 | Different colors recommended |
| 4 | Active Buzzer (5V) | 1 | Must be ACTIVE type |
| 5 | Resistors 220Ω | 5 | For LEDs (orange-orange-brown) |
| 6 | Resistors 10kΩ | 6 | For buttons (brown-black-orange) |
| 7 | Breadboard | 1 | 830 points recommended |
| 8 | Jumper Wires | ~30 | Male-to-Male type |
| 9 | USB Cable | 1 | For ESP32 power |

---

## 📐 Circuit Diagram

### Text-Based Schematic

```
                        ESP32 Development Board
    ┌─────────────────────────────────────────────────────────┐
    │                                                         │
    │  3.3V ●────────────────────────────────────────● GND    │
    │                                                         │
    │  Buttons (5 contestants + 1 reset)                      │
    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━                  │
    │                                                         │
    │  GPIO13 ●──┬──[BTN1]──→ 3.3V                            │
    │            └──[10kΩ]──→ GND                             │
    │                                                         │
    │  GPIO12 ●──┬──[BTN2]──→ 3.3V                            │
    │            └──[10kΩ]──→ GND                             │
    │                                                         │
    │  GPIO14 ●──┬──[BTN3]──→ 3.3V                            │
    │            └──[10kΩ]──→ GND                             │
    │                                                         │
    │  GPIO27 ●──┬──[BTN4]──→ 3.3V                            │
    │            └──[10kΩ]──→ GND                             │
    │                                                         │
    │  GPIO26 ●──┬──[BTN5]──→ 3.3V                            │
    │            └──[10kΩ]──→ GND                             │
    │                                                         │
    │  GPIO25 ●──┬──[RESET]─→ 3.3V   (Host Reset Button)      │
    │            └──[10kΩ]──→ GND                             │
    │                                                         │
    │  LEDs (5 contestants)                                   │
    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━                  │
    │                                                         │
    │  GPIO33 ●──[220Ω]──[LED1 +]──→ GND                      │
    │  GPIO32 ●──[220Ω]──[LED2 +]──→ GND                      │
    │  GPIO18 ●──[220Ω]──[LED3 +]──→ GND                      │
    │  GPIO19 ●──[220Ω]──[LED4 +]──→ GND                      │
    │  GPIO21 ●──[220Ω]──[LED5 +]──→ GND                      │
    │                                                         │
    │  Buzzer                                                 │
    │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━                  │
    │                                                         │
    │  GPIO22 ●──[BUZZER +]                                   │
    │     GND ●──[BUZZER -]                                   │
    │                                                         │
    └─────────────────────────────────────────────────────────┘
```

### Visual Connection Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              BREADBOARD LAYOUT                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   POWER RAILS (Top)                                                         │
│   + ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ + (3.3V)         │
│   - ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ - (GND)          │
│                                                                             │
│        BTN1      BTN2      BTN3      BTN4      BTN5      RESET              │
│        ┌─┐       ┌─┐       ┌─┐       ┌─┐       ┌─┐       ┌─┐                │
│   ┌────┤ ├────┬──┤ ├────┬──┤ ├────┬──┤ ├────┬──┤ ├────┬──┤ ├────┐          │
│   │    └─┘    │  └─┘    │  └─┘    │  └─┘    │  └─┘    │  └─┘    │          │
│   │    │      │  │      │  │      │  │      │  │      │  │      │          │
│   │   10k    10k │     10k │     10k │     10k │     10k │      │          │
│   │    │      │  │      │  │      │  │      │  │      │  │      │          │
│   │   GND    GND │     GND │     GND │     GND │     GND │      │          │
│   │           │         │         │         │         │         │          │
│   │         3.3V      3.3V      3.3V      3.3V      3.3V      3.3V         │
│   │           │         │         │         │         │                     │
│   │          GPIO13  GPIO12  GPIO14  GPIO27  GPIO26  GPIO25                │
│   │                                                                         │
│   │                      ┌───────────────────┐                              │
│   │                      │      ESP32        │                              │
│   │                      │                   │                              │
│   │                      └───────────────────┘                              │
│   │                                                                         │
│   │     LED1    LED2    LED3    LED4    LED5      BUZZER                   │
│   │      🔴      🔵      🟢      🟡      ⚪        🔊                       │
│   │      │       │       │       │       │         │                        │
│   │     220Ω   220Ω    220Ω    220Ω    220Ω       │                        │
│   │      │       │       │       │       │         │                        │
│   │   GPIO33 GPIO32  GPIO18  GPIO19  GPIO21   GPIO22                       │
│   │      │       │       │       │       │         │                        │
│   └──────┴───────┴───────┴───────┴───────┴─────────┴──→ GND                │
│                                                                             │
│   POWER RAILS (Bottom)                                                      │
│   + ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ + (3.3V)         │
│   - ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ - (GND)          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔌 Step-by-Step Wiring

### Step 1: Prepare the Breadboard

1. Place ESP32 in the center of the breadboard
2. Connect ESP32's **3.3V** pin to the **positive (+) power rail**
3. Connect ESP32's **GND** pin to the **negative (-) power rail**

### Step 2: Wire Contestant Button 1

```
GPIO13 (ESP32) ──────┬────────── Button 1 ────────── 3.3V (+ rail)
                     │
                     └── 10kΩ Resistor ──────────── GND (- rail)
```

**Instructions:**
1. Place button on breadboard (spans the center gap)
2. Connect one leg of button to **3.3V rail**
3. Connect other leg of button to a breadboard row
4. From that row, connect to **GPIO13** on ESP32
5. From same row, connect **10kΩ resistor** to **GND rail**

### Step 3: Wire Remaining Contestant Buttons (2-5)

Repeat Step 2 for each button:

| Button | ESP32 GPIO |
|--------|------------|
| Button 2 | GPIO12 |
| Button 3 | GPIO14 |
| Button 4 | GPIO27 |
| Button 5 | GPIO26 |

### Step 4: Wire Reset Button

Same as contestant buttons, but connect to **GPIO25**

### Step 5: Wire LED 1

```
GPIO33 (ESP32) ──── 220Ω Resistor ──── LED (+) Long leg
                                       LED (-) Short leg ──── GND (- rail)
```

**Instructions:**
1. Place LED on breadboard
2. Connect **220Ω resistor** from **GPIO33** to LED's **long leg (+/anode)**
3. Connect LED's **short leg (-/cathode)** to **GND rail**

> **💡 TIP:** The longer leg of LED is positive (+), shorter is negative (-)

### Step 6: Wire Remaining LEDs (2-5)

Repeat Step 5 for each LED:

| LED | ESP32 GPIO | Suggested Color |
|-----|------------|-----------------|
| LED 1 | GPIO33 | 🔴 Red |
| LED 2 | GPIO32 | 🔵 Blue |
| LED 3 | GPIO18 | 🟢 Green |
| LED 4 | GPIO19 | 🟡 Yellow |
| LED 5 | GPIO21 | ⚪ White |

### Step 7: Wire the Buzzer

```
GPIO22 (ESP32) ──────────────── Buzzer (+) marked with "+"
GND (- rail)   ──────────────── Buzzer (-)
```

**Instructions:**
1. Connect buzzer's **+ leg** to **GPIO22**
2. Connect buzzer's **- leg** to **GND rail**

> **⚠️ IMPORTANT:** Make sure you use an **ACTIVE** buzzer, not passive!

---

## 💻 Arduino IDE Setup

### Step 1: Install Arduino IDE
Download from: https://www.arduino.cc/en/software

### Step 2: Add ESP32 Board Support

1. Open Arduino IDE
2. Go to **File → Preferences**
3. In "Additional Boards Manager URLs", add:
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Click **OK**

### Step 3: Install ESP32 Board

1. Go to **Tools → Board → Boards Manager**
2. Search for "**ESP32**"
3. Install "**ESP32 by Espressif Systems**"
4. Wait for installation to complete

### Step 4: Select Your Board

1. Go to **Tools → Board → ESP32 Arduino**
2. Select "**ESP32 Dev Module**" (or your specific board)
3. Go to **Tools → Port** and select your ESP32's COM port

---

## 📤 Upload Code

### Step 1: Open the Code
1. Open Arduino IDE
2. Go to **File → Open**
3. Navigate to: `buzzer/quiz_buzzer/quiz_buzzer.ino`
4. Click **Open**

### Step 2: Verify the Code
1. Click the **✓ (Verify)** button
2. Wait for "Done compiling" message
3. Fix any errors if they appear

### Step 3: Upload to ESP32
1. Connect ESP32 to computer via USB
2. Click the **→ (Upload)** button
3. When you see "Connecting...", **press and hold the BOOT button** on ESP32
4. Release BOOT button when upload starts
5. Wait for "Done uploading" message

### Step 4: Open Serial Monitor
1. Go to **Tools → Serial Monitor**
2. Set baud rate to **115200**
3. You should see startup messages

---

## 🧪 Testing

### Test 1: Startup Animation
- When ESP32 powers on, all LEDs should light up sequentially
- You should hear a short beep

### Test 2: Button Response
1. Press Button 1
2. LED 1 should light up
3. Buzzer should sound for 0.5 seconds
4. LED 1 should start blinking

### Test 3: Lockout Check
1. While LED 1 is blinking (system locked)
2. Press any other button (2-5)
3. **Nothing should happen** - system is locked!

### Test 4: Reset Function
1. Press the RESET button
2. All LEDs should flash briefly
3. System should be ready for next question

### Test 5: Full Cycle
1. Ask a question
2. Have someone press a button
3. Verify lockout works
4. Press reset
5. Repeat!

---

## 🔧 Troubleshooting

### Problem: LED doesn't light up

| Check | Solution |
|-------|----------|
| LED orientation | Flip the LED (long leg to resistor) |
| Resistor connection | Ensure 220Ω is connected properly |
| GPIO pin | Verify correct pin is used |
| LED dead | Try a different LED |

### Problem: Button not responding

| Check | Solution |
|-------|----------|
| Wiring | Verify button connection to GPIO and 3.3V |
| Pull-down resistor | Ensure 10kΩ is connected to GND |
| Button orientation | Push buttons span the breadboard gap |
| Debounce | Wait 0.5 second between presses |

### Problem: Buzzer not sounding

| Check | Solution |
|-------|----------|
| Buzzer type | Must be ACTIVE, not passive |
| Polarity | + to GPIO22, - to GND |
| Connection | Check wires are secure |

### Problem: Code won't upload

| Check | Solution |
|-------|----------|
| USB cable | Try a different USB cable (some are charge-only) |
| Port | Verify correct COM port is selected |
| Boot button | Hold BOOT button during "Connecting..." |
| Driver | Install CP210x or CH340 USB driver |

### Problem: Multiple contestants trigger at same time

This is actually working correctly! The system processes buttons in order (1→5), so the lowest numbered button pressed simultaneously will win.

---

## 🎉 You're Done!

Your quiz buzzer system is now ready to use. Here's a quick summary of how it works:

1. **Power on** → All LEDs animate, buzzer beeps
2. **Ask question** → System waits for buzz
3. **Contestant presses button** → Their LED lights, buzzer sounds, system locks
4. **Host identifies winner** → See which LED is blinking
5. **Press RESET** → System ready for next question
6. **Repeat!**

---

## 📞 Quick Reference - Pin Map

| Function | ESP32 Pin |
|----------|-----------|
| Button 1 | GPIO13 |
| Button 2 | GPIO12 |
| Button 3 | GPIO14 |
| Button 4 | GPIO27 |
| Button 5 | GPIO26 |
| Reset Button | GPIO25 |
| LED 1 (Red) | GPIO33 |
| LED 2 (Blue) | GPIO32 |
| LED 3 (Green) | GPIO18 |
| LED 4 (Yellow) | GPIO19 |
| LED 5 (White) | GPIO21 |
| Buzzer | GPIO22 |

**Good luck with your quiz! 🏆**
