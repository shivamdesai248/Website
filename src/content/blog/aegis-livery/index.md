---
title: "From Figma to the launch rail"
description: "A livery for SOAR's Aegis rocket. A mythology inspired wreath drawn in Figma, rough prototypes in Blender, and decals going on at competition."
date: 2026-11-23
tags: [design, Figma, Blender, SOAR]
experience: soar
cover: ./media/cover.jpg
coverAlt: "Aegis lying on the launch rail in the desert, with team members standing around it and flags behind"
documents:
  - title: Aegis team poster
    file: documents/aegis/aegis-team-707-poster.pdf
    description: The Team 707 poster session board covering the rocket, its motor, avionics, air brakes, payload and ground systems.
draft: false
---

Aegis was SOAR's Team 707 hybrid rocket, built as a test bed for a future 100,000 ft hybrid and aimed at 10,000 ft. Its livery was a last minute assignment, but it mattered to me that we showed up with a good looking rocket. This is how a quick design went from a vector in Figma, through some rough prototypes in Blender, to decals going on at competition. 

As a bonus, I wanted to solve another problem. Decaling previous rockets was extremely tedious and took a long time, because each piece of the design went on separately. For Aegis, I wanted to cut the vinyl as one larger sheet and apply it to the rocket in one go.

## The idea

The design was inspired by the wreaths of classical mythology, gold leaves winding up a white body, around the **AEGIS** wordmark and the team motto *Principia Vincunt Omnia* (roughly "principles conquer all"). Around that sit the Alberta coat of arms, the SOAR and University of Calgary marks, a gold maple leaf nose cone and a column of sponsor logos.

My original plan was more ambitious. I wanted to lay the wreath pattern out and paint over it, so the composite body tubes would show through the design. With last minute constraints, the paint shop only had time for one solid base coat, so the wreath went on as decals over white instead. Something to keep in mind for future designs.

## Figma

A decal for a tube is a flat rectangle. One side is the tube's circumference, the other is the length of that section. So in Figma every section of the airframe became its own panel, sized to the real part, all the way from the fin can to the nose cone.

![The eight Aegis decal panels laid end to end on a grey sheet, from the fin can on the left to the nose cone on the right](./media/decal-panels.png "The final panels end to end, roughly fin can (left) to nose cone (right)")

The wreath itself is simple. It's one vector, with some careful shading in Figma to give the gold a soft glow. I then duplicated that same design across the panels and edited each copy by hand, so the vines blend from one section into the next and the whole thing has a bit more character than a repeated pattern.

![Three columns of decal panels in Figma: an early layout, a colour-blocked map of the sections, and the final panels](./media/figma-panels.png "An early layout, a colour-blocked map of the sections, and the final panels {width=55%}")

<!-- The Figma file became a running board for everything visual on Aegis: livery versions, rocket renders and several rounds of the team poster.

![A zoomed-out Figma board with livery strips, renders and many versions of the Aegis poster](./media/figma-board.png "The working Figma board: livery versions on the left, poster iterations on the right") -->

## Blender

The Blender prototypes were rough, and harder than they should have been. The rocket model came over from SolidWorks as a STEP file, and the mesh it generated broke every surface into long, thin triangles. Mapping a flat decal onto a tube means laying the tube's surface out flat in Blender's UV editor, and with that mesh the "unrolled" surface was a mess of slivers that didn't line up with the artwork.

![Blender's UV editor beside the 3D view: the avionics bay decal on the left with the tube's surface laid over it as dozens of thin orange slivers, and the rocket on the right with that section highlighted](./media/blender-uv-avionics.png "UV editing the avionics bay. The STEP mesh unrolls into thin triangular slivers")

![Blender's UV editor showing the recovery section's triangulated mesh laid over the AEGIS decal, with the section highlighted near the nose of the rocket](./media/blender-uv-recovery.png "The recovery section. The same triangulated mesh over the AEGIS decal")

In comparison, SolidWorks, which I used to render with, can wrap a picture straight onto a surface like a tube. In Blender each section had to be coaxed into place by hand. Unfortunately, in the latest release of SolidWorks at the decals feature was broken. I quickly learnt how to do this in Blender and generate some rough prototypes. While they were not perfect, the renders were enough to show the plan in a realish manner.

