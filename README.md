# 🎯 Quiz Buzzer Lockout System

A 5-contestant quiz buzzer system with lockout functionality. **Two options available:**

1. **📱 Web App** (Recommended) - Use smartphones as wireless buzzers
2. **🔧 Hardware** - Build with ESP32 and physical components

---

## 📱 Option 1: Web App (No Hardware Needed!)

Use 5 smartphones as buzzers with a host display on your main screen.

### Quick Start

1. **Start the server:**
   ```bash
   cd webapp
   node server.js
   ```

2. **On your main display (computer/laptop):**
   - Open: `http://<your-ip>:3000/display`

3. **On each contestant's phone:**
   - Contestant 1: `http://<your-ip>:3000/buzzer/1`
   - Contestant 2: `http://<your-ip>:3000/buzzer/2`
   - Contestant 3: `http://<your-ip>:3000/buzzer/3`
   - Contestant 4: `http://<your-ip>:3000/buzzer/4`
   - Contestant 5: `http://<your-ip>:3000/buzzer/5`

> **Note:** All devices must be on the same WiFi network!

### Features
- ✅ Real-time synchronization via WebSockets
- ✅ First-press lockout (instant!)
- ✅ Phone vibration on buzz
- ✅ Sound effects on display
- ✅ Shows contestant names
- ✅ History of winners
- ✅ Works on any modern browser

---

## 🔧 Option 2: ESP32 Hardware

Build a physical buzzer system with LEDs and buttons.

### Quick Start
1. Buy components (see `ASSEMBLY_GUIDE.md`)
2. Wire according to `circuit_diagram.png`
3. Upload `quiz_buzzer/quiz_buzzer.ino` to ESP32

### Features
- ✅ Physical buttons for each contestant
- ✅ LED indicators
- ✅ Buzzer sound
- ✅ Host reset button

---

## 📁 Project Structure

```
buzzer/
├── README.md                 # This file
├── ASSEMBLY_GUIDE.md         # Hardware wiring guide
├── circuit_diagram.png       # Circuit schematic
│
├── webapp/                   # 📱 WEB APP (Smartphone Buzzers)
│   ├── server.js             # Node.js server with Socket.IO
│   ├── package.json
│   └── public/
│       ├── index.html        # Home page with links
│       ├── display.html      # Host display page
│       └── buzzer.html       # Contestant buzzer page
│
├── quiz_buzzer/              # 🔧 HARDWARE (ESP32)
│   └── quiz_buzzer.ino       # Arduino code
│
└── simulator/                # 🖥️ Local Simulator
    ├── index.html
    ├── style.css
    └── script.js
```

---

## 📋 Quick Comparison

| Feature | Web App | Hardware |
|---------|---------|----------|
| **Setup Time** | 5 minutes | 1-2 hours |
| **Cost** | Free (use phones) | ₹300-400 |
| **Reliability** | Depends on WiFi | Very reliable |
| **Range** | WiFi range | Wire length |
| **Portability** | Need laptop/server | Standalone |
| **Best For** | Quick setup | Permanent installation |

---

## 📞 How It Works

1. **Power On** → System ready
2. **Ask Question** → Wait for buzzes
3. **First Buzz** → Winner shown, others locked
4. **Press RESET** → Ready for next question
5. **Repeat!**

---

*Created for Quiz Competition - 2026*
