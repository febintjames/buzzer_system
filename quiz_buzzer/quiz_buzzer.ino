/*
 * ============================================
 *   QUIZ BUZZER LOCKOUT SYSTEM - ESP32
 * ============================================
 * 
 * Description: 5-contestant quiz buzzer system with lockout
 * When one contestant presses their buzzer:
 *   - Their LED lights up
 *   - Buzzer sounds
 *   - All other buttons are locked out
 *   - Host presses reset for next question
 * 
 * Author: Quiz Buzzer Project
 * Date: 2026-02-02
 * 
 * Pin Configuration:
 *   Buttons: GPIO 13, 12, 14, 27, 26 (contestants 1-5)
 *   Reset:   GPIO 25
 *   LEDs:    GPIO 33, 32, 18, 19, 21 (contestants 1-5)
 *   Buzzer:  GPIO 22
 */

// ==================== PIN DEFINITIONS ====================

// Button pins for 5 contestants (active LOW with pull-down resistors)
const int BUTTON_PINS[] = {13, 12, 14, 27, 26};

// LED pins for 5 contestants
const int LED_PINS[] = {33, 32, 18, 19, 21};

// Reset button pin (for host)
const int RESET_PIN = 25;

// Buzzer pin
const int BUZZER_PIN = 22;

// Number of contestants
const int NUM_CONTESTANTS = 5;

// ==================== TIMING SETTINGS ====================

const int BUZZER_DURATION = 500;     // How long buzzer sounds (ms)
const int DEBOUNCE_DELAY = 50;       // Button debounce time (ms)
const int BLINK_INTERVAL = 200;      // LED blink speed when won (ms)

// ==================== STATE VARIABLES ====================

bool isLocked = false;               // System locked after someone buzzes
int winner = -1;                     // Which contestant won (-1 = none)
unsigned long lastDebounceTime = 0;  // For debouncing
bool buzzerActive = false;           // Is buzzer currently sounding
unsigned long buzzerStartTime = 0;   // When buzzer started
bool ledBlinkState = false;          // For blinking winner's LED
unsigned long lastBlinkTime = 0;     // Last blink toggle time

// ==================== SETUP FUNCTION ====================

void setup() {
  // Initialize Serial for debugging
  Serial.begin(115200);
  Serial.println("\n========================================");
  Serial.println("   QUIZ BUZZER SYSTEM - INITIALIZED");
  Serial.println("========================================\n");
  
  // Configure button pins as INPUT
  for (int i = 0; i < NUM_CONTESTANTS; i++) {
    pinMode(BUTTON_PINS[i], INPUT);
    Serial.printf("Button %d configured on GPIO %d\n", i + 1, BUTTON_PINS[i]);
  }
  
  // Configure reset button
  pinMode(RESET_PIN, INPUT);
  Serial.printf("Reset button configured on GPIO %d\n", RESET_PIN);
  
  // Configure LED pins as OUTPUT
  for (int i = 0; i < NUM_CONTESTANTS; i++) {
    pinMode(LED_PINS[i], OUTPUT);
    digitalWrite(LED_PINS[i], LOW);  // All LEDs off initially
    Serial.printf("LED %d configured on GPIO %d\n", i + 1, LED_PINS[i]);
  }
  
  // Configure buzzer pin
  pinMode(BUZZER_PIN, OUTPUT);
  digitalWrite(BUZZER_PIN, LOW);     // Buzzer off initially
  Serial.printf("Buzzer configured on GPIO %d\n", BUZZER_PIN);
  
  // Startup animation - light up each LED sequentially
  startupAnimation();
  
  Serial.println("\n>> System ready! Waiting for buzzes...\n");
}

// ==================== MAIN LOOP ====================

void loop() {
  // Handle buzzer timing (turn off after duration)
  handleBuzzer();
  
  // Handle winner LED blinking
  handleWinnerBlink();
  
  // Check reset button
  if (digitalRead(RESET_PIN) == HIGH) {
    if (millis() - lastDebounceTime > DEBOUNCE_DELAY) {
      resetSystem();
      lastDebounceTime = millis();
    }
  }
  
  // If system is locked, don't check buzzer buttons
  if (isLocked) {
    return;
  }
  
  // Check each contestant's button
  for (int i = 0; i < NUM_CONTESTANTS; i++) {
    if (digitalRead(BUTTON_PINS[i]) == HIGH) {
      if (millis() - lastDebounceTime > DEBOUNCE_DELAY) {
        contestantBuzzed(i);
        lastDebounceTime = millis();
      }
    }
  }
}

// ==================== CONTESTANT BUZZED ====================

void contestantBuzzed(int contestant) {
  // Lock the system
  isLocked = true;
  winner = contestant;
  
  // Turn on winner's LED
  digitalWrite(LED_PINS[contestant], HIGH);
  
  // Start buzzer
  startBuzzer();
  
  // Print to serial
  Serial.println("========================================");
  Serial.printf("   🏆 CONTESTANT %d BUZZED FIRST! 🏆\n", contestant + 1);
  Serial.println("========================================");
  Serial.println(">> Press RESET button for next question\n");
}

// ==================== BUZZER CONTROL ====================

void startBuzzer() {
  digitalWrite(BUZZER_PIN, HIGH);
  buzzerActive = true;
  buzzerStartTime = millis();
}

void handleBuzzer() {
  if (buzzerActive && (millis() - buzzerStartTime >= BUZZER_DURATION)) {
    digitalWrite(BUZZER_PIN, LOW);
    buzzerActive = false;
  }
}

// ==================== WINNER LED BLINK ====================

void handleWinnerBlink() {
  if (isLocked && winner >= 0 && !buzzerActive) {
    // Blink the winner's LED after buzzer stops
    if (millis() - lastBlinkTime >= BLINK_INTERVAL) {
      ledBlinkState = !ledBlinkState;
      digitalWrite(LED_PINS[winner], ledBlinkState ? HIGH : LOW);
      lastBlinkTime = millis();
    }
  }
}

// ==================== RESET SYSTEM ====================

void resetSystem() {
  Serial.println(">> SYSTEM RESET - Ready for next question!\n");
  
  // Turn off all LEDs
  for (int i = 0; i < NUM_CONTESTANTS; i++) {
    digitalWrite(LED_PINS[i], LOW);
  }
  
  // Turn off buzzer
  digitalWrite(BUZZER_PIN, LOW);
  
  // Reset state
  isLocked = false;
  winner = -1;
  buzzerActive = false;
  ledBlinkState = false;
  
  // Brief flash to indicate reset
  for (int i = 0; i < NUM_CONTESTANTS; i++) {
    digitalWrite(LED_PINS[i], HIGH);
  }
  delay(100);
  for (int i = 0; i < NUM_CONTESTANTS; i++) {
    digitalWrite(LED_PINS[i], LOW);
  }
}

// ==================== STARTUP ANIMATION ====================

void startupAnimation() {
  Serial.println("\n>> Running startup animation...");
  
  // Sequential light up
  for (int i = 0; i < NUM_CONTESTANTS; i++) {
    digitalWrite(LED_PINS[i], HIGH);
    delay(150);
  }
  
  // All on briefly
  delay(300);
  
  // Sequential light down
  for (int i = NUM_CONTESTANTS - 1; i >= 0; i--) {
    digitalWrite(LED_PINS[i], LOW);
    delay(150);
  }
  
  // Quick beep
  digitalWrite(BUZZER_PIN, HIGH);
  delay(100);
  digitalWrite(BUZZER_PIN, LOW);
  
  delay(200);
}
