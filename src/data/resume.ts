import type { ReelItem } from '../components/Reel.astro';

// Reel photos (example: AstroPulse and SOAR reuse photos from their experience pages;
// new photos can go in src/assets/resume/).
import apCloseup from '../content/experience/astropulse/media/astropulse-thruster-closeup.jpg';
import apTestStand from '../content/experience/astropulse/media/test-stand-render.png';
import apVacuum from '../content/experience/astropulse/media/vacuum-test.jpg';
import apGauss from '../content/experience/astropulse/media/gauss-meter.jpg';
import apBooth from '../content/experience/astropulse/media/team-booth.jpg';
// SOAR avionics reel (from the embedded page)
import avStackGold from '../content/experience/soar/embedded/media/stack-gold.jpg';
import avDiagram from '../content/experience/soar/embedded/media/diagram-upper-rocket.png';
import avStateMachine from '../content/experience/soar/embedded/media/state-machine.png';
import avMotherboard from '../content/experience/soar/embedded/media/motherboard-fcb-testing.jpg';
import avBackplane from '../content/experience/soar/embedded/media/backplane-bringup.jpg';
import avMcu from '../content/experience/soar/embedded/media/mcu-closeup.jpg';
import avPmb from '../content/experience/soar/embedded/media/pcb-blue.png';
import avRework from '../content/experience/soar/embedded/media/bench-testing.jpg';
import avPlumbingBoard from '../content/experience/soar/embedded/media/plumbing-bay-board.jpg';
import avCompetition from '../content/experience/soar/embedded/media/stack-competition.jpg';
// SOAR mechanical reel (from the mechanical page)
import meBayCad from '../content/experience/soar/mechanical/media/am-bay-cad.png';
import meBayPopulated from '../content/experience/soar/mechanical/media/am-stack-populated.jpg';
import meBayIntegration from '../content/experience/soar/mechanical/media/am-stack-integration.jpg';
import meBayAfterLaunch from '../content/experience/soar/mechanical/media/am-bay-after-launch.jpg';
import meFea from '../content/experience/soar/mechanical/media/fea-result.png';
import mePlumbing from '../content/experience/soar/mechanical/media/lower-plumbing-integrated.jpg';
import meRws from '../content/experience/soar/mechanical/media/rws-v2-in-hand.jpg';
import meBattery from '../content/experience/soar/mechanical/media/battery-pack.png';
import meOuroborosBay from '../content/experience/soar/mechanical/media/ouroboros-bay-final.jpg';
import meOldVsNew from '../content/experience/soar/mechanical/media/old-vs-new-bay.jpg';
import imuBoard from '../content/experience/soar/embedded/media/sensor-board.jpg';
import imuLayout from '../content/experience/soar/embedded/media/pcb-layout.jpg';

/**
 * Single source for the resume page, the home page skills section and the
 * "other experience" list. Edit here, not in the pages.
 */

export interface Role {
  title: string;
  org: string;
  /** Sub-team or context, e.g. "Sensor Core platform team" */
  team?: string;
  period: string;
  /** Links the entry to an experience page: /experience/<slug> */
  experience?: 'astropulse' | 'soar' | 'garmin';
  /** Points shown directly under the role. Can be empty when the role uses `groups`. */
  bullets: string[];
  /** Optional named sub-sections, each with its own points (e.g. SOAR avionics vs mechanical). */
  groups?: { name: string; bullets: string[]; reel?: ReelItem[] }[];
  /**
   * Optional photo reel under the role (or under a group, via `groups[].reel`).
   * Put images in src/assets/resume/, import them at the top of this file, then e.g.
   *   reel: [{ image: mouldPart, alt: 'Injection-moulded enclosure', caption: 'Moulded enclosure' }],
   */
  reel?: ReelItem[];
  /**
   * Optional documents under the role (shown as small links). Files go in public/documents/;
   * `file` is relative to public/, e.g. 'documents/yukon/report.pdf'.
   */
  documents?: { title: string; file: string }[];
}

