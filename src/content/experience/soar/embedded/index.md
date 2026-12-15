---
title: Embedded engineering
summary: Flight software, avionics architecture and testing, and hardware bring up for SOAR's hybrid rockets, from the Ouroboros flight computer to a modular avionics system for Aegis and future rockets.
order: 1
tags: [C++, FreeRTOS, Protocol Buffers, Avionics architecture, PCB bring-up]
cover: ./media/cover-stack.png
coverAlt: Render of a stack of avionics circuit boards plugged into a backplane
coverFit: contain
coverOnPage: false  # card image only
stats:
  - { value: VP Software, label: Role }
  - { value: C++ | FreeRTOS, label: Flight software }
  - { value: '4', label: Years }
  - { value: '3', label: Rockets }
gallery:
  - image: ./media/flight-board-in-hand.jpg
    alt: "A hand resting beside a green SOAR avionics card with a gold edge connector, on a table at competition"
    caption: "A daughter board for the modular stack"
  - image: ./media/diagram-upper-rocket.png
    alt: "Systems diagram of the upper rocket: camera bay, avionics board stack on a CAN bus, battery packs and upper plumbing sensors"
    caption: "Upper rocket systems diagram"
  - image: ./media/diagram-condensed.png
    alt: "Condensed avionics systems diagram showing camera bay, avionics bay and upper plumbing"
    caption: "Condensed avionics architecture"
  - image: ./media/diagram-rocket-gse.png
    alt: "Diagram of the rocket to ground systems interface over the umbilical and radio"
    caption: "Rocket to ground systems interface"
  - image: ./media/state-machine.png
    alt: "Rocket state machine diagram from pre-launch through ignition, launch, recovery and abort"
    caption: "Rocket state machine"
  - image: ./media/av-bay-render.png
    alt: "CAD render of the avionics bay with boards mounted between rails, front and back views"
    caption: "Avionics bay CAD"
  - image: ./media/pcb-layout.jpg
    alt: "Altium PCB layout of an IMU breakout board on screen"
    caption: "IMU breakout board layout in Altium"
  - image: ./media/pcb-panel.jpg
    alt: "Bare panel of green and blue avionics PCBs taped to a table"
    caption: "Fresh boards from fab"
  - image: ./media/pmb-closeup.jpg
    alt: "Close-up of the blue power management board"
    caption: "Power management board"
  - image: ./media/mcu-closeup.jpg
    alt: "Close-up of a white avionics board with an STM32 microcontroller and CAN lines"
    caption: "Flight board microcontroller"
  - image: ./media/sensor-board.jpg
    alt: "Small assembled green IMU breakout board"
    caption: "Assembled IMU breakout board"
  - image: ./media/pcb-blue.png
    alt: "Blue power management printed circuit board"
    caption: "Ouroboros power management board"
  - image: ./media/pcb-red.png
    alt: "Red avionics printed circuit board"
    caption: "Ouroboros avionics board"
  - image: ./media/bench-testing.jpg
    alt: "Inspecting a PCB under a digital microscope"
    caption: "Rework under the microscope"
  - image: ./media/probing-ring-board.jpg
    alt: "Probing a curved ring-shaped PCB with a multimeter"
    caption: "Continuity checks"
  - image: ./media/ground-system-testing.jpg
    alt: "Lab bench with the ground system enclosure, a laptop and test electronics set up for testing"
    caption: "Ground system testing"
  - image: ./media/pmb-testing.jpg
    alt: "Power management board under test on a lab bench with a laptop, power supply and oscilloscope"
    caption: "Power management board testing"
  - image: ./media/motherboard-fcb-testing.jpg
    alt: "Flight control board plugged into the motherboard on a lab table, wired to test leads"
    caption: "Initial motherboard and flight control board testing"
  - image: ./media/backplane-bringup.jpg
    alt: "Daughter boards plugged into the backplane during bring-up, lit by status LEDs"
    caption: "Backplane bring-up"
  - image: ./media/board-stack.jpg
    alt: "Stack of avionics circuit boards in a 3D-printed frame"
    caption: "Early stack prototype"
  - image: ./media/stack-chassis.jpg
    alt: "Avionics boards installed in a metal chassis"
    caption: "Stack in its chassis"
  - image: ./media/stack-gold.jpg
    alt: "Gold anodised modular avionics stack with power board in the base"
    caption: "Modular avionics stack"
  - image: ./media/stack-wired.jpg
    alt: "Assembled and wired avionics stack with radio module mounted on the side"
    caption: "Stack wired up"
  - image: ./media/integration-bench.jpg
    alt: "Avionics boards and harnesses laid out on a table for integration testing"
    caption: "Integration testing"
  - image: ./media/stack-plumbing-integration.jpg
    alt: "Avionics stack connected to the upper plumbing on a table"
    caption: "Integration with the plumbing"
  - image: ./media/stack-competition.jpg
    alt: "Avionics stack being checked at competition next to the rocket"
    caption: "Final checks at competition"
  - image: ./media/battery-pack-render.png
    alt: "CAD render of an enclosed battery pack with its BMS board"
    caption: "Battery pack CAD"
  - image: ./media/battery-packs.jpg
    alt: "3D-printed battery pack prototypes holding cylindrical cells"
    caption: "Battery pack prototypes"
  - image: ./media/battery-pack-test.jpg
    alt: "Measuring a battery pack voltage with a multimeter"
    caption: "Battery pack testing"
  - image: ./media/plumbing-bay-board.jpg
    alt: "Plumbing bay board installed inside a rocket bulkhead"
    caption: "Plumbing bay board"
  - image: ./media/fill-system-board.jpg
    alt: "Fill system board mounted inside the rocket control unit enclosure"
    caption: "Fill system board"
  - image: ./media/rocket-control-unit.jpg
    alt: "Open rocket control unit enclosure lit with blue LEDs"
    caption: "Rocket control unit"
  - image: ./media/ground-gui.jpg
    alt: "Ground station GUI showing the fill system, valves and sensor readouts"
    caption: "Ground station GUI"
