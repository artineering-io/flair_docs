---
title: Sketch Lines
description: Rough, sketchy lines.
---

Rough lines can be customized in terms of number of sketch lines, intensity, sketchiness and color. Remember that the width of rough lines is shared with [clean lines](/maya/effects/lines/#line-width).

:::note
[Feature Noise](/maya/materials/flair-shader/#feature-noise) attribute must be enabled in the Flair material to activate the sketch line(s) offset.
:::

#### Sketch Lines
The number of sketch lines that will be drawn.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch.mp4" type="video/mp4" />
</video>
<figcaption>Cycling through None, One line and Two lines.</figcaption>
</figure>

#### Sketch Intensity

<span class="pill-link">Art-directable</span>

Opacity of the generated sketch line(s). A lower intensity will make the sketch lines more transparent.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-intensity.mp4" type="video/mp4" />
</video>
<figcaption>Sketch line intensity between 0 and 1.</figcaption>
</figure>

#### Sketchiness

<span class="pill-link">Art-directable</span>

Offset of the sketch line(s) in relation to the outline. Materials should have the `Feature Noise` attribute enabled for sketchiness to work.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-sketchiness.mp4" type="video/mp4" />
</video>
<figcaption>Sketchiness between 0 and 30.</figcaption>
</figure>

#### Sketchiness Max
Maximum possible offset the generated sketch line(s) may have after art-direction.

:::note
Set this attribute as low as needed to optimize performance.
:::

#### Sketchiness Depth Range 

<span class="new-label">New in Flair 1.2</span>
The depth range at which sketch lines are offset in the scene. These attributes work in the same way as the [Line Width Depth Range](/maya/effects/lines/#line-width-depth-range) and also consists of four (4) values that define the different distances from the camera to modify the _sketchiness_. From left to right: Close, Close Mid, Far Mid, Far.

Between the _Close Mid_ and _Far Mid_ distances, the global _Sketchiness_ that has been set will apply. Beyond these distances towards the _Close_ and _Far_ depths, the global _Sketchiness_ will be multiplied by the _Sketchiness Depth Factor_, which is defined below.

:::note
The distances are relative to the _World Scale_ global. For example, if the world scale is of _100_, a _1000_ Maya unit distance will be _10_ (1000/100). If the world scale is 1, a _1000_ Maya unit distance will be _1000_.
:::

#### Sketchiness Depth Factor
The factor to multiply the sketch line offsets, depending on the distance to the camera defined in the _Sketchiness Depth Range_. The first value is at _Close_ distance and the second value is at _Far_ distance. 

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketchiness-range-factor.mp4" type="video/mp4" />
</video>
<figcaption>Sketch offset changes according to the Sketchiness Depth Range and Sketchiness Depth Factor.</figcaption>
</figure>

:::note
You can set both of these values to 1.0 if you do not wish to modify the _Sketchiness_ along the depth.
:::

#### Sketchiness Frequency
Base frequency of the feature noise controlling the sketch offsets. A higher frequency will shorten the distance between the sketch line(s) peaks, whereas a lower frequency elongates the distance, resulting in smoother and longer waves. The frequency is directly linked to the global [World Scale](/maya/getting-started/globals/#world-scale) attribute.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-frequency.mp4" type="video/mp4" />
</video>
<figcaption>Sketch frequency between 0 and 10.</figcaption>
</figure>

#### Sketchiness Phase
Shifts the feature noise phase, creating new shapes of sketch line(s). Useful when you want a different sketchy deformation or want to vary the sketchiness on a frame-by-frame basis.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-phase.mp4" type="video/mp4" />
</video>
<figcaption>Sketch phase between 0 and 1.</figcaption>
</figure>

:::note
As the sketch line(s) is generated from 3D noise, make sure to toggle the `Animated` attribute in materials if they are animated/deformed so that the sketch line(s) is baked in place.
:::

#### Sketch Density
The density of the line, whereas a value of 1 equals the object's color. A higher density accumulates color making the line more saturated and darker. A lower density makes the line brighter.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-density.mp4" type="video/mp4" />
</video>
<figcaption>Sketch density between 0 and 3.</figcaption>
</figure>

:::note
To see the full effect, the [Sketch Coloration](#sketch-coloration) and [Sketch Light Response](#sketch-light-response) should be set to 0.
:::

#### Sketch Color
Defines a custom global color for the sketch line(s). The amount of sketch line(s) coloration can be adjusted with the _Sketch Coloration_ attribute below.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-color.mp4" type="video/mp4" />
</video>
<figcaption>Changing sketch line colors.</figcaption>
</figure>

#### Sketch Coloration

<span class="pill-link">Art-directable</span>

How much the sketch line(s) should be of the set _Sketch Color_. A negative art-directed coloration will bring the sketch line(s) color back to the albedo.

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-coloration.mp4" type="video/mp4" />
</video>
<figcaption>Sketch coloration between 0 and 1 at a sketch density of 1.</figcaption>
</figure>

#### Outsketch and Insketch Light Response

<span class="new-label">New in Flair 1.2</span>
The influence lighting will have over the color of the outsketch (silhouette) or insketch line(s).

<div class="d-flex">

<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/sketch-light-response.mp4" type="video/mp4" />
</video>
<figcaption>Outsketch and Insketch light response (-1...1).</figcaption>
</figure>
<figure>
<video autoplay loop muted playsinline>
<source src="/media/maya/effects/sketch-lines/outsketch-light-response.mp4" type="video/mp4" />
</video>
<figcaption>Outsketch light response (-1...1).</figcaption>
</figure>

</div>

We break down how to set up this example in the [Outline and Inline Light Response](/maya/styles/library/lines/#outline-and-inline-light-response).

:::note
You can also use sketch lines with sketch light response to make sketchy rim lights.
:::
