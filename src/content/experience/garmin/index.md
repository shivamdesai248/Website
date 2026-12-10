---
title: Embedded software at Garmin
org: Garmin
role: Embedded Software Engineer 1 · previously Software Engineering Intern
period: May 2024 – Present
summary: Firmware for wearables and sensors, from heart rate monitors and test frameworks as an intern to low level board bring up on the Sensor Core platform team.
order: 2
tags: [C++, Embedded protocols, Low level hardware bring-up, SPI / I²C / UART, GoogleTest]
cover: ./media/garmin-devices.jpg
coverOnPage: false  # source photos are small; card only
coverAlt: A Garmin HRM 600 heart-rate strap and the optical sensor on the back of a fēnix 7 Pro watch
# Product shots side by side at the top of the page
heroStrip:
  - image: ./media/hero-pedals.jpg
    alt: Garmin Rally XC 210 dual-sensing power meter pedals
  - image: ./media/hero-hrm600.jpg
    alt: Garmin HRM 600 heart rate monitor strap
  - image: ./media/hero-venu4.jpg
    alt: The back of a Garmin Venu 4 watch with its optical heart rate sensor lit green
stats:
  - { value: C++, label: Primary language }
  - { value: Sensor Core, label: Current team }
  - { value: '3', label: Teams worked with }
---

<!-- ## Full Time

After graduation, I joined the **Sensor Core platform** team full time. Our team develops a software platform that brings together low-level modules (HAL), the operating system and some higher level app features, so that product teams can integrate one common platform instead of modules developed by many teams across the world. During this time I have had the opportunity to work on a wide range of tasks, with some listed below.

- **Board bring-up.** Low-level bring-up of a new product board: schematic review, integrations of the SCP platform and integration and trouble shooting of communication protocol drivers (SPI, I²C, UART).
- **Firmware.** Primary development in C++ on the SCP platform.
- **AI-assisted workflows.** Researching and building AI-integrated engineering workflows, including agents and skills that automate repetitive parts of the job.

## AI

As the software industry shifts to primarily AI written code, how does this affect the embedded world? At Garmin, technologies are adopted at a safer and slower pace. By the time I had come back to full time work, my team did not have any adoption of AI technologies but you could see some uses here and there throughout the company.

While AI technologies are not yet in a place to completely replace embedded engineering due to the nature of problems involving hardware and software variables, they can still be extremely useful to automate necessary but tedious parts of the job. These are jobs that do not add value to ones learning experience and are not difficult, have a well defined procedure, and can be easily validated. 

Over the past few months I learned and studies the use of AI agents and how we could efficiently incorporate them into our daily workflows to improve my teams and our customers (Other internal product teams) experience. I developed tools (agents, skills, instructions) that could:

- root cause issues with CI pipelines
- generate integration instructions for SCP releases
- Perform pull ups of the SCP firmware package and autonomously apply integrations
- fix issues with our automated test framework
- read firmware logs to confirm device operation
- debug hardware using gdb

Using these tools we were able to take tasks that would take days such as pull ups to just 1 hour, completing them much quicker and cheaper.

### My conclusion on AI in my work (9 December)

As someone who gets great satisfaction from working on and solving engineering problems, I definitely cant see myself replacing all my work with it. Regardless this technology has come to stay. Since the dawn of humankind every great technology has only accelerated the rate of development. So instead of rejecting this technology we should embrace it and use it where it makes sense to accelerate our rate of development while staying well versed in our first principles as our roles move towards designers and problem solvers rather than just implementors.

## Internship

Drawing on experience from SOAR I had an incredibly smooth transition to embedded work in industry. Systems I worked on were built on the same RTOS and hardware principles with the only difference being that I now had to work on an in house build RTOS and HAL. During this time I was a part of 2 teams, the MultiSport Sensors team and the Optical Platform Technology team.

### MultiSport Sensors

