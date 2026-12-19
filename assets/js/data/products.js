// Product catalog. Edit this file to add, change or remove modules.
// cat: SSR, PWR (power), MCU (shields), BMS. tag: "Launch" or "Soon".
var products = [];
// While the list is empty the Products page shows blank "Coming soon" cards.
// Format of one entry (copy into the list above when a module launches):
/*
  {id:"SR-1CH-01", cat:"SSR", name:"1-Channel SSR Module", tag:"Launch",
   short:"One-line description",
   specs:{"Channels":"1", "Load":"...", "Control":"3.3 / 5 V"},
   pins:["VCC","GND","IN1"]},
*/

// Guides live on each product page (no separate Docs page)
var guides = {
  "SH-E32-01":[["PINOUT","Full pin reference"],["PROJECT","Weather station in 20 minutes"],["PROJECT","Solar-powered ESP32 node"]],
  "PW-BK-01":[["PINOUT","Terminals, EN pin and trimpot direction"],["GUIDE","Picking the right buck converter"]],
  "PW-BS-01":[["GUIDE","Setting CV/CC for LED and battery charging"]],
  "BM-4S-01":[["GUIDE","BMS basics: 1S to 8S"]]
};