export const roles: Role[] = [
  {
    title: 'Embedded Software Engineer 1',
    org: 'Garmin',
    team: 'Sensor Core Platform (SCP)',
    period: 'Jul 2026 – Present',
    experience: 'garmin',
    bullets: [
      'Brought up a new product board at the lowest level: reviewed the schematic, integrated the Sensor Core Platform, and integrated and debugged the SPI, I²C and UART drivers so higher-level software could run on the new hardware',
      'Develop C++ firmware on the Sensor Core Platform, which ties hardware modules (HAL), the operating system and app features together into one common platform for product teams',
      'Built AI agents and skills that root-cause CI failures, automate release pull-ups for product teams (taking the process from days to about an hour) and debug hardware with GDB',
    ],
  },
  {
    title: 'VP Software · Avionics Integration · Mechanical Design',
    org: 'SOAR',
    team: 'Student Organization for Aerospace Research',
    period: 'Sep 2022 – Aug 2026',
    experience: 'soar',
    bullets: [],
    groups: [
      {
        name: 'Avionics and testing',
        bullets: [
          'Led the integration and testing of the avionics systems for the Ouroboros and Aegis hybrid rockets, bringing hardware, firmware and ground equipment together for flight',
          'Designed the high-level architecture of a new modular avionics system for Aegis, with daughter boards on a shared motherboard over a common CAN bus, so boards can be reused and upgraded from one rocket to the next',
          'Worked on the development of a real-time embedded operating system in C++ based on FreeRTOS',
          'Worked with I²C, SPI, UART, CAN and RS485 communication, and serialised data with Protocol Buffers and COBS for structured messages between subsystems',
          'Implemented software timers and state machines that step the rocket safely through each phase of operation, and designed OS-level features such as publish-subscribe messaging and software watchdogs',
          'Implemented embedded software for sensors and actuators, including solenoids, pressure transducers, servos, thermocouples and load cells',
          'Supported static fires on an off-the-shelf NI DAQ and LabVIEW system, diagnosing issues such as DAQ channel bleed and sensor connection faults',
          'Tested the plumbing bay electronics for harsh environments, diagnosing moisture and temperature issues, potting the electronics and selecting connectors',
          'Assembled, debugged and hand-reworked PCBs from Altium schematics and layouts using reflow soldering, oscilloscopes, logic analysers, multimeters and bench supplies',
        ],
        reel: [
          { image: avRework, alt: 'Inspecting a PCB under a digital microscope', caption: 'Rework under the microscope' },
          { image: avStackGold, alt: 'Gold anodised modular avionics stack with power board in the base', caption: 'Modular avionics stack' },
          { image: avDiagram, alt: 'Systems diagram of the upper rocket: camera bay, avionics board stack on a CAN bus, battery packs and upper plumbing sensors', caption: 'Upper rocket systems diagram' },
          { image: avStateMachine, alt: 'Rocket state machine diagram from pre-launch through ignition, launch, recovery and abort', caption: 'Rocket state machine' },
          { image: avMotherboard, alt: 'Flight control board plugged into the motherboard on a lab table, wired to test leads', caption: 'Initial motherboard and flight control board testing' },
          { image: avBackplane, alt: 'Daughter boards plugged into the backplane during bring-up, lit by status LEDs', caption: 'Backplane bring-up' },
          { image: avMcu, alt: 'Close-up of a white avionics board with an STM32 microcontroller and CAN lines', caption: 'Flight board microcontroller' },
          { image: avPmb, alt: 'Blue power management printed circuit board', caption: 'Ouroboros power management board' },
          { image: avPlumbingBoard, alt: 'Plumbing bay board installed inside a rocket bulkhead', caption: 'Plumbing bay board' },
          { image: avCompetition, alt: 'Avionics stack being checked at competition next to the rocket', caption: 'Final checks at competition' },
        ],
      },
      {
        name: 'Mechanical design and avionics integration',
        bullets: [
          'Led the mechanical design of avionics integration for the Ouroboros and Aegis hybrid rockets',
          'Designed a modular, additively manufactured avionics bay for Aegis using DfAM principles, with slot-in PCBs, a front connector shield and a standard mounting interface for off-the-shelf components, decoupled from the plumbing for fast launch-day integration',
          'Performed structural analysis with hand calculations and FEA in ANSYS Mechanical and SolidWorks, checking loading, deflection and failure risk before manufacturing',
          'Prepared drawings and worked with manufacturers and machinists to finalise designs for production',
          'Integrated a new student-designed main engine valve and its surrounding plumbing in CAD for Ouroboros',
          'Redesigned the Rocket Weigh System, the load-cell instrumentation used during propellant fill, for Ouroboros, then rebuilt it for Aegis around a shear beam load cell to remove drift and side-load sensitivity',
          'Designed 21700 and 18650 Li-ion flight battery packs to power the avionics on Ouroboros and Aegis',
          'Designed the Ouroboros avionics bay in SolidWorks to meet radio-transparency and size constraints, and built it with laser cutting, waterjet cutting and FDM 3D printing',
          'Delivered technical design presentations and gave critical feedback during design reviews',
        ],
        reel: [
          { image: meBayCad, alt: 'CAD render of the modular Aegis avionics bay: three stacked metal sections holding boards, a camera mount on top and a radio modem on the side', caption: 'Modular avionics bay CAD' },
          { image: meBayPopulated, alt: 'Modular avionics bay populated with boards and a printed camera mount on top', caption: 'Bay populated with boards' },
          { image: meBayIntegration, alt: 'Modular avionics bay mounted on the plumbing during rocket integration', caption: 'Integration into the rocket' },
          { image: meBayAfterLaunch, alt: 'The metal-printed avionics bay after launch, scuffed and dirty with wires hanging loose, standing on a truck bed at dusk', caption: 'The bay after launch and a fall of at least 1,000 ft' },
          { image: meFea, alt: 'FEA stress results on an avionics bay frame', caption: 'FEA results' },
          { image: mePlumbing, alt: 'The lower plumbing assembled in the rocket, with the gold main engine valve, solenoids and wiring', caption: 'Lower plumbing integrated' },
          { image: meRws, alt: 'Shivam holding the redesigned Rocket Weigh System', caption: 'Redesigned Rocket Weigh System' },
          { image: meBattery, alt: 'Lithium-ion cells wrapped and mounted in a 3D-printed holder', caption: 'Flight battery pack' },
          { image: meOuroborosBay, alt: 'Completed Ouroboros avionics bay standing on its bulkhead ring', caption: 'Ouroboros bay, completed' },
          { image: meOldVsNew, alt: 'New modular avionics bay next to the older Ouroboros bay', caption: 'New bay next to the Ouroboros bay' },
        ],
      },
    ],
  },
  {
    title: 'Project Lead, Systems Engineer and Mechanical Designer',
    org: 'AstroPulse Capstone',
    team: 'University of Calgary',
    period: 'Sep 2025 – Apr 2026',
    experience: 'astropulse',
    bullets: [
      'Pitched and led a team of six to research and design a Hall effect thruster, from concept to a vacuum-tested prototype; the project won gold in the multidisciplinary category at the Schulich Engineering Design Fair and raised over $5,000 from sponsors',
      'Designed and validated the magnetic field core through material selection, iterative ANSYS Maxwell simulation and gaussmeter measurements that came within 1% of the simulation',
      'Designed the thruster architecture, injector, channel walls and subsystem interfaces through research, materials selection and CAD',
      'Contributed to the design of the propellant feed system and vacuum test setup, validating them with leak and vacuum testing so the thruster could be run safely in the chamber',
      'Ran SolidWorks thermal simulations to guide part sizing, design refinement and the tolerances on manufacturing drawings',
      'Machined metal and ceramic components on the lathe, mill and waterjet, and completed the final clean assembly of the thruster and propellant feed system',
      'Coordinated design reviews, progress tracking, resource requests and technical deliverables, while supporting vacuum testing and clean-room integration',
    ],
    reel: [
      { image: apBooth, alt: 'The AstroPulse team at their booth with the thruster on its test stand', caption: 'Design fair booth' },
      { image: apCloseup, alt: 'Cutaway render of the AstroPulse Hall-effect thruster firing', caption: 'Thruster cutaway render' },
      { image: apTestStand, alt: 'Render of the thruster on its static test stand', caption: 'Static test stand design' },
      { image: apGauss, alt: 'Gauss meter probe in the thruster channel on a milling machine', caption: 'Mapping the magnetic field' },
      { image: apVacuum, alt: 'The thruster glowing inside the vacuum chamber', caption: 'Testing in vacuum' },
    ],
  },
  {
    title: 'Software Engineering Intern',
    org: 'Garmin',
    team: 'Optical Platform Technology · MultiSport Sensors',
    period: 'May 2024 – Aug 2025',
    experience: 'garmin',
    bullets: [],
    groups: [
      {
        name: 'Optical Platform Technology',
        bullets: [
          'Converted a legacy C codebase to a C++ architecture and designed an extensible C++ biosensor driver framework, so next-generation biosensors can be added without rewriting existing drivers',
          'Developed next-generation biosensor features and PPG embedded drivers, along with mechanical end-of-life testing and data-collection watch interfaces',
          'Built FARM (Fake AFE Register Map), a test mocking framework that enabled end-to-end testing of analog front-end (AFE) driver code without physical hardware',
          'Implemented and debugged a new C++ manufacturing test framework, and worked with teams in Taiwan to resolve production sensor noise and manufacturing test failures',
        ],
      },
      {
        name: 'MultiSport Sensors',
        bullets: [
          'Developed and debugged embedded C++ drivers for the HRM 200 and HRM 600 heart-rate monitors (BLE, buttons, LEDs), redesigning APIs to make them easier to use and to reduce power consumption',
          'Brought automated testing into the HRM codebase with GoogleTest unit and integration tests, so driver changes are checked automatically instead of only on hardware',
          'Worked with the software, electrical and technical services teams to debug legacy code and integrate speed and cadence algorithms',
        ],
      },
    ],
  },
  {
    title: 'Embedded in Embedded',
    org: 'Extracurricular Workshop',
    period: '2024',
    bullets: [
      'Designed an IMU breakout board in Altium Designer, from component selection and schematic design through layout and fabrication',
      'Took part in workshops on developing basic embedded and operating systems',
    ],
    reel: [
      { image: imuBoard, alt: 'Small assembled green IMU breakout board', caption: 'Assembled IMU breakout board' },
      { image: imuLayout, alt: 'Altium PCB layout of the IMU breakout board on screen', caption: 'IMU breakout board layout in Altium' },
    ],
  },
  {
    title: 'Mechanical Designer',
    org: 'Yukon 3D Solutions',
    period: 'Apr 2024 – Sep 2024',
    bullets: [
      'Designed custom 3D-printed parts for clients in SolidWorks, turning their requirements into functional, printable CAD models',
      'Designed injection-moulded parts and validated them with SolidWorks injection moulding simulations, checking how the mould fills before committing to tooling',
    ],
    documents: [
      { title: 'Plant pot: material and manufacturing method selection', file: 'documents/yukon/plant-pot-material-and-method-selection.pdf' },
      { title: 'Plant pot: mass production', file: 'documents/yukon/plant-pot-mass-production.pdf' },
    ],
  },
  {
    title: 'Technical Services Support',
    org: 'Schulich School of Engineering',
    period: 'Jul 2023 – Feb 2024',
    bullets: [
      'Designed parts in SolidWorks for the machine shop and its equipment, and manufactured them with the waterjet and FDM 3D printers',
      'Designed and built an organisation system for the machine-shop tooling, so tools have a fixed, easy-to-find place',
      'Rebuilt and repaired hotends on FDM 3D printers, diagnosing irregular extrusion, calibration problems and blockages',
      'Maintained and replaced components on machine-shop equipment (waterjets, lathes, mills and band saws) to keep it running for students and staff',
      'Taught a series of waterjet workshops so students could operate the machine safely and proficiently',
    ],
  },
];

