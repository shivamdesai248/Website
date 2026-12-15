---
title: AstroPulse Hall Effect Thruster
org: AstroPulse
role: Project Lead, Systems Engineer and Mechanical Designer
period: Sep 2025 – Apr 2026
summary: An electric propulsion thruster for satellites, designed, simulated, machined and assembled for our capstone at the University of Calgary.
order: 3
tags: [Electric propulsion, ANSYS Maxwell, SolidWorks, Thermal analysis, Machining, Vacuum testing]
# Home card image (coverOnPage: false keeps it off the page itself)
cover: ./media/astropulse-thruster-closeup.jpg
coverAlt: Blender cutaway render of the AstroPulse Hall Effect Thruster with its blue plasma plume
coverOnPage: false
# Photo shown first on the page
heroPhoto: ./media/team-gold-medal.jpg
heroAlt: The six-person AstroPulse team wearing their gold medals at the Schulich Engineering Design Fair
heroPosition: 50% 35%
stats:
  - { value: Gold, label: Capstone Design fair · multidisciplinary }
  - { value: 22 mN, label: Designed thrust }
  - { value: 1220 s, label: Designed Specific impulse }
  - { value: '$5,000+', label: Raised from sponsors }
documents:
  - title: Final Design Report
    file: documents/astropulse/astropulse-final-design-report.pdf
    description: The full 138-page capstone report, from propulsion method selection and Hall thruster theory through design development and validation.
gallery:
  - image: ./media/team-booth.jpg
    alt: The AstroPulse team at their booth, holding the thruster on its test stand
    caption: At the design fair booth with the thruster and test stand
  - image: ./media/astropulse-poster.jpg
    alt: AstroPulse capstone fair poster
    caption: The capstone fair poster
  - image: ./media/vacuum-chamber.png
    alt: Vacuum chamber in the physics department lab
    caption: The vacuum chamber used for testing
  - image: ./media/assembly.png
    alt: Thruster on its test stand with propellant lines, during assembly
    caption: Assembly of the propellant lines and test stand
  - image: ./media/thruster-cover-drawing.png
    alt: Engineering drawing of the stainless steel thruster cover for turning operations, with a section view, MAX and MIN tolerance callouts and an isometric view
    caption: My turning drawing for the thruster cover
    aspect: "3/2"
  - image: ./media/machined-parts.jpg
    alt: Machined stainless steel and 1018 steel thruster components laid out on a bench
    caption: Machined thruster components
  - image: ./media/lathe-turning.jpg
    alt: A part being turned on the lathe
    caption: Turning a part on the lathe
  - video: /videos/astropulse/milling.mp4
    alt: Face milling a steel plate on the mill
    aspect: "16/9"
    caption: Face milling on the mill
  # - image: ./media/waterjet-setup.jpg
  #   alt: Alumina ceramic stock set up on the waterjet cutter
  #   caption: Alumina ceramics on the waterjet
  - video: /videos/astropulse/waterjet-alumina.mp4
    alt: The waterjet cutting alumina ceramic parts
    aspect: "16/9"
    caption: Waterjet cutting the brittle alumina
  - video: /videos/astropulse/furnace.mp4
    alt: Opening the furnace door to load parts
    aspect: "16/9"
    caption: Annealing the 1018 steel core
  - image: ./media/magnet-ring.jpg
    alt: Ring of samarium cobalt magnets in their housing
    caption: The samarium cobalt magnet ring
  - image: ./media/magnetic-core-assembled.jpg
    alt: The assembled magnetic core with its magnet ring on a bench
    caption: The assembled magnetic core
  # - image: ./media/stainless-assembly.jpg
  #   alt: Machined stainless steel thruster parts assembled on a bench
  #   caption: Stainless steel parts fitted together
  - image: ./media/thruster-assembled.jpg
    alt: The assembled thruster on its aluminium extrusion mount
    caption: The assembled thruster
  - image: ./media/test-stand-feed-lines.jpg
    alt: The thruster on its test stand with the copper plate and propellant feed lines
    caption: Test stand with the propellant lines
  - image: ./media/chamber-install.jpg
    alt: A team member in a cleanroom suit beside the vacuum chamber with the test stand inside
    caption: Installing the test stand in the chamber
  - image: ./media/team-cleanroom.jpg
    alt: The team in cleanroom suits in the vacuum lab
    caption: The team with Dr. Burchill in the lab
