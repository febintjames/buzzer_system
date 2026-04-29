# Quiz Buzzer Server Guide

This guide explains how to start the Quiz Buzzer web server and connect your devices.

## 1. Prerequisites

- **Node.js**: Ensure Node.js is installed on your computer.
- **Network**: All devices (Host computer, Phones/Buzzers) must be connected to the **same Wi-Fi network**.

## 2. One-Time Setup

If you haven't done this yet, you need to install the dependencies.

1. Open a terminal.
2. Navigate to the webapp directory:
   ```bash
   cd ~/buzzer/webapp
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## 3. Starting the Server

1. Open a terminal.
2. Navigate to the webapp directory:
   ```bash
   cd ~/buzzer/webapp
   ```
3. Run the server:
   ```bash
   node server.js
   ```

You should see output similar to this:

```
========================================
   🎯 QUIZ BUZZER SERVER STARTED
========================================

📺 Host Display: http://192.168.1.10:3000/display
...
```

**Keep this terminal open.** If you close it, the server stops.

## 4. Connecting Devices

### Step A: The Host Display (Projector/TV)
On the computer running the server:
- Open your browser (Chrome recommended).
- Go to: [http://localhost:3000/display](http://localhost:3000/display)
- **Press F11** to go full screen.

### Step B: Contestant Buzzers (Phones)
1. In the terminal output, look for the **QR Codes** link (e.g., `http://192.168.1.10:3000/qr-codes/`).
2. Open that link on your computer while the server is running.
3. Have each contestant scan their specific QR code with their phone camera.
   - This will automatically connect them to the correct buzzer number.
   - Ensure their phones are on the same Wi-Fi.

## 5. Troubleshooting (Site Can't Be Reached)

If phones cannot connect:

1. **Check Wi-Fi**: Are phones on the same Wi-Fi name (SSID) as the computer? (Guest networks often block device-to-device communication).
2. **Firewall**: Your computer's firewall might be blocking port 3000.
   - **Linux (Ubuntu)**: Run `sudo ufw allow 3000` to allow traffic.
   - **Windows**: Allow "Node.js" through the Windows Firewall.
3. **Wrong IP**: Sometimes the server detects the wrong IP (common with VPNs or Virtual Machines).
   - Find your computer's actual local IP (run `ip addr` or check network settings).
   - Replace the IP in the link manually: `http://<YOUR_REAL_IP>:3000/buzzer/1`

## 6. Stopping the Server
To stop the server, go to the terminal window and press `Ctrl + C`.
