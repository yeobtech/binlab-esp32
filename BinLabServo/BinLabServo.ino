// BinLab | Arduino-ESP32 3.x | USB 115200 baud
// SG90 signal -> GPIO 18. Use a separate regulated servo supply.
// Connect ESP32 GND to supply GND. Test without a lid first.
#include <Arduino.h>
const int SERVO_PIN = 18;
// 5V HC-SR04: ECHO -> 10k -> GPIO19 -> 15k -> common GND.
const int TRIG_PIN = 23;
const int ECHO_PIN = 19;
enum Rule { HAND, BOTH, EITHER, AVERAGE, SONAR };
int rule = BOTH;
int sonar = 0;
uint32_t lastPing = 0;
bool pinged = false;

int readSonar() {
  // Only trigger when a fresh control frame arrives and the previous echo has cleared.
  if (pinged && millis() - lastPing < 70) return sonar;
  lastPing = millis();
  pinged = true;
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  unsigned long width = pulseIn(ECHO_PIN, HIGH, 25000UL);
  int distance = (width + 29) / 58;
  return (distance >= 2 && distance <= 400) ? distance : 0;
}
bool shouldOpen(int cm, int echoCm, int limit, int method) {
  bool handNear = cm > 0 && cm <= limit;
  bool echoNear = echoCm > 0 && echoCm <= limit;
  switch (method) {
    case HAND: return handNear;
    case BOTH: return handNear && echoNear;
    case EITHER: return handNear || echoNear;
    case AVERAGE: return cm > 0 && echoCm > 0 && (cm + echoCm) / 2.0 <= limit;
    case SONAR: return echoNear;
    default: return false;
  }
}
const int CLOSED_US = 1000;
const int OPEN_90_US = 2000;
int rangeCm = 25;
int angleDeg = 75;
int delayMs = 2000;

bool readyForFrames = false;
bool opened = false, waiting = false, active = false;
uint32_t leftAt = 0, lastFrame = 0, lastStep = 0;
int current = 0;
char line[64];
int used = 0;
bool overflowed = false;

void stopMotor() {
  if (active) ledcDetach(SERVO_PIN);
  readyForFrames = false;
  active = opened = waiting = false;
  current = 0;
}
void setAngle(int deg) {
  long pulse = map(deg, 0, 90, CLOSED_US, OPEN_90_US);
  ledcWrite(SERVO_PIN, (pulse * 65535L + 10000L) / 20000L);
}
void handleLine() {
  if (!strcmp(line, "HELLO")) {
    stopMotor();
    readyForFrames = true;
    Serial.println("BINLAB 2");
    return;
  }
  if (!strcmp(line, "STOP")) {
    stopMotor();
    Serial.println("STOPPED");
    return;
  }
  if (!readyForFrames) return;
  // F <hand cm, 0 = absent> <range cm> <open degrees> <hold ms> <method>
  int cm, r, a, d, method;
  char extra;
  if (sscanf(line, "F %d %d %d %d %d %c", &cm, &r, &a, &d, &method, &extra) != 5 ||
      method < HAND || method > SONAR ||
      cm < 0 || cm > 300 || r < 10 || r > 60 || a < 10 || a > 90 ||
      d < 0 || d > 5000) return;
  rangeCm = r;
  angleDeg = a;
  delayMs = d;
  rule = method;
  sonar = readSonar();
  if (!active) {
    if (!ledcAttach(SERVO_PIN, 50, 16)) {
      Serial.println("ERROR PWM");
      return;
    }
    active = true;
    setAngle(0);
  }
  lastFrame = millis();
  if (shouldOpen(cm, sonar, rangeCm, rule)) {
    opened = true;
    waiting = false;
  } else if (opened) {
    if (!waiting) {
      waiting = true;
      leftAt = lastFrame;
    }
    if (lastFrame - leftAt >= (uint32_t)delayMs) {
      opened = waiting = false;
    }
  }
  Serial.printf("STATE %d %d %d %d %d %d %d %d %d\n",
                opened, current, waiting, sonar, cm, rule, rangeCm, angleDeg, delayMs);
}

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  digitalWrite(TRIG_PIN, LOW);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(115200);
}
void loop() {
  if (active && millis() - lastFrame > 1200) stopMotor();
  while (Serial.available()) {
    char ch = Serial.read();
    if (ch == '\n') {
      line[used] = 0;
      if (!overflowed) handleLine();
      used = 0;
      overflowed = false;
    } else if (ch != '\r') {
      if (used < 63) line[used++] = ch;
      else overflowed = true;
    }
  }
  uint32_t now = millis();
  if (active && now - lastStep >= 15) {
    lastStep = now;
    int target = opened ? angleDeg : 0;
    current += constrain(target - current, -2, 2);
    setAngle(current);
  }
}