- Developed and debugged embedded C++ drivers for the **HRM 200** and **HRM 600** heart-rate monitors, including API redesigns for usability and power savings.
- Brought automated testing into the HRM codebase with unit and integration tests in **GoogleTest**.
- Worked with software, electrical and technical services teams to debug legacy code and integrate speed and cadence algorithms.

### Optical Platform Technology

- Converted a legacy C codebase to a C++ architecture, and assisted in the design of an extensible **C++ biosensor driver framework** for next-generation biosensors.
- Worked on next-generation biosensor features and PPG drivers, plus mechanical end-of-life testing and data-collection watch interfaces.
- Built **FARM** (Fake AFE Register Map), a mocking framework that enabled end-to-end testing of analog front-end driver code without physical hardware.
- Implemented and debugged a new **C++ manufacturing test framework**, working with manufacturing teams to resolve production sensor noise and test failures. -->

## Full Time

After graduating, I joined the **Sensor Core Platform (SCP)** team full time. Our team builds a software platform that ties together low-level hardware modules (HAL), the operating system and higher-level app features, so product teams can integrate one common platform instead of modules developed by many teams around the world. I've had the chance to work on a wide range of tasks, including:

- **Board bring-up.** Low-level bring-up of a new product board: schematic review, integrating the SCP platform, and integrating and troubleshooting communication protocol drivers (SPI, I²C, UART).
- **Firmware.** Primary firmware development in C++ on the SCP platform.
- **AI-assisted workflows.** Researching and building AI-integrated engineering workflows, including agents and skills that automate repetitive parts of the job.

## AI

As the software industry shifts toward mostly AI-written code, what does that mean for the embedded world? Garmin adopts new technology at a safer, slower pace. When I returned full time, my team wasn't using AI tools at all, though you could see them being used here and there across the company.

AI isn't yet at a point where it can replace embedded engineering, since the problems involve both hardware and software variables. It can still be extremely useful for automating the necessary but tedious parts of the job: tasks that don't add to your learning, aren't difficult, follow a well-defined procedure and are easy to validate.

Over the past few months, I studied AI agents and how we could build them into our daily workflows to improve the experience for my team and our customers (other internal product teams). I developed agents, skills and instructions that:

- root-cause CI pipeline failures
- generate integration instructions for SCP releases
- perform pull-ups of SCP releases on product team code to apply integrations autonomously
- fix issues in our automated test framework
- read firmware logs to confirm device operation
- debug hardware using GDB

With these tools, tasks that used to take days, like pull-ups, now take about an hour, making them much faster and cheaper.

### My conclusion on AI in my work (9 December)

I get a lot of satisfaction from working through and solving engineering problems, so I can't see myself handing all of my work over to AI. Still, this technology is here to stay. Throughout history, every major technology has accelerated the pace of development. Rather than rejecting it, we should embrace it where it makes sense, while staying grounded in first principles as our roles shift from mainly implementers to mostly designers and problem solvers.

## Internship

My experience on SOAR made the transition to embedded work in industry incredibly smooth. The systems I worked on were built on the same RTOS and hardware principles. The main difference was working with an in-house RTOS and HAL. During my internship, I was part of two teams: MultiSport Sensors and Optical Platform Technology.

### MultiSport Sensors

- Developed and debugged embedded C++ drivers for the **HRM 200** and **HRM 600** heart-rate monitors, including API redesigns for usability and power savings.
- Introduced automated testing to the HRM codebase with unit and integration tests in **GoogleTest**.
- Worked with software, electrical and technical services teams to debug legacy code and integrate speed and cadence algorithms.

### Optical Platform Technology

- Converted a legacy C codebase to a C++ architecture and helped design an extensible **C++ biosensor driver framework** for next-generation biosensors.
- Worked on next-generation biosensor features and PPG drivers, as well as mechanical end-of-life testing and data-collection watch interfaces.
- Built **FARM** (Fake AFE Register Map), a mocking framework that enables end-to-end testing of analog front-end driver code without physical hardware.
- Implemented and debugged a new **C++ manufacturing test framework**, working with manufacturing teams to resolve sensor noise and test failures in production.