---

AstroPulse was a project I conceptualized to provide the opportunity to learn something new, and push the limits of what was possible in the capstone time frame. We formed a team of 6 students across all the disciplines and various ranges of experience. Along the way we raised over $5,000 from sponsors, and AstroPulse won **gold medal in the multidisciplinary engineering category** at the Schulich Engineering Design Fair.
<!-- 
Because I came up with the idea and did the early research, I ended up owning the physics and the system design: setting the requirements for every subsystem and guiding how they fit together. -->

## How a Hall thruster works

A Hall effect thruster uses electric and magnetic fields instead of combustion. A radial magnetic field across an annular channel traps electrons from a cathode in a circular drift. Those trapped electrons collide with propellant atoms (argon, in our case) and ionise them, and an anode at a few hundred volts accelerates the ions out of the channel at around 30 km/s. That makes Hall thrusters far more efficient with propellant than chemical rockets, which is why they're used for orbit raising, station keeping and deorbiting.

## Concept and scaling

With Andrew, I researched existing Hall thruster designs and made the major architecture decisions, picked to meet the requirements of our project. The thruster would feature a centre mounted cathode, and permanent magnets instead of electromagnetic coils, for a lower-power, more efficient thruster.

I then scaled the design from the SPT-100, a well-characterised flight thruster, to fit our power and size budget. To do this, I used scaling laws from research papers and from *Fundamentals of Electric Propulsion: Ion and Hall Thrusters by Goebel and Katz*, one of the most widely used textbooks in the field. That set the baseline every subsystem was designed to:

| Parameter | SPT-100 | AstroPulse I |
|---|---|---|
| Discharge power | 900 W | 450 W |
| Channel diameter | 100 mm | 70 mm |
| Channel length | 40 mm | 28.3 mm |
| Magnetic field | 250 G | 353 G |
| Thrust | 44.3 mN | 22 mN |
| Specific impulse | 1220 s | 1220 s |

![Cutaway of the final AstroPulse concept with labelled subsystems](./media/concept-labelled.png "The initial concept I made not knowing much about HETs. As you will see the design changed and matured quite a bit. {width=85%}")

## Magnetic circuit

The magnetic circuit traps electrons near the exit plane to ionize the propellant. I owned it from start to finish, covering the research, concept, design iterations in ANSYS Maxwell, procurement, manufacturing and testing. The final design uses a 1018 steel core to guide the fields from a ring of square samarium cobalt magnets, with its perpendicular field strength peaking at the exit plane, and shielding rings to help keep the field near zero at the anode.

<!-- The magnetic field is what makes a Hall thruster work, and it was my main subsystem: research, concept, design iterations in ANSYS Maxwell, procurement, manufacturing and testing. The final design uses a 1018 steel core to steer the field from a ring of samarium cobalt magnets, peaking at the exit plane, with shielding rings to keep the field near zero at the anode. -->

![Render and cross-section of the final magnetic core](./media/magnetic-core-labelled.png "Final magnetic core. A ring of samarium cobalt magnets in a 1018 steel core. {width=80%}")

![Ansys Maxwell vector plot of the magnetic field through a cross-section of the final core](./media/maxwell-field-vectors.png "Ansys Maxwell field vectors through the final core")

I validated it by mounting the core on a milling machine and stepping a gauss meter probe along the channel. The measured peak was **335.2 G against a simulated 338.8 G**, about 1% apart.

![Gauss meter probe in the thruster channel on a milling machine](./media/gauss-meter.jpg "Mapping the field with a gauss meter, using the mill as a positioning stage {width=65%}")

![Simulated and measured field strength along the channel](./media/field-sim-vs-measured.png "Simulated (black) vs measured (green) field along the channel {width=80%}")

## Channel walls, anode injector and cover

With the magnetics done, I took on the remaining thruster components to keep the project on schedule, the channel walls design, the anode injector (which distributes propellant into the channel while charged to a high voltage), and the thruster cover that holds the assembly together.

![Render of the anode injector ring and its propellant tubes](./media/anode-injector.png "Anode injector {width=40%}")