<!-- ![Four renders of Aegis stacked from top to bottom: a dark composite and brass look, a bare white rocket with a polished pressure vessel, a plain white base coat, and the first full set of decals](./media/render-iterations.png "Top to bottom: the raw composite look, raw pressure vessel, white base coat, first decals") -->

The first full set of decals, from both sides:

![Render of Aegis from the front with the gold vines, sponsor logos, AEGIS wordmark, Alberta crest, SOAR logo and maple-leaf nose cone](./media/render-final-front.png "Front")

![Render of Aegis from the back, showing the vines continuing around the body and the University of Calgary crest](./media/render-final-back.png "Back")

![Close-up render of the forward section: the end of the AEGIS wordmark, a gold band, the Alberta crest, the SOAR logo and the maple-leaf nose cone](./media/render-nose-detail.png "The forward section up close")

## Real life

### Applying the decals

From here my friend and team captain, Andrew, took over the decals. With his work and the whole team's help, they went on at competition, section by section, in the team trailer and across a hotel desk, with every flat surface covered in tools. As planned, the decals were cut as large sheets and applied in one go. Unfortunately, weeding (peeling away the excess vinyl around the design) was still time consuming and difficult.

![A team member leaning over the polished pressure vessel, pressing a gold vine decal into place](./media/apply-pressure-vessel.jpg "Vines going onto the pressure vessel") ![A team member peeling a decal sheet beside a finished section with the AEGIS wordmark](./media/apply-wordmark.jpg "Peeling the next sheet beside the wordmark")

![Peeling the transfer tape off the sponsor decal on the polished body tube, revealing the University of Calgary, Ansys, Altium and Siemens logos](/videos/aegis/aegis-decal-peel.mp4#loop "Peeling back the transfer tape on the sponsor section in one go{width=45%}")

![Hands smoothing a large clear decal sheet with gold vines onto a white body tube](./media/apply-decal-sheet.jpg "Smoothing a sheet down") ![A finished section with gold vines in the foreground while team members keep working behind it](./media/vines-in-trailer.jpg "A finished section, with work carrying on behind")

![Close-up of the nose cone decals: University of Calgary, 707 and the SOAR logo](./media/decals-nose.jpg "Nose cone and recovery section") ![Close-up of the AEGIS wordmark and motto with gold vines on the white body tube](./media/decals-wordmark.jpg "The wordmark and motto")

<!-- ![The finished Aegis lying across a hotel desk at night, copper nose tip in the foreground and the decals running down the body](./media/finished-on-desk.jpg "Finished, the night before launch {width=60%}") -->

![The finished Aegis laid out on stands at the competition hall, the full livery visible from fins to nose cone, with the team poster beside it](./media/full-decal-hall.jpg "The full livery, end to end, at the competition hall")

### On the field

![The team carrying Aegis on their shoulders across a parking lot](/videos/aegis/aegis-carry.mp4#loop "Carrying Aegis out")

![Aegis's nose cone and SOAR logo against a cloudy sky](./media/nose-against-sky.jpg "Nose cone against the sky") ![The upper half of Aegis held upright against blue sky and clouds, showing the SOAR logo, gold vines and AEGIS wordmark](./media/livery-against-sky.jpg "The full livery in daylight")

![A slow pan up the sponsor section of Aegis, held by two team members](/videos/aegis/aegis-sponsors.mp4#loop "The sponsor section up close")

### On the rail

![Aegis lying horizontally on the launch rail in the desert while team members prepare it](./media/on-the-rail.jpg "Loading Aegis onto the rail")

![Aegis standing on the rail with the tower's insulated panels swung open, showing the whole rocket from fins to nose cone](./media/rail-insulation-open.jpg "Insulation open, the whole rocket on the rail {width=60%}")

## The Cherry on Top

I think the most rewarding moment of this design experience was having a SpaceX engineer come over an tell us it was the best looking rocket there!

<!-- ## The poster

The same visual language carried over to the team's poster: dark background, red accents from the SOAR mark, and a cutaway of the full rocket labelled by subsystem, with a panel for each major system underneath.

![The Aegis Team 707 poster: a cutaway of the rocket labelled by subsystem, with panels on the joints, filament-wound tubes, air brakes, payload, motor, ground systems and avionics](./media/poster.jpg "The Team 707 poster") -->

<!-- Idea for a closing section: what you'd do differently next time, e.g. planning the paint around the composite reveal earlier, or exporting the model with clean UVs instead of a triangulated STEP mesh. -->
