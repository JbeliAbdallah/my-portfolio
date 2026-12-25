// Written by record.mjs from model/robots.js
export const MATERIALS = {"white":["#eeede6",0.34],"grey":["#9aa2ac",0.36],"dark":["#565d66",0.4],"black":["#17181b",0.3],"hole":["#08090a",0.85],"red":["#c81a0a",0.3],"blue":["#1450c8",0.3],"yellow":["#f0b800",0.34],"tan":["#d2b578",0.42],"cyan":["#1fa6cc",0.28],"tyre":["#1b1b1c",0.88],"tread":["#6d6a65",0.95],"cable":["#101113",0.42],"body":["#0f5fd0",0.5,{"print":1}],"printOrange":["#f2600c",0.5,{"print":1}],"printWhite":["#ebe8df",0.52,{"print":1}],"lid":["#e6e1d6",0.55],"core":["#161413",0.85],"steel":["#c9ccd1",0.24,{"metal":1}],"brass":["#c79c3c",0.28,{"metal":1}],"gearbox":["#f2c400",0.38],"green":["#18a344",0.45],"pcbRed":["#a01016",0.35],"pcbBlack":["#12181a",0.35],"terminal":["#1258b8",0.36],"cell":["#1f8f6c",0.28],"eye":["#8a0a00",0.2,{"glow":"#ff1800"}],"led":["#1c2420",0.3,{"glow":"#000000"}],"glass":["#0a0c0d",0.08],"lcd":["#7f9183",0.3],"ink":["#f6f6f2",0.5],"inkDark":["#50565d",0.5],"copper":["#c08a3a",0.35,{"metal":1}],"wireRed":["#c4231a",0.4],"wireBlack":["#1a1b1e",0.4],"wireOrange":["#e06c12",0.4],"wireWhite":["#dcdcd6",0.4],"wirePurple":["#5c3cae",0.4],"wireBrown":["#6b3f22",0.4]};
export const OUTLINE = [[7.7,-9],[8.036,-8.956],[8.35,-8.826],[8.619,-8.619],[8.826,-8.35],[8.956,-8.036],[9,-7.7],[9,7.7],[8.956,8.036],[8.826,8.35],[8.619,8.619],[8.35,8.826],[8.036,8.956],[7.7,9],[6.2,9],[2.6,7.2],[1.8,7.2],[1.8,5.7],[-1.8,5.7],[-1.8,7.2],[-2.6,7.2],[-6.2,9],[-7.7,9],[-8.036,8.956],[-8.35,8.826],[-8.619,8.619],[-8.826,8.35],[-8.956,8.036],[-9,7.7],[-9,-7.7],[-8.956,-8.036],[-8.826,-8.35],[-8.619,-8.619],[-8.35,-8.826],[-8.036,-8.956],[-7.7,-9]];
export const PARTS = {
 "senior": {
  "centre": [
   0,
   4.9,
   0
  ],
  "size": 12.7,
  "parts": [
   {
    "id": "body",
    "name": "3D printed body",
    "text": "Designed in 3D and printed. The V shape at the front guides the ball to the shooter.",
    "explode": [
     0,
     0,
     0
    ]
   },
   {
    "id": "lid",
    "name": "Top plate",
    "text": "A flat plate screwed onto the body. It has two openings for the wheels and holds the electronics.",
    "explode": [
     0,
     4.5,
     0
    ]
   },
   {
    "id": "wheels",
    "name": "2 wheels",
    "text": "The robot steers by turning the two wheels at different speeds or in opposite directions.",
    "explode": [
     0,
     -1,
     0
    ],
    "spread": 7
   },
   {
    "id": "motors",
    "name": "2 DC motors",
    "text": "One yellow geared motor per wheel, fixed under the plate.",
    "explode": [
     0,
     -5,
     0
    ]
   },
   {
    "id": "feet",
    "name": "Front and rear supports",
    "text": "Two smooth caps slide on the table and keep the robot level on its two wheels.",
    "explode": [
     0,
     -9,
     0
    ]
   },
   {
    "id": "servo",
    "name": "Servo motor",
    "text": "Turns the shooter. It is held upright by a printed frame.",
    "explode": [
     -6,
     7,
     3
    ]
   },
   {
    "id": "shooter",
    "name": "Shooter",
    "text": "A printed arm with a block at the end. The servo swings it 50° in 80 ms to hit the ball, then brings it back.",
    "explode": [
     0,
     2,
     8
    ]
   },
   {
    "id": "battery",
    "name": "Battery holder",
    "text": "Holds two battery cells that power the motors and the board.",
    "explode": [
     0,
     12,
     0
    ]
   },
   {
    "id": "esp",
    "name": "ESP32 board",
    "text": "Receives one letter at a time from the Elite Robotique app over Bluetooth, for example F to go forward, and controls the motors and the servo.",
    "explode": [
     6,
     9,
     4
    ]
   },
   {
    "id": "driver",
    "name": "L298N motor driver",
    "text": "Takes the small signals from the ESP32 and gives the two motors the power and direction they need.",
    "explode": [
     0,
     5,
     -11
    ]
   },
   {
    "id": "wires",
    "name": "Wiring",
    "text": "Connects the board, the motor driver, the servo and the batteries.",
    "explode": [
     0,
     0,
     0
    ],
    "flex": true
   }
  ]
 },
 "junior": {
  "centre": [
   0,
   7.8,
   4.8
  ],
  "size": 12.4,
  "parts": [
   {
    "id": "brick",
    "name": "EV3 brick",
    "text": "The LEGO Mindstorms computer. It runs my Python program and reads the PS4 controller over Bluetooth.",
    "explode": [
     0,
     9,
     -4
    ]
   },
   {
    "id": "motors",
    "name": "2 large motors",
    "text": "One for each wheel: port B drives the left wheel and port A drives the right wheel.",
    "explode": [
     0,
     0,
     0
    ],
    "spread": 2.5
   },
   {
    "id": "wheels",
    "name": "Rear wheels and gears",
    "text": "Each motor turns its wheel through a pair of grey gears.",
    "explode": [
     0,
     -1,
     -3
    ],
    "spread": 6
   },
   {
    "id": "frame",
    "name": "Frame",
    "text": "Black and grey LEGO Technic beams hold the brick at an angle, the motors and the shooter together.",
    "explode": [
     0,
     -4,
     0
    ]
   },
   {
    "id": "foot",
    "name": "Front support",
    "text": "A smooth blue piece that slides on the table and carries the front of the robot.",
    "explode": [
     0,
     -8,
     2
    ]
   },
   {
    "id": "shootmotor",
    "name": "Shooter motor",
    "text": "A medium motor on port C. My program turns it 60° at 1200° per second to shoot, then back to its start position.",
    "explode": [
     0,
     9,
     4
    ]
   },
   {
    "id": "shooter",
    "name": "Shooter",
    "text": "Two grey arms joined by a black bar. The gears swing the bar forward into the ball.",
    "explode": [
     0,
     0,
     7
    ]
   },
   {
    "id": "cables",
    "name": "Cables",
    "text": "Connect the three motors to the brick.",
    "explode": [
     0,
     0,
     0
    ],
    "flex": true
   }
  ]
 },
 "sumo": {
  "centre": [
   -1,
   8,
   1.4
  ],
  "size": 12.6,
  "parts": [
   {
    "id": "brick",
    "name": "EV3 brick",
    "text": "Runs the program by itself. Pressing the centre button starts the robot, and nobody controls it after that.",
    "explode": [
     0,
     7,
     0
    ]
   },
   {
    "id": "ultrasonic",
    "name": "Ultrasonic sensor",
    "text": "Sends out sound and measures the echo to find the other robot at short range.",
    "explode": [
     3.5,
     2,
     7
    ]
   },
   {
    "id": "infrared",
    "name": "Infrared sensor",
    "text": "Uses reflected infrared light to see the other robot in front.",
    "explode": [
     -3.5,
     2,
     7
    ]
   },
   {
    "id": "line",
    "name": "Colour sensor",
    "text": "Looks down at the ring. When it sees the white border, the robot backs away so it does not drive out.",
    "explode": [
     0,
     -5,
     4
    ]
   },
   {
    "id": "motors",
    "name": "2 large motors",
    "text": "Drive the two wheels and push the other robot out of the ring.",
    "explode": [
     0,
     -2,
     -2
    ],
    "spread": 1.5
   },
   {
    "id": "wheels",
    "name": "2 wheels",
    "text": "Rubber tyres, for grip when the two robots push against each other.",
    "explode": [
     0,
     -2,
     -4
    ],
    "spread": 6
   },
   {
    "id": "bumper",
    "name": "Front bumper",
    "text": "A low row of beams with two red spikes to get under the other robot.",
    "explode": [
     0,
     -4,
     6
    ]
   },
   {
    "id": "frame",
    "name": "Frame",
    "text": "Beams carry the brick above the motors. The white frame at the back is also a handle.",
    "explode": [
     0,
     2.5,
     -7
    ]
   },
   {
    "id": "cables",
    "name": "Cables",
    "text": "Connect the sensors and motors to the brick.",
    "explode": [
     0,
     0,
     0
    ],
    "flex": true
   }
  ]
 }
};