<!-- ![Anode injector ring showing its internal flow channel](./media/anode-injector-channel.png "Anode injector internal flow channel {width=70%}") -->

## Integration and thermal design

I integrated every thruster component in SolidWorks and used the full assembly to review the design and fix integration issues. After researching typical Hall thruster operating temperatures, I built a system level heat transfer model in SolidWorks. Andrew and Zach Scott turned the results into a thermal expansion spreadsheet, which Andrew and I used to set clearances and tolerances for manufacturing.

![Cutaway render of the fully integrated thruster](./media/integration-render.png "The integrated thruster assembly {width=70%}")

![Heat transfer simulation showing temperatures across the thruster](./media/heat-transfer.png "System level heat transfer results. While the scale stops at 400C the actual max temps are much higher. {width=55%}")

## Propellant feed system

Having worked on similar systems at SOAR, I laid out the piping and instrumentation diagram for the argon feed. Gavin completed the CAD and sourcing, and together we assembled the plumbing and leak tested it.

![Diagram of the propellant feed system from tank to thruster](./media/propellant-feed.png "Propellant feed system")

![Propellant feed hardware laid out on a bench](./media/feedline-hardware.png "Feed system hardware outside the chamber")

## Test stand

Finally, I designed the static test stand to hold the thruster steady in the vacuum chamber for initial testing and meet vacuum requirements.

![Render of the thruster on its static test stand](./media/test-stand-render.png "Static test stand design {width=78%}")

![The thruster on its test stand inside the vacuum chamber](./media/test-stand-chamber.png "The test stand installed in the chamber {width=78%}")

## Manufacturing and assembly

With Andrew, Zach Scott and Gavin, we machined every thruster component in house. My parts were the **stainless steel** and **1018 steel** components and **waterjet cut alumina ceramics**. I then assembled the magnetic circuit, propellant system, thruster and test stand with Andrew and Gavin.

![Timelapse of the thruster being assembled on a bench](/videos/astropulse/thruster-assembly-timelapse.mp4#loop "Timelapse of the thruster assembly{width=45%}")

## Vacuum testing

The final stage was vacuum testing with [Dr. Burchill](https://www.ucalgary.ca/aerospace/burchill) at the Department of Physics, working with their vacuum chamber, cryopumps and interfacing systems. I wrote our test procedures for review, sourced the power supplies we needed, and worked on setup, troubleshooting and testing.

![The tungsten cathode glowing inside the vacuum chamber](./media/vacuum-test.jpg "The thruster in vacuum, with a heated tungsten wire to act as a cathode {width=78%}")

## The rest of the system

AstroPulse was a team effort across disciplines. Teammates designed the hollow cathode, the power electronics and an orbital mechanics simulator for software and hardware-in-the-loop testing.

<!-- **Team:** Shivam Desai, Andrew Gonsalves, Gavin Angstadt, Zach Scott, Zachariah Blair and Gurnoor Gill. -->

## Conclusion

AstroPulse set out to lay a design and simulation foundation for an electric propulsion thruster, and it went further than that. We ended with a machined, assembled thruster sitting on its test stand in a vacuum chamber. Along the way the team designed the thruster architecture, magnetic circuit, cathode, propellant feed system, power electronics and control software, and kept the whole thruster to about **CAD 2,500**.

We didn't reach ignition. The hollow cathode couldn't be tested in time, so we used a heated tungsten wire as a temporary electron source. At 10⁻⁴ torr our power supply topped out at 148 W into the wire, short of the roughly 169 W it needed to emit electrons, so no current reached the anode. The magnetic circuit, and the assembly were validated, but the cathode, thrust, specific impulse and power draw still need to be proven by testing.

We also missed some of the requirements we set at the start. The assembly came in at about 4.4 kg against a 3 kg limit, and at 14 cm across it doesn't fit the 10 cm cross-section of a 3U CubeSat. While it may have been tough to meet the size constraint, the design lacked any kind of mass optimization, which would have been carried out in future design revisions.

The next steps are validating the cathode and the power processing unit in vacuum, then firing the fully integrated thruster. In parallel, the thrust stand needs to be finished (we explored torsional balance and pendulum stand concepts) so hardware-in-the-loop testing can show whether the thruster is ready for orbit maintenance, deorbiting and collision avoidance.