links:
  - title: "SOAR on GitHub (current)"
    href: https://github.com/UCSOAR
    description: "Where SOAR's code lives now: the FreeRTOS-based SOAR operating system, H743 board templates and firmware for the fill system, DAQ and other boards."
  - title: "SOAR on GitHub (earlier)"
    href: https://github.com/StudentOrganisationForAerospaceResearch
    description: "The team's earlier organisation, including the avionics software, ground control and launch system code from past rockets."
documents:
  - title: Avionics Technical Baseline
    file: documents/soar/avionics-technical-baseline.pdf
    description: "The baseline I wrote for the new modular avionics, covering the CAN bus board stack, power, battery packs, software and ground systems."
  - title: SAC 2025 Podium Presentation
    file: documents/soar/sac-2025-podium-prez.pdf
    description: "In amateur rocketry most teams use simple bare metal software systems often due to their much simpler systems. With hybrid rockets we have to deal with an increased level of control, often with systems that are safety critical. This competition presentation goes over the key features and design of our software that ensure safe, time critical operation."
---

<!-- ## Overview

Started on the avionics software team, writing RTOS drivers such as the implementation of the FreeRTOS timer library. Along with software I found myself spending time on avionics testing and integration.

## Flight software

I joined the team during a time of a refactor. My team lead Chris was working on a transition from the previous, more simple, bare metal system to an RTOS built on FreeRTOS in C++. I went on to write a whole range of software from sensor drivers to higher level RTOS code. 

I developed a thread safe publish subscribe messaging system aimed at decoupling our system modules, resulting in a much more maintainable architecture. I worked on implementations of a hierarchial state machine, primarily designed to provide a mechanism to perform instantaneous safety-critical state transitions.

I wrote sensor drivers to acquire data from flight critical sensors such as pressure transducers, thermocouples and IMUs. I worked with communications protocols and messaging formats including I2C, SPI, UART, CAN, RS485, protocol buffers and COBS encoding.