export const education = {
  school: 'University of Calgary',
  degree: 'BSc Software Engineering, Minor in Mechatronics',
  period: 'Sep 2021 – May 2026',
};

export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    name: 'Software and firmware',
    items: ['C', 'C++', 'FreeRTOS', 'Python', 'JavaScript', 'React', 'ROS', 'Arduino', 'LabVIEW', 'GoogleTest', 'Protocol Buffers'],
  },
  {
    name: 'Electrical and test',
    items: ['SPI / I²C / UART', 'CAN / RS485', 'BLE', 'Board bring-up', 'Schematic review', 'Altium', 'Oscilloscopes', 'Logic analyzers', 'NI DAQ', 'SMD and through-hole soldering'],
  },
  {
    name: 'Mechanical and simulation',
    items: ['SolidWorks', 'SolidWorks Simulation', 'ANSYS Mechanical', 'ANSYS Electronics (Maxwell)', 'nTop', 'DfAM', 'Thermal analysis'],
  },
  {
    name: 'Manufacturing',
    items: ['Manual lathe and mill', 'Waterjet', 'Laser cutting', 'Metal and polymer 3D printing', 'Vacuum and leak testing'],
  },
  {
    name: 'Tools',
    items: ['Git', 'GitHub', 'Gerrit', 'GDB', 'STM32CubeIDE', 'IAR Embedded Workbench', 'MPLAB', 'Saleae Logic', 'Termite', 'PuTTY', 'VS Code', 'Figma', 'Blender'],
  },
];

/** Roles without their own experience page, shown in the compact "Other experience" list. */
export const otherRoles = roles.filter((r) => !r.experience);
