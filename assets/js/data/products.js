// Product catalog. Edit this file to add, change or remove modules.
// cat: PWR (power), MCU (shields), BMS. tag: "Launch" or "Soon".
var products = [
  {id:"PW-BK-01",cat:"PWR",name:"Mini Buck 5A",tag:"Launch",
   short:"6–32 V in, 0.8–28 V out adjustable step-down",
   specs:{"Input voltage":"6 – 32 V DC","Output voltage":"0.8 – 28 V (trimpot)","Max current":"5 A (3 A without heatsink)","Efficiency":"up to 95 %","Switching freq.":"500 kHz","Protections":"OCP, OTP, short-circuit","Size":"32 × 22 mm"},
   pins:["VIN+","VIN−","VOUT+","VOUT−","EN"]},
  {id:"PW-BS-01",cat:"PWR",name:"Boost 10A",tag:"Launch",
   short:"3–20 V in, 5–35 V out step-up with CV/CC",
   specs:{"Input voltage":"3 – 20 V DC","Output voltage":"5 – 35 V","Max current":"10 A input","Efficiency":"up to 93 %","Mode":"CV + CC","Size":"60 × 38 mm"},
   pins:["IN+","IN−","OUT+","OUT−"]},
  {id:"SH-E32-01",cat:"MCU",name:"ESP32 Maker Shield",tag:"Launch",
   short:"Plug-and-play: screw terminals, I²C/SPI ports, relay & buck on board",
   specs:{"Fits":"ESP32 DevKit V1 (30/38 pin)","Power in":"7 – 24 V DC jack or terminal","On-board":"5 V/3 A buck, 2× relay, buzzer","Ports":"4× I²C (JST-SH), SPI, UART, 8× GPIO terminals","Logic":"3.3 V","Size":"90 × 60 mm"},
   pins:["VIN","5V","3V3","GND","SDA","SCL","IO2","IO4","IO5","IO18","IO19","IO23","RLY1","RLY2"]},
  {id:"PW-BB-01",cat:"PWR",name:"Buck-Boost 3A",tag:"Soon",
   short:"Auto buck-boost, ideal for 1S–2S battery projects",
   specs:{"Input voltage":"2.8 – 18 V","Output voltage":"1.25 – 22 V","Max current":"3 A","Size":"48 × 26 mm"},pins:["IN+","IN−","OUT+","OUT−"]},
  {id:"BM-4S-01",cat:"BMS",name:"4S 30A BMS",tag:"Soon",
   short:"Protection + balancing for 4S Li-ion packs",
   specs:{"Cells":"4S Li-ion (3.7 V)","Continuous":"30 A","Balance current":"60 mA","Overcharge":"4.25 V ± 25 mV","Overdischarge":"2.7 V","Size":"60 × 45 mm"},pins:["B−","B1","B2","B3","B+","P−","P+"]},
  {id:"SH-PICO-01",cat:"MCU",name:"Pico Plug Board",tag:"Soon",
   short:"Grove-style breakout for Raspberry Pi Pico / Pico W",
   specs:{"Fits":"Pi Pico, Pico W, Pico 2","Ports":"6× I²C, 2× UART, 4× ADC","Power":"USB or 5 V terminal","Size":"70 × 50 mm"},pins:["VSYS","3V3","GND","GP0","GP1","GP4","GP5","ADC0"]}
];

// Guides live on each product page (no separate Docs page)
var guides = {
  "SH-E32-01":[["PINOUT","Full pin reference"],["PROJECT","Weather station in 20 minutes"],["PROJECT","Solar-powered ESP32 node"]],
  "PW-BK-01":[["PINOUT","Terminals, EN pin and trimpot direction"],["GUIDE","Picking the right buck converter"]],
  "PW-BS-01":[["GUIDE","Setting CV/CC for LED and battery charging"]],
  "BM-4S-01":[["GUIDE","BMS basics: 1S to 8S"]]
};