Over the years I wrote software for various boards on the rocket and ground systems including our flight control board, plumbing bay control boards, and the fill control boards. 

## Avionics integration and systems design

Working on my first hybrid rocket Ouroboros I got the opportunity to work on a pre-designed architecture and understand the components that go together and need to be planned to make a safety critical system. From the planning of features such as software watchdogs, to failed message transports, hardware fault detection, and manual overrides and aborts.

Using this knowledge I was able to successfully lead the avionics team through another redesign of Ouroboros's avionics systems and eventually a successful launch and win at Spaceport America Cup 2024.

As a final hoorah I design a completely new idea and architecture, inspired by satellite busses and computers. I wanted to design an extremely modular avionics system to solve many pain points I had experienced over the years. Previous SOAR system designs had been heavily coupled, and complex to modify. This made accomodating last minute requests from the propulsion team for tests and launches almost impossible. Requests made to add new/more sensors SHOULD be easy to accomodate but in our case it was not. Additionally, with a heavily coupled system every node can be a critical failure point.

This new architecture involved the connection of all system nodes (PCBs) in the avionics bay, and ground systems through a common bus, in our case with CANBus. Multiple daughter boards would now be connected to each other through a common motherboard that they plugged into (think RAM sticks into a computers motherboard). This would now mean that we could expand capabilities much easier (add more sensor board as needed), and debug the systems extremely efficiently. Just pull the node not working and replace it in time critical scenarios such as competitions.

This was all complemented through my mechanical design talked about in the SOAR Mechanical design section.

We were able to design, manufacture, test and launch this system for the Aegis hybrid rocket at the International Rocket Engineering Competition 2026, but unfortunately the ground systems were not completed in time.

## Avionics and Propulsion Testing

A huge part of my time on SOAR was taken up by testing. We often worked with an extremely small software team completing last minute testing of all hardware in ridculously short amounts of time. This time bringing up the hardware is where I gained a wealth of my knowledge in embedded systems. I read schematics, Altium pcb designs, used oscilloscopes, logic analyzers, multimeters, power supplies, and made modifications on board to fix issues and solve bugs.

Over the years I solved issues with sensors we used such as infrared sensors, pressure transducers, thermocouples and load cells, in these cases through system redesigns from first principles. These issues included spurious sensor noise, incorrect ADC references and resolution issues. 

I directly worked with the propulsion team during testing of the fill systems, rocket valves, static fires and full system tests. I worked with and diagnosed issues with electronics setups at our testing facilities where we used a NI DAQ along with labview. I worked through interesting issues such as signal leak through DAQ channels, creating testing programs in LabView and diagnosing sensor connection issues (shielding and otherwise) with the test setups. -->

## Overview

I started on the avionics software team, writing RTOS drivers such as our implementation of the FreeRTOS timer library. Alongside the software, I found myself spending more and more time on avionics testing and integration.

## Flight software

I joined the team in the middle of a refactor. My team lead, Chris, was moving us from the previous, simpler bare-metal system to an RTOS built on FreeRTOS in C++. I went on to write a range of software from RTOS timers to sensor drivers and higher level control features.

I developed a thread-safe publish–subscribe messaging system to decouple our system modules, which made the architecture much more maintainable. I also worked on implementations of a hierarchical state machine, designed primarily to perform instantaneous, safety-critical state transitions.

I wrote drivers to acquire data from flight-critical sensors such as pressure transducers, thermocouples and IMUs, and worked with communication protocols and message formats including I2C, SPI, UART, CAN, RS-485, Protocol Buffers and COBS encoding.

Over the years I wrote software for many boards on the rocket and ground systems, including the flight control board, the plumbing bay control boards and the fill control boards.

## Avionics integration and systems design

On my first hybrid rocket, Ouroboros, I worked within an existing architecture and learned what has to be planned for a safety-critical system to come together: software watchdogs, handling failed message transports, hardware fault detection, and manual overrides and aborts.

