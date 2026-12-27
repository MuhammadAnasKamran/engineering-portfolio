// Site content. Edit text here. Each project's `media.items` holds its photos (or a video).
window.CONTENT = {
  "profile": {
    "name": "Muhammad Anas Kamran",
    "university": "The Hong Kong Polytechnic University",
    "degree": "BEng (Hons) Electrical Engineering",
    "linkedin": "https://www.linkedin.com/in/muhammad-anas-kamran",
    "email": { "user": "muhammad-anas.kamran", "domain": "connect.polyu.hk" },
    "location": "Hong Kong",
    "logo": "polyu"
  },
  "logos": {
    "polyu": {
      "name": "The Hong Kong Polytechnic University",
      "initials": "PolyU",
      "src": "assets/logos/polyu.svg"
    },
    "astri": {
      "name": "ASTRI",
      "initials": "ASTRI",
      "src": "assets/logos/astri.png",
      "wordmark": true
    },
    "clp": {
      "name": "CLP Power",
      "initials": "CLP",
      "src": "assets/logos/clp.svg",
      "wordmark": true
    },
    "polyu-eee": {
      "name": "PolyU Department of Electrical & Electronic Engineering",
      "initials": "EEE",
      "src": "assets/logos/polyu-eee.png",
      "wordmark": true
    },
    "outlook": {
      "name": "Microsoft Outlook",
      "initials": "",
      "src": "assets/logos/outlook.svg"
    },
    "eformula": {
      "name": "PolyU E-Formula Racing Team",
      "initials": "E-Formula",
      "src": "assets/logos/PolyU-eFormula-logo-transparent.png",
      "wordmark": true
    }
  },
  "projects": [
    {
      "id": "hv-charger-box",
      "name": "HV Charger Box",
      "description": "A mains-powered 400 V battery-pack charger designed, built and tested for PolyU's Formula Student electric race car.",
      "role": "Electrical Team Member",
      "organization": "PolyU E-Formula Racing Team",
      "dates": "Nov 2025 – Nov 2026",
      "skills": [
        "High Voltage",
        "Circuit Design",
        "Shapr3D",
        "3D Printing",
        "EasyEDA"
      ],
      "problem": "The electric race car's battery pack, known as the tractive accumulator in Formula Student, needed a charger that could run from mains power and provide a 400 V charging output. The charger had to combine power conversion, protection, switching and voltage indication inside one enclosure. It also needed to be transported safely to the competition and checked thoroughly before being connected to the car's battery pack.",
      "myRole": "I owned the charger box from circuit design through component integration, assembly, testing and completion. I designed its power and safety circuitry, including RCBO protection, AC/DC conversion, relay control and the main contactor. I integrated eight subsystems into one enclosure: the RCBO, relay, AC/DC converter, main contactor, main charging module, discharge PCB, shutdown PCB and voltmeter. I also soldered and assembled the team-designed shutdown and discharge PCBs, then integrated them into the charger wiring. My work included crimping and labeling the Molex connections, installing locking HV connectors with heavy-duty tooling and assembling wiring harnesses with protective sheathing and heat-shrink insulation. I created block-level schematics in EasyEDA so my teammates could follow the charger circuits. I also collaborated with the vehicle dynamics team on the charger's mechanical enclosure.",
      "insights": [
        {
          "title": "The enclosure was part of the safety design",
          "body": "The shutdown and discharge PCBs had to remain physically separated to prevent electrical contact and potential short circuits. I designed a custom enclosure in Shapr3D and 3D-printed it. The discharge PCB mounts on the base, while the shutdown PCB mounts on a removable upper frame. Screws secure the upper frame during use, and removing them provides access to the boards when work is needed."
        },
        {
          "title": "Testing continued after the charger was assembled",
          "body": "Before connecting the battery pack, I tested the interlock, continuity and insulation and measured the output voltages. These checks verified more than whether the charger could produce an output. They also checked the wiring and safety functions needed before energizing the battery pack. I repeated the tests before and after shipping. The post-shipping checks confirmed that the charger continued to operate without functional shipping damage."
        }
      ],
      "outcome": "The completed charger provided a stable 400 V output. It was shipped to the team's competition site, installed in the car and operated successfully during competition and race use. The EasyEDA documentation gave my teammates a readable record of the charger circuits, while the custom enclosure kept the assembled boards organized and physically separated.",
      "logo": "eformula",
      "media": {
        "aspect": "4 / 3",
        "items": [
          {
            "src": "assets/projects/hv-charger-box-1.webp?v=2",
            "width": 1400,
            "height": 1050,
            "alt": "The assembled HV charger box enclosure with its front panel, connectors and controls",
            "position": "50% 50%"
          },
          {
            "src": "assets/projects/hv-charger-box-2.webp?v=2",
            "width": 1400,
            "height": 1050,
            "alt": "Inside the charger box, showing the wiring, contactor and power conversion modules",
            "position": "50% 50%"
          },
          {
            "src": "assets/projects/hv-charger-box-3.webp?v=2",
            "width": 1400,
            "height": 1050,
            "alt": "The 3D-printed enclosure holding the discharge and shutdown PCBs",
            "position": "50% 50%"
          },
          {
            "src": "assets/projects/hv-charger-box-4.webp?v=2",
            "width": 1400,
            "height": 1050,
            "alt": "The completed charger box with its locking high-voltage connectors and labelled wiring",
            "position": "50% 50%"
          }
        ]
      }
    },
    {
      "id": "gpu-immersion-cooling",
      "name": "Control Board for GPU Immersion Cooling",
      "description": "A 4-layer ESP32-S3 board to run, monitor and protect a single-GPU immersion cooling rig.",
      "role": "Summer Intern",
      "organization": "ASTRI",
      "dates": "Jun – Aug 2026",
      "skills": [
        "ESP32-S3",
        "KiCad",
        "PlatformIO",
        "PCB Design",
        "Soldering"
      ],
      "problem": "Immersion cooling puts a GPU inside a non-conductive liquid. The pump, fans and sensors must work together, and one fault can damage hardware worth far more than the controller. The rig needed one board to keep it safe, cool it without wasting power, and show the operator what is happening.",
      "myRole": "I designed the board end to end, from schematic and 4-layer layout to part selection. I assembled and soldered it by hand, brought it up in C, and planned the full control firmware.",
      "insights": [
        {
          "title": "Safety does not depend on the firmware alone",
          "body": "I designed two separate safety layers. In hardware, a heat-activated switch turns off the power supply if the coolant gets too hot, even if the microcontroller has frozen. In firmware, a watchdog restarts the board if the safety checks ever stop, and every restart begins with the pump and fans off until a self-check passes."
        },
        {
          "title": "Efficiency needs a measurement, not an assumption",
          "body": "Fan speed follows a coolant-temperature curve, so the fans draw only what cooling requires. Two INA226 monitors read the 12 V and 5 V rails through Kelvin-sensed shunts, and a PZEM-004T reads AC input. GPU power is the difference, which includes the supply's conversion loss, a limitation I raised and my supervisor accepted."
        }
      ],
      "outcome": "Testing confirmed the power rails, temperature sensing, fan control and all three power monitors. The board shows live readings on its touchscreen and on a web page, so any phone on the same Wi-Fi network can see temperature, power and fan speeds. The touchscreen replaced a potentiometer and indicator LEDs. I kept a latching service switch in hardware on purpose.",
      "logo": "astri",
      "media": {
        "aspect": "3 / 4",
        "items": [
          {
            "src": "assets/projects/gpu-immersion-cooling.webp?v=3",
            "width": 1050,
            "height": 1400,
            "alt": "The assembled 4-layer ESP32-S3 control board with screw terminals for the pump, fans, LEDs and sensors",
            "position": "45% 48%"
          }
        ]
      }
    },
    {
      "id": "ai-cad-drawing",
      "name": "AI Drawing Tool for 2D CAD Diagrams",
      "description": "A pipeline that turns an electrical part number into a standards-compliant 2D engineering drawing.",
      "role": "Summer Intern",
      "organization": "ASTRI",
      "dates": "Jun – Aug 2026",
      "skills": [
        "Python",
        "Gemini API",
        "Multi-Agent Pipeline"
      ],
      "problem": "Product user manuals need wiring drawings, and KiCad schematics are hard for most users to read. Simple 2D drawings of each component are much easier to follow, but drawing every part by hand takes a long time. The project needed a tool that takes only a part number and returns a drawing with real dimensions, following the drawing standard every time.",
      "myRole": "I built the pipeline end to end: the AI agents, the checking code and the web app. I wrote both instruction files that guide the agents from scratch.",
      "insights": [
        {
          "title": "The AI looks up the part before it draws",
          "body": "A language model asked for dimensions will often make them up. So the first agent uses Gemini with Google Search to find the part's published specifications, and only then does a second agent draw it. Keeping research and drawing separate means the dimensions come from real sources, not the model's guess."
        },
        {
          "title": "Telling the AI a rule is not the same as enforcing it",
          "body": "Early versions listed the eleven drawing rules in the instructions, and the drawings still broke them. So I turned each rule into Python code that measures the finished drawing, whatever the model claims it did. One check confirms the drawing shows the part's real faces; another makes sure it is strictly black and white."
        }
      ],
      "outcome": "The pipeline works end to end: enter a part number and get an SVG drawing, checked against all eleven rules and ready to place in a manual. It runs as a web app deployed on Render, with drawings stored in Cloudflare R2.",
      "logo": "astri",
      "media": {
        "aspect": "20 / 11",
        "items": [
          {
            "type": "video",
            "src": "assets/video/ai-cad-drawing-demo.mp4?v=4",
            "poster": "assets/projects/ai-cad-drawing-poster.webp",
            "width": 1200,
            "height": 660,
            "videoAspect": "20 / 11",
            "label": "Watch demo · 0:53",
            "alt": "Demo video of the AI drawing tool generating a 2D drawing from a part number"
          }
        ]
      }
    },
    {
      "id": "clp-inspection-robot",
      "name": "CLP Generator Inspection Robot",
      "description": "A ring-shaped robot that clamps around a power-station generator to check it for current leakage.",
      "role": "Industrial Project Trainee",
      "organization": "Dept. of EEE, PolyU · Industry project with CLP",
      "dates": "Jul – Aug 2025",
      "skills": [
        "Shapr3D",
        "AutoCAD",
        "3D Printing",
        "Mechanical Assembly"
      ],
      "problem": "A power-station generator has to be checked for current leakage around its whole stator. This robot is a ring that clamps around the stator and drives around its circumference. Compressed-air pistons tighten its grip and push the sensors down toward the stator. The ring separates into six sections so it is easier to store and carry. This created a design challenge: pneumatic tubing and electrical cables had to cross joints that could be disconnected.",
      "myRole": "I was the student assistant in a six-person team led by a professor, with my work focused on mechanical assembly and a targeted design improvement. I assembled mechanical components for the six-section prototype, working with aluminium, ABS and carbon fibre. My assembly work included precision drilling, threading, tapping and thermal-insert installation on 3D-printed parts. I also designed a pass-through for pneumatic tubing and electrical cables across the robot's detachable joints, modeling it in Shapr3D and AutoCAD. The leakage-detection sensors and electronics were developed by my teammates.",
      "insights": [
        {
          "title": "The air line must remain free when the robot comes apart",
          "body": "The original design ran one continuous pneumatic line across the detachable joints. Separating the ring sections could pull the line tight and place it under excessive tension. My pass-through supported disconnection for storage and prevented the continuous air line from becoming over-tensioned when the sections were separated. The assembly used a commercially available quick-disconnect connector and fittings. I did not design, manufacture or 3D-print that connector or its fittings."
        }
      ],
      "outcome": "I installed and tested each design improvement on a laboratory stator section to verify its intended operation. The team subsequently demonstrated the penultimate prototype to CLP, with the robot moving around the stator and detecting leakage. The next iteration was intended to be the final version.",
      "logo": "clp",
      "media": {
        "aspect": "4 / 3",
        "items": [
          {
            "src": "assets/projects/clp-inspection-robot-1.webp?v=3",
            "width": 1400,
            "height": 1050,
            "alt": "Top view of the six-section ring robot assembled on the lab floor",
            "position": "50% 50%"
          },
          {
            "src": "assets/projects/clp-inspection-robot-2.webp?v=3",
            "width": 1400,
            "height": 1051,
            "alt": "Side view of the ring robot showing the carbon-fibre panels, wiring and sensor modules",
            "position": "52% 62%"
          }
        ]
      }
    },
    {
      "id": "underwater-rov",
      "name": "Underwater Robot (ROV)",
      "description": "A small underwater robot built for the EEE Mini ROV Contest, placing 4th overall.",
      "role": "Electrical Team Member",
      "organization": "EEE Mini ROV Contest, PolyU",
      "dates": "Oct 2025",
      "skills": [
        "Arduino",
        "C++",
        "Soldering"
      ],
      "problem": "The contest asks teams to build a small underwater vehicle and complete five tasks within a time limit, such as lifting props from the pool floor and towing a hooked wire across the surface. The vehicle needed steady power, easy control from a joystick, and enough buoyancy to hold its depth.",
      "myRole": "I was one of three members in the electrical group. I set up the power supply, using a buck converter to step 12 V down to 5 V for the electronics, and soldered the connectors that join the ROV's long power cable to the supply. I also worked on the control firmware that turns joystick input into PWM thruster commands, and helped rebalance the second prototype.",
      "insights": [
        {
          "title": "Perfectly straight movement made it harder to control",
          "body": "The first prototype moved in straight lines up, down, left and right without tilting. That sounds ideal, but it turned badly, kept sinking, and needed many small corrections to line up with each prop. For the second prototype, the team moved the thrusters such that the vehicle tips forward and dives quickly, and we added buoyancy using foam boards so it no longer sank. It became much easier to steer, especially around corners."
        }
      ],
      "outcome": "The ROV placed 4th overall, completing 4 of 5 tasks within the time limit with no electrical or software failures.",
      "logo": "polyu-eee",
      "media": {
        "aspect": "4 / 3",
        "items": [
          {
            "src": "assets/projects/underwater-rov-1.webp?v=3",
            "width": 1400,
            "height": 824,
            "alt": "The ROV from above, with three thrusters, red gripper arms and foam buoyancy blocks",
            "position": "0% 50%"
          },
          {
            "src": "assets/projects/underwater-rov-2.webp?v=3",
            "width": 1057,
            "height": 1400,
            "alt": "Joystick controller with an Arduino and the 12 V to 5 V buck converter",
            "position": "55% 55%"
          }
        ]
      }
    },
    {
      "id": "generator-power-monitor",
      "name": "Power Monitor for a 3-Phase Generator",
      "description": "An Arduino-based monitoring circuit designed to measure voltage, current and power for a team-built three-phase axial-flux generator.",
      "role": "Coursework Project",
      "organization": "Dept. of EEE, PolyU",
      "dates": "Feb – Apr 2025",
      "skills": [
        "Arduino",
        "C++",
        "INA219",
        "Rectifier Circuit"
      ],
      "problem": "Our team built a three-phase axial-flux permanent-magnet generator and needed a way to measure its electrical output. The intended monitor would calculate voltage, current and power and display the values on a small screen. The INA219 sensor used for the monitor measures DC only, so the sensing circuit also required a rectifier stage.",
      "myRole": "I designed a four-diode bridge rectifier with a smoothing capacitor to convert AC into DC for the INA219 sensor. I assembled the rectifier and sensing circuit on a breadboard, connected the INA219 to an Arduino Nano and wrote the C++ firmware. The firmware calculated voltage, current and power and displayed the values on a 16 × 2 LCD. The generator itself, its SOLIDWORKS models and its 3D-printed components were produced by my teammates.",
      "insights": [
        {
          "title": "The voltage-sensing circuit could be tested independently",
          "body": "The generator was still being developed, so I tested the voltage-sensing path without waiting for a usable generator output. I injected DC from a bench supply to mimic the rectified output, then compared the voltage shown on the display with the voltage applied by the supply. This allowed me to check the sensor, firmware and display as one voltage-sensing chain."
        }
      ],
      "outcome": "The displayed voltage readings matched the voltage applied by the bench DC supply. This verified the voltage-sensing path only. The rectifier stage was not exercised because no AC passed through it. Current and power measurements were also not tested. The generator did not produce usable output, so the monitor never ran end-to-end on its intended source.",
      "logo": "polyu",
      "media": {
        "aspect": "3 / 4",
        "items": [
          {
            "src": "assets/projects/generator-power-monitor-1.webp?v=3",
            "width": 1050,
            "height": 1400,
            "alt": "Breadboard power monitor with an Arduino Nano and INA219, showing voltage, current and power on an LCD",
            "position": "50% 64%"
          },
          {
            "src": "assets/projects/generator-power-monitor-2.webp?v=3",
            "width": 1050,
            "height": 1400,
            "alt": "The team-built axial-flux generator with its copper stator coils",
            "position": "45% 55%"
          }
        ]
      }
    },
    {
      "id": "robotic-arm-cad",
      "name": "Robotic Arm Design (CAD)",
      "description": "A six-joint pick-and-place arm designed and motion-tested in SOLIDWORKS.",
      "role": "Coursework Project",
      "organization": "Industrial Centre, PolyU",
      "dates": "Feb – Apr 2025",
      "skills": [
        "SOLIDWORKS",
        "Motion Study"
      ],
      "problem": "The coursework brief was to design a robotic arm that could pick and place objects. Six joints let the gripper reach a point from many angles, but only if each joint really moves the way it should. The arm was designed and tested entirely in CAD, so the simulation had to be trustworthy.",
      "myRole": null,
      "insights": [
        {
          "title": "Simulated joints must stop where real ones would",
          "body": "In a CAD assembly, parts can rotate through angles a real joint never could. I set limits on each joint so it matched a real range of motion, which means the simulation only showed movements a built arm could actually make."
        }
      ],
      "outcome": "The motion study confirmed the arm reaches its full intended working range with every joint inside its limits. The arm was not built.",
      "logo": "polyu",
      "media": {
        "aspect": "4 / 3",
        "items": [
          {
            "src": "assets/projects/robotic-arm-cad.webp?v=3",
            "width": 1400,
            "height": 1185,
            "alt": "SOLIDWORKS render of the six-joint robotic arm on its base with the control board",
            "fit": "contain",
            "background": "#FFFFFF"
          }
        ]
      }
    }
  ]
};