Using that knowledge, I led the avionics team through another redesign of the Ouroboros avionics, ending in a successful launch and a win at the 2024 Spaceport America Cup.

As a final hurrah, I designed a completely new architecture inspired by satellite buses and flight computers. I wanted an extremely modular avionics system that solved the pain points I had run into over the years. Previous SOAR designs were tightly coupled and hard to modify, which made last-minute requests from the propulsion team for tests and launches almost impossible to accommodate. Adding new sensors *should* be easy, but in our case it wasn't, and in a tightly coupled system every node is a potential single point of failure.

The new architecture connects every node (PCB) in the avionics bay and the ground systems over a common CAN bus. Daughter boards plug into a shared motherboard, like RAM sticks in a computer, so we can add capability by adding another sensor board, and debug far more efficiently: in a time-critical moment like competition, you just pull the faulty node and swap in a new one.

The mechanical side of this is covered in [Mechanical engineering page](/experience/soar/mechanical/).

We designed, manufactured, tested and launched this system on the Aegis hybrid rocket at the International Rocket Engineering Competition 2026, though the ground systems weren't finished in time.

## Sensors

Sensors sit right between the avionics and mechanical worlds. Getting good data out of them takes a first principles understanding of both the electronics and the physical system being measured. I carried out most of SOAR's sensor selection, calibration and testing, characterizing infrared sensors for automatic ignition detection, selecting thermocouples and pressure transducers and calibrating them for launches, and working on the load cells in our [Rocket Weigh System](/experience/soar/mechanical/#rocket-weigh-system).

<!-- On the avionics side, I developed a low-pass filter for the load cell readings to fix the drift we were seeing. -->

<!-- Often this process included solving problems f -->

Some of the problems I solved included inaccurate readings from pressure transducers and load cells, rf induced noise in thermocouples and drifting readings from our load cells. I will soon make a post on some on the issues we ran into and how we fixed them!

<!-- The hardest problem was our high-power radios inducing noise in the thermocouples. A thermocouple only produces tens of microvolts per degree, so any RF noise that couples into the circuit shows up directly as temperature error. We first tried simple fixes like shielding, but they didn't solve it, so I looked at the problem from first principles. Our thermocouples were grounded: the sensing junction is welded to the probe's metal sheath, so the RF noise carried by the body the probe was mounted in went straight into the measurement. I sourced ungrounded thermocouples instead, where the sensing element is electrically isolated from the sheath and no longer touches the body conducting the noise. Along with that, we replaced cheap alternatives like screw terminals with proper thermocouple connectors. Every joint between different metals in a thermocouple circuit acts as another small thermocouple, so the wrong connectors are an easy way to introduce errors. -->

<!-- For the first time in five years, SOAR had reliable thermocouple data in a high-noise competition environment. -->

## Avionics and propulsion testing

A huge part of my time on SOAR went into testing. With a very small software team, we often had to test all of the hardware in ridiculously short windows, and that hardware bring-up is where I learned most of what I know about embedded systems: reading schematics and Altium PCB layouts, using oscilloscopes, logic analysers, multimeters and power supplies, and reworking boards to fix hardware issues and bugs.

Over the years I solved problems with the sensors we used, including infrared sensors, pressure transducers, thermocouples and load cells, often by redesigning the system from first principles. The issues ranged from spurious sensor noise to incorrect ADC references and resolution problems.

I worked directly with the propulsion team during tests of the fill systems, rocket valves, static fires and full-system tests. At our test facilities, which used an NI DAQ with LabVIEW, I diagnosed electronics problems such as signal bleeding between DAQ channels and sensor connection faults (shielding and otherwise), and wrote test programs in LabVIEW.

Finally, testing systems in competitions, making fixes and designing workarounds is where I built the most resilience, because I had to do it quickly and well in high-stakes, high-pressure situations. At competitions I've dealt with failed sensors and valves, and had to redesign and implement new workarounds on the spot. This includes drilling through PCBs potted in resin to fix power issues!