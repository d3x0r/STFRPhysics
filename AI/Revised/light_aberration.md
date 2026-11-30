# The Homogeneous Propagation Framework: Light Aberration

## Why it happens, how it is applied at both ends, and what an observer actually sees

**James Buckeyne**  
Independent Research  
Fernandina Beach, FL 32034; United States  
Email: d3ck0r@gmail.com  
ORCID iD: 0009-0004-2865-6447  

*Companion papers:* *Homogeneous Light Propagation Framework* (DOI: 10.5281/zenodo.18997960); *The Homogeneous Propagation Framework: A Comparative Overview* (DOI: 10.5281/zenodo.19316374); *A Normalized Sidereal Pulsar-Timing Test for Longitudinal Delay Nulls and Aberrated Source Heading* (unpublished companion manuscript).

## Abstract

Light aberration is usually introduced as a reception-side correction: a moving telescope must be tilted forward to catch starlight. In the homogeneous propagation framework it is something more basic. It is the endpoint-local directional update that any material system moving through the propagation layer applies to a propagation line, and it is applied at *both* ends of a signal, at emission and at reception. This paper collects the aberration material that is scattered across the propagation paper, its appendices, the comparative overview, and the pulsar-timing proposal, and states it in one place. The "why" is shown to follow from the native propagation condition together with the receiver's own realized geometry: the classical rain-on-a-moving-window construction, measured with the receiver's contracted longitudinal ruler, gives the exact relativistic aberration relation without any further assumption. The "how" is traced to the behaviour of bound matter in the layer: the field of an atom or cavity is laid down by propagation at $C$, so the part of its own cloud that it treats as lateral sits behind its nucleus in the layer, and reception and emission through that lagged surface are the two halves of aberration. The rule that results is stated as an oriented rotation of the propagation direction about the axis $\hat v\times\hat n$, which preserves side-of-line information that the scalar inverse-cosine form loses, together with its two-dimensional signed reduction and its inverse. The "what" is then shown with interactive demonstrations: a two-dimensional observed-space grid, a moving Michelson interferometer, a laterally moving star, a three-dimensional voxel world viewed simultaneously through an orthographic and a perspective camera, and a moving resonant cavity in which the angle-dependent wall-strike times are aberration seen from inside. The last of these makes the central interpretive point visible. In an orthographic view the combined effects of propagation delay, contraction, and aberration warp the scene dramatically. In a perspective view from the same pose, with the same velocity, nothing appears to happen at all. That visual null is the Michelson-Morley null stated for the eye, and it is also why aberration is irrelevant for most of the remaining series, where the objects of analysis are expanding spheres and point sources.

**Keywords:** light aberration, emission-side aberration, homogeneous propagation, staged signal pipeline, Michelson-Morley, perspective projection, endpoint-local rotation

## 1. Introduction

Bradley's 1729 observation that stellar positions trace small annual ellipses was explained at once by the finite speed of light and the motion of the Earth: the telescope must lean into its own motion. That explanation has survived every later reformulation, and the relativistic form of the angle relation is standard [1, 7]. What has remained one-sided in nearly all treatments is the *location* of the effect. Aberration is described as something a receiver does. Emitters are not described as doing anything.

The homogeneous propagation framework cannot take that view. In the framework, a signal is transported through a single-speed propagation layer, and material systems are constituted from that same layer. A laser mounted across a moving spacecraft, firing perpendicular to the hull, either reaches the far wall at the same spot every time or it does not. If the emitted direction were fixed by the laser's rest geometry and the beam then propagated in the layer, the spot on the far wall would sit behind the laser's axis by an offset proportional to the ship's speed through the layer: the beam crosses the hull at $C$ while the wall moves on at $v$, so the spot lands a distance $\eta$ times the hull width aft of the mark. The offset is a function of the speed, not of elapsed time; it would be fixed for a steady velocity and would change only when the velocity changed. Since no such drift is observed in any co-moving apparatus, the emission direction must already carry the forward adjustment. The same statement, applied to the beam splitter and mirrors of an interferometer, is what produces the null result in Appendix C of the propagation paper [1]. Aberration is therefore endpoint-local, and it is applied at both endpoints [2, Appendix A].

The purpose of the present paper is expository rather than new. The pieces exist in the propagation paper (§7 and Appendices B, C), in the comparative overview (Appendix A), and in the pulsar-timing proposal (§4). They are gathered here, the "why" is stated in propagation-first terms, the "how" is given as the behaviour of the lagged cloud of a bound system, the rule is written out in the form used by the simulation code, and the "what" is shown with annotated screenshots of the demonstration programs that were built while the framework was being worked out. Section 6 then explains why aberration can be set aside for the rest of the series.

## 2. Why: the propagation condition plus the receiver's own geometry

### 2.1 The native condition

The propagation paper begins from the native one-way condition: a signal leaving a source point at time $t_e$ reaches a receiver at the time $t_o$ that satisfies

$$
\bigl\|\vec x_{\mathrm{recv}}(t_o)-\vec x_{\mathrm{src}}(t_e)\bigr\| = c\,(t_o-t_e).
\tag{2.1}
$$

Nothing in this condition refers to the velocity of either endpoint. The propagation line is the straight segment from where the source *was* to where the receiver *will be*. Both endpoints move during the interval, so the line is in general not along the instantaneous separation at either moment. That is the entire geometric content of aberration. Everything else is bookkeeping about how the endpoint measures that line.

### 2.2 The classical construction

Let the propagation line arrive at a receiver along unit direction $\hat n$, so the wavefront normal moves with velocity $c\,\hat n$ in the layer. Let the receiver move with velocity $\vec v=v\hat v$. Relative to the receiver, the arriving front has velocity $c\hat n-\vec v$. Choose $\hat v$ as the $x$-axis and let $\theta$ be the angle between the *source direction* $-\hat n$ and $\hat v$. The relative velocity of the front seen by the receiver then has longitudinal and transverse components

$$
u_\parallel = c\cos\theta + v,\qquad u_\perp = c\sin\theta ,
$$

where "longitudinal" is measured toward the source. This is the rain-on-a-moving-window argument. A receiver that measured both components with rest rulers would assign the source the direction

$$
\tan\theta'_{\mathrm{gal}} = \frac{\sin\theta}{\cos\theta+\beta},\qquad \beta=\frac{v}{c}.
\tag{2.2}
$$

This is Bradley's relation. It is not the relativistic one.

### 2.3 The receiver's realized ruler

The propagation paper recovers, from the two-way interaction cost of a moving material system, that the system's longitudinal extent is normalized by

$$
\lambda(\beta)=\sqrt{1-\beta^2}
$$

while its transverse extent is unchanged [1, §4]. A receiver therefore measures a longitudinal component of any geometric vector as larger by $1/\lambda=\gamma$ than the layer-level value, because its own longitudinal ruler is shorter. Applying that normalization to the longitudinal component of (2.2) only,

$$
\tan\theta' = \frac{\sin\theta}{\gamma\,(\cos\theta+\beta)} ,
\tag{2.3}
$$

which is algebraically identical to the standard relativistic aberration relation

$$
\cos\theta' = \frac{\cos\theta+\beta}{1+\beta\cos\theta}.
\tag{2.4}
$$

Here $\theta$ is measured from the velocity axis to the *source* direction, so the shift is toward $\hat v$. The propagation paper and the pulsar proposal measure $\theta$ along the *propagation* direction instead, which replaces $\theta$ by $\pi-\theta$ and writes the same relation as $\cos\theta'=(\cos\theta-\beta)/(1-\beta\cos\theta)$; §5 uses that convention.

Two remarks follow. First, no timing factor enters. Aberration is a ratio of lengths, so the receiver's realized clock rate $\gamma(v)$ cancels; the direction update and the timing update are separate stages of the signal pipeline, as §7.1 of the propagation paper states them. Second, the relativistic form is not an additional postulate here. It is the Bradley construction performed by a receiver whose rulers are the recovered rulers of a moving material system.

### 2.4 The same construction at emission

Run the argument in the other direction. A source wishes to deliver a signal to a point fixed in its own co-moving frame, say a mirror at frame-fixed offset $\vec r$. The mirror will have moved by the time the signal arrives, so the signal must be launched along the line from the source event to the mirror's *future* position. The direction of that line, measured by the source with its own contracted ruler, is again (2.3) with the source's velocity in place of the receiver's. This is the emission-side forward aberration $\mathcal A_E$ of Appendix B of the propagation paper, and it is the same formula as the reception-side $\mathcal A_R$ because it is the same construction. The only difference is which endpoint is "local".

Figure 2 shows the construction as it is actually used in the moving-interferometer simulation. The apparatus drifts to the right at $0.4c$. The beam toward the upper mirror is launched leaning forward, and the two-way coordinate path lengths along the drifting arm and the transverse arm come out equal, at $2/\sqrt{1-\beta^2}=2.182$ in units of the arm length. That equality is the null fringe shift.

![Figure 2. Moving interferometer with emission-side aberration](fig/aberration/interferometer4-v0.4-annotated.png)

*Figure 2. A Michelson interferometer drifting to the right at $0.4c$ (demo: `math/indexInterferometer4.html`). The beam toward the transverse mirror is launched along the forward-aberrated direction so that it meets the mirror where the mirror will be. The two-way path lengths reported by the simulation are equal for both arms, which is the null result. Arm lengths are contracted by $\lambda(\beta)$ and segment lengths are solved from the native condition (2.1), as in Appendix C of [1].*

### 2.5 Mechanism: the lagged cloud

Sections 2.2 and 2.3 derive the relation, and §2.4 shows that a co-moving apparatus requires it. Neither says what physically turns the wavefront. The answer is that nothing turns the light. A free pulse goes straight through the layer at $C$. What is displaced is the *surface the light leaves from and arrives at*, and that surface is not where the emitting or receiving system's own bookkeeping says it is.

A bound system, an atom with its cloud of excitation about the nucleus or a resonator with its standing field, maintains its configuration by propagation through the layer at $C$. Every element of the cloud is where it is because of signals that left the nucleus a retarded time ago. For a system moving at $v$, the element the system treats as lateral, at felt angle $90°$ from its direction of motion, was laid down when the nucleus was a distance $\beta r$ behind its present position. In the layer that element sits behind the nucleus (Figure 1). The system does not know this. Its only notion of "lateral" is that element.

![Figure 1. The lagged cloud of a moving bound system](fig/aberration/lagged-cloud-sketch.png)

*Figure 1. (A) In the atom's own terms the cloud is round, a lateral element is at $90°$, and light that arrives at it or leaves it is lateral. (B) In the layer, with the atom moving to the right at $0.6c$, the same element was laid down when the nucleus was at the hollow circle, and now sits behind the present nucleus. Light that the atom feels as lateral arrives at that element from behind, and light the atom emits laterally leaves that element and reaches the lateral point of the future nucleus along a forward-tilted line. The cloud is contracted along $v$ by $\sqrt{1-\beta^2}$; that contraction is the ruler of §2.3.*

Two consequences follow with no further rule:

- **Reception.** A wave from behind strikes the swept-back lateral element. The system registers a $90°$ hit, because that element *is* its $90°$. The layer-frame direction is from behind; the felt direction is lateral. That is receiver-side aberration, and it is why the pulsar heading in §5 leans forward by $\beta$ while the delay null does not.
- **Emission.** A felt-lateral emission is sourced from the same swept-back element. The front develops from a point behind the nucleus while the nucleus moves on, so the line from that element to the lateral point of the nucleus at arrival is tilted forward in the layer. That is emitter-side aberration. Reflection from a wall is absorption and re-emission by the wall's own cloud, so a wall applies both halves.

The "light has inertia" objection, that the forward tilt looks as if the photon inherited the emitter's velocity, is answered by this picture. No velocity is added. The light's speed is exactly $C$ and its path is straight. The tilt is the difference between where the emitting element was built and where the nucleus is now, and that difference is bounded because the element was built by a signal that itself moved at $C$. The deflection has the direction an inertial deflection would have, and it is limited to $C$ for the same reason the cloud is.

#### 2.5.1 Where the cosine relation comes from

The retarded geometry alone gives the rain construction of §2.2. An element at retarded direction $\hat n$ and distance $r$ from the nucleus has present offset $r(\hat n-\vec\beta)$, so the present direction $\theta$ of a retarded direction $\theta_r$ satisfies

$$\tan\theta=\frac{\sin\theta_r}{\cos\theta_r-\beta}, \tag{2.6}$$

which is Bradley's form (2.2) with the sign appropriate to the present-to-retarded map. It is not yet the exact relation. The exact relation (2.4) needs the longitudinal component measured with the contracted ruler, and in the cloud picture the ruler is the cloud: the cloud is contracted along $v$ by $\sqrt{1-\beta^2}$ because the round trips that maintain it cost more longitudinally than transversely [1, §4–5]. So the two steps of §2.2 and §2.3 are the two facts about the cloud. Step one is that it is lagged; step two is that it is contracted. The derivation was the mechanism all along; it only lacked the statement that the thing holding the ruler is the electron cloud.

#### 2.5.2 Beaming and the round-trip balance

The same mechanism, run twice per round trip inside a closed system, produces relativistic beaming. Figure 8 in §4.6 shows a pulse emitted from the centre of a moving cavity at three speeds. The outbound rays are uniform in the layer. The rear wall advances on the pulse, so a wide range of emission angles strikes it within a short arc and a short time, and re-emission from that arc tilts every one of them forward. A wide cone in, a narrow cone out. The front wall recedes, so the strikes there are spread over a long arc and a long time, and re-emission tilts them back. A narrow cone in, a wide cone out. On arrival at the centre the receiver-side rotation undoes whatever the layer-frame cone is, which is why the cavity-frame picture stays isotropic (Figure 7B, lower) while the layer-frame picture alternates between forward-beamed and backward-spread once per round trip.

The felt-lateral direction of the cavity appears in the layer at $\arccos\beta$ from forward, so the forward bundle narrows as the cavity contracts:

| $\beta$ | $\sqrt{1-\beta^2}$ | layer angle of the felt-lateral ray |
|---|---|---|
| 0.3 | 0.954 | 72.5° |
| 0.75 | 0.661 | 41.4° |
| 0.9 | 0.436 | 25.8° |

The alternation is also a momentum statement. In the layer the forward hemisphere receives a fraction $(1+\beta)/2$ of the quanta and more than that fraction of the energy, and the backward hemisphere receives the rest (Appendix B). The momentum the radiation carries is exactly $\beta/C$ times its energy, which is the momentum of the mass-equivalent that left the cavity, so emission does not change the cavity's velocity. For a closed cavity every forward-beamed quantum is reabsorbed by a receding front wall and every backward-spread quantum by an advancing rear wall, and absorption returns the same energy and momentum, so the two halves of the round trip cancel. That cancellation is the condition for a bound system to move uniformly with no self-force; it is the field in opposition to itself, balanced. If the contraction were other than $\sqrt{1-\beta^2}$ the cones would not match the walls and the cavity would push on itself, which is the mechanical form of the interferometer fringe shift of §2.4. The beaming is a property of the moving cloud, not of free light: a free pulse goes straight, and the narrowing is entirely in where the re-emitting surface was when the pulse left it.

## 3. The rule: aberration as an oriented rotation

### 3.1 Why the scalar form is not enough

Equation (2.4) returns a cosine. Inverting it through $\arccos$ returns a principal angle in $[0,\pi]$ and discards which side of the velocity axis the source lies on. For a single star and a single telescope that is harmless, because the plane containing $\hat v$ and $\hat n$ is obvious and the shift is always toward $\hat v$. In a simulation that applies aberration at every emission and reception event of a bouncing beam, in two or three dimensions, with velocities in arbitrary directions, the lost sign produces beams that bend the wrong way.

### 3.2 The rotation rule

The fix is to treat aberration as a rotation of the propagation direction, with the rotation axis supplied by a cross product. Let $\hat n$ be the direction to be updated and $\hat v$ the local velocity direction. Then

$$
\cos\theta = \hat n\cdot\hat v,\qquad
\theta' = \arccos\!\left(\frac{\cos\theta+\beta}{1+\beta\cos\theta}\right),\qquad
\Delta\theta=\theta-\theta',
\tag{3.1}
$$

$$
\hat a=\frac{\hat n\times\hat v}{\|\hat n\times\hat v\|},\qquad
\hat n' = \mathcal R(\hat a,\Delta\theta)\,\hat n .
\tag{3.2}
$$

The dot product supplies the magnitude; the cross product supplies the axis and therefore the side. If the source crosses to the other side of the velocity axis, the axis reverses and the rotation sense reverses with it. No branch logic is needed. The collinear cases $\hat n\parallel\pm\hat v$ have zero cross product, and there the update is correctly the identity: light arriving from dead ahead or dead astern is not deflected.

This is exactly the function used in the demonstration code. In the shared utility module the position of a seen point $\vec X$, relative to the observer at $\vec X_o$ moving with $\vec V$, is rotated about $(\vec X-\vec X_o)\times\vec V$ through the angle (3.1) and returned as a new position at the same distance. Aberration changes the direction only, never the distance. The same code is compiled into the vertex shader of the three-dimensional demonstration in §4.4, so that every vertex of the world is rotated about the observer before projection.

### 3.3 Planar reduction and the sign function

In two dimensions the axis can only be $\pm\hat z$, so (3.2) reduces to a signed angle,

$$
s=\mathrm{sgn}\bigl[\hat z\cdot(\hat n\times\hat v)\bigr],\qquad
\Delta\theta_{2D}=s\,\bigl(\theta-\theta'\bigr).
\tag{3.3}
$$

The earlier planar simulators implemented the same sign with a modular test on the angle between the transmission direction and the drift direction, written as $A_{\mathrm{mod}}$ in Appendix B.4 of [1]. The two are equivalent; (3.3) is the clearer statement.

### 3.4 The inverse

Because (2.4) is a Möbius map in $\cos\theta$, it inverts by changing the sign of $\beta$:

$$
\cos\theta = \frac{\cos\theta'-\beta}{1-\beta\cos\theta'} .
\tag{3.4}
$$

The inverse is needed whenever a simulation knows where a signal *was seen* and must recover where it *came from*, or when a reflected ray must be walked backward along a ring of mirrors. The light-speed notes in the repository record both forms under "normal" and "inverse" aberration.

### 3.5 Emitter-side aberration is not a separate law

A frequent objection is that "transmission aberration" is a new postulate. It is not. The three ingredients of the moving interferometer in Appendix C of [1] are contraction of the arm offsets, the oriented rotation (3.2) applied at each launch event, and leg lengths solved from (2.1). The second ingredient is the same formula as the reception-side relation. What is new relative to the textbook treatment is only the *recognition* that the launch direction of a co-moving apparatus is also conditioned by its motion through the layer, which the laser-across-the-ship argument in §1 forces.

## 4. What: the observer-side apparent state

### 4.1 The staged pipeline

The propagation paper organizes signal transfer as a sequence of stages [1, §7.1]: source-local timing, source-side Doppler factor, emitter-side aberration, propagation, observer-side aberration, observer-side Doppler factor, observer-local timing. Aberration occupies two of the seven. The final visual image is the ordinary perspective projection of the observer-side apparent state after all seven have been applied. The demonstrations below isolate the aberration stages by switching them on and off.

### 4.2 Observed space in two dimensions

Figure 3 shows a grid of points that is co-moving with an observer at $0.62c$, as the observer actually sees it, with propagation delay and length contraction applied. In panel A the aberration stage is switched off. Grid lines that are physically lateral to the observer appear swept back, because the light from a lateral point was emitted when that point was behind the observer's current position. In panel B the reception-side rotation is applied. The lateral lines return to near-perpendicular, the forward region compresses, and the rear region stretches.

![Figure 3A. Observed space, aberration off](fig/aberration/ls3b-aberration-off-annotated.png)

![Figure 3B. Observed space, aberration on](fig/aberration/ls3b-aberration-on-annotated.png)

*Figure 3. Observed space for an observer at $0.62c$ (demo: `math/indexLightSpeed3b.html`). Blue and black lines are the rest grid. Red lines are where a co-moving grid is seen. A: propagation delay and contraction only. B: the reception-side aberration rotation added. The straight yellow line through the observer is the axis of motion.*

Panel B is not undistorted. The point of the figure is that what remains distorted is a *radial* pattern about the observer. Every seen point has been rotated about the observer by an amount depending on its angle from the velocity axis, and nothing else. That is the input a perspective projection receives.

### 4.3 Emitter-side aberration on an extended source

Figure 4 shows a laterally moving star rendered by a small ray sampler. The left panel uses propagation delay and the retarded surface normal only. The right panel adds emitter-side aberration: every surface element launches its light forward-rotated by (3.2) with the star's velocity. The visible disk is the same; the intensity distribution across it shifts toward the leading limb. This is the familiar "beaming" of a moving source, obtained here from the emission-side rotation alone rather than from a transformation of the intensity four-vector.

![Figure 4. Star intensity with and without emitter-side aberration](fig/aberration/star-intensity-pair-annotated.png)

*Figure 4. A star moving to the right at $\beta=0.65$ (demo: `math/ai/codex-sphere-aberration2.html`). Left: propagation and retarded normal. Right: emitter-side aberration added. The disk outline is pinned to the frame centre so only the intensity redistribution is compared.*

### 4.4 Three dimensions: orthographic versus perspective

Figure 5 is the central figure of this paper. It is a voxel world, viewed from a single camera pose, rendered twice side by side. The vertex shader applies the full stack: propagation delay (each vertex is drawn where it was when its light left, solved from (2.1)), longitudinal contraction, and the reception-side rotation of §3.2 about the camera. The left view uses an orthographic camera; the right uses a perspective camera from the same position and orientation. The demonstration has two independent velocities: one moves the world through the propagation layer, the other moves the observer. Locking them together gives a co-moving scene; unlocking them gives relative motion.

![Figure 5. Orthographic versus perspective view of the same relativistic scene](fig/aberration/voxel-dual-view-annotated.png)

*Figure 5. Same scene and camera pose throughout (demo: Voxelarium `index2-dual-view.html`, captured at 1600×900). Left column: orthographic camera. Right column: perspective camera. Row A: everything at rest. Row B: world and observer co-moving at 0.8c with delay, contraction, and aberration all on; the orthographic view bows and crushes, the perspective view is pixel-for-pixel row A. Row C: world moving at 0.6c, observer at rest, so delay and contraction act but there is no reception-side rotation. Row D: world at rest, observer moving at 0.6c the opposite way, so only the reception-side rotation acts. C and D are the same relative motion reached by different routes, and their perspective views agree.*

In row B the orthographic warp is dramatic. Columns bow around the observer, the horizon is pulled in, and the floor is crushed toward the eye. In the perspective view of the same instant, nothing is visibly wrong. The grid is a grid, and the frame is indistinguishable from the rest frame in row A. The author's summary of this result when it was first obtained was that "when it's done right, it's like no one did anything at all", and that is exactly what the framework predicts.

The reason is simple once stated. A perspective projection is a normalization of each vertex's position onto a unit sphere about the eye, followed by a map of that sphere onto the screen. It discards distance. The three stages that were applied all act on the observer-side state in ways that a sphere map removes:

- Aberration is, by (3.2), a rotation about the eye. It moves points along the sphere, but by exactly the angle that the delayed emission positions had moved them the other way for a co-moving scene (§2.4).
- Propagation delay for a co-moving scene selects earlier emission events, which lie further back along the velocity axis. Combined with the aberration rotation, their *directions* from the eye coincide with the rest-case directions.
- Contraction changes the longitudinal separations that the delayed positions are built from, and it is precisely the normalization that makes the two previous cancellations exact rather than first-order.

The orthographic projection does not normalize direction; it keeps a transverse coordinate and so exposes the rotation as a spatial displacement. That is why the left panel shows what the right panel hides.

Rows C and D show what the null is *not*. When the world and the observer move differently through the layer, there is genuine relative motion, and the perspective image changes: the near column leans, the floor curves, and the distant skyline shifts. This is the ordinary visual appearance of a relativistically moving scene, and it is seen whether the world moves (row C: delay and contraction only, no reception-side rotation because the observer is at rest) or the observer moves the other way (row D: reception-side rotation only, because the world is at rest in the layer). The two routes give the same perspective picture, which is the statement that what is seen depends on the relative velocity between source and receiver, not on which of them carries it. The invisible case is specifically the co-moving one, where the warp in the geometry is exactly the warp that the eye's own aberration undoes.

This also answers a question the author pursued in virtual reality: whether stereo vision might expose the warp that a single perspective camera cannot. It cannot. Both eyes are endpoints of the same co-moving apparatus, each receives the same rotation about itself, and the disparity between them is a difference of two projections that have each been normalized to the rest case. The visual null is as complete for two eyes as for one. It is the Michelson-Morley null in Appendix C of [1], stated for a camera instead of an interferometer: a device constituted from the propagation layer cannot see its own uniform motion through that layer in its own perspective image.

### 4.5 Which events are seen

The stages in §4.1 are a scheduling problem as much as a geometric one. Figure 6 is a three-dimensional plot, with time on the vertical axis, of the past light cone $z=-\sqrt{x^2+y^2}/C$ of an observer together with the emission events of a moving source. The events that are seen "now" are those lying on the cone. Their spatial positions are then the inputs to the aberration rotation. Separating the scheduling (which events) from the direction update (where they are seen) is what allows the two to be switched on and off independently in Figures 3 and 5.

![Figure 6. Past light cone and scheduled emission events](fig/aberration/desmos-3d-sr-scheduling-annotated.png)

*Figure 6. Past-light-cone scheduling of emission events for a moving observer (Desmos 3D graph "3d SR Scheduling(4)", https://www.desmos.com/3d/wn8dthwf0t). The red cone is the set of event positions and times whose light arrives at the observer at the reference time.*

![Figure 6B. Aberration experiment, T = 0](fig/aberration/desmos-aberration-experiment.png)

*Figure 6B. The companion graph "Aberration Experiment" (https://www.desmos.com/3d/zpwpm5vhiz) at $T=0$. A row of receivers along $x$ each carries three rods: the layer-frame propagation direction (green), the direction after the rotation of §3.1 (red), and the velocity line (blue). The dome of points is a hemisphere of emission directions after the same rotation, which is what a moving receiver sees of an isotropic source. The graph is read at $T=0$ because that is the instant the scheduling in Figure 6 selects; the slider then moves the events along their world lines without changing the directions.*

### 4.6 A moving resonant cavity

The two-dimensional demonstrations so far all have an open geometry: a source, a receiver, and the layer between them. Figure 7 closes the geometry. A circular cavity of half-length $L$ moves through the layer at $v=0.75c$, and at one instant a pulse is emitted from its centre in every direction. The cavity is drawn with its longitudinal contraction, so in the layer frame it is an ellipse. This is the simplest model of a bound system: an atom with a cloud of excitation about its nucleus, or an optical resonator, is a cavity whose contents must return to the centre in step or the system is not stable.

![Figure 7. A radially emitted pulse inside a moving cavity](fig/aberration/radial-cavity-annotated.png)

*Figure 7. (A) `indexLightSpeed-radial.html`: a single pulse emitted from the centre of a cavity moving at $0.75c$. The red curve is the pulse front at the current instant; it is a circle about the emission point in the layer, not about the cavity's present centre. Blue lines are the outbound and reflected ray paths for emission angles at $10°$ steps. (B) `indexLightSpeed-radial-stationary.html`: a train of ten pulses, drawn in the layer frame above (contracted wall, rings swept back) and in the cavity's own frame below (round wall, rings concentric).*

![Figure 8. The returning bundle at three cavity speeds](fig/aberration/radial-beaming-annotated.png)

*Figure 8. The single-pulse cavity of Figure 7A at $0.3c$, $0.75c$, and $0.9c$, same instant after emission. The outbound fan is uniform at $10°$ steps in every case. The returning rays bunch into a forward bundle that narrows with speed and refocuses on the moving centre further forward; see §2.5.2 for the mechanism and the angles.*

What the figure shows is that the time at which the pulse front meets the wall is a function of the emission angle. The forward wall recedes from the pulse and is met late; the rear wall advances on it and is met early; the side walls are met at an intermediate time that is itself longer than $L/C$, because the wall moves forward while the pulse crosses. With the contracted wall these times are such that every reflected ray returns to the cavity's *moving* centre at the same instant, which is the resonance condition. In panel A this is visible as the second focus of the blue rays, forward of the emission point by exactly the distance the cavity has moved during one round trip.

This is the mechanism of §2.5 seen from inside. The map from emission angle in the cavity's frame to the point on the wall that is struck is the emitter-side rotation of §3.5, and the map from the wall point back to the direction of the returning ray at the centre is the receiver-side rotation of §3.1. Neither has to be added; both come out of the single-speed propagation and the moving wall. The cavity "sees" its own wall at the aberrated angles, and because the wall is contracted by the same $\sqrt{1-\eta^2}$ that enters (2.4), the round trip closes. Remove the contraction and the rays return out of step, which is the same failure as the interferometer fringe shift in Figure 2. The longitudinal and transverse round-trip constructions of [1, §4–5], which are where the contraction and the excess two-way cost come from, are this picture restricted to two emission angles; the cavity is the same argument for all angles at once.

The cavity-frame view in the lower half of panel B, which is what an observer riding with the cavity would draw, is the ordinary picture of a resonator at rest: concentric rings in a round wall. That is the statement of §4.4 made for a bound system instead of a camera. A system constituted from the layer and moving uniformly through it has internal dynamics that, in its own terms, are those of the system at rest.

## 5. An observational distinction: heading versus delay null

The two-sided, endpoint-local reading is not merely interpretive. The pulsar-timing proposal [3] isolates one place where it separates from a one-sided reading. Two separated receivers moving together at $\beta$ register equal propagation delay from a source when the geometric propagation direction satisfies $\cos\theta=-\beta$, that is, when the source is $\beta$ radians *behind* transverse. The finally assigned heading of that same source, after the receiver-local rotation (2.4), is

$$
\cos\theta' = -\frac{2\beta}{1+\beta^2},\qquad \theta'\approx 90^\circ+2\beta ,
\tag{5.1}
$$

so the observed heading is offset by twice the geometric null offset. For Earth's orbital motion the two offsets are about $20.5''$ and $41.0''$. The point for the present paper is that these are two different quantities only because the direction update is applied *after* the propagation stage, as a separate endpoint-local rotation, rather than being folded into the delay condition.

## 6. Where aberration does not matter

Most of the remaining series does not mention aberration, and this is deliberate. The objects of analysis there are:

- **Expanding spheres.** A spherical front emitted from a point source is rotationally symmetric about any axis through its centre. Rotating a sphere about its centre gives the same sphere. Every endpoint on it sees the same front after its own rotation.
- **Minimal propagated spheres.** When the source and receiver are collinear with the velocity, the only propagation line of interest is the one along $\hat v$. The cross product in (3.2) vanishes and the update is the identity. A "line of points" along the axis of motion is therefore unaffected. This is the configuration of the longitudinal two-way interaction cost in §4 of [1].
- **Point sources and scalar costs.** The contraction factor, the timing factor, and the one-dimensional moving-frame map are all derived from two-way *costs*, which are scalars. Costs are unchanged by a rotation of the direction they were accumulated along.

Aberration becomes necessary exactly when an extended, non-collinear configuration is reconstructed in direction: an interferometer with a transverse arm, an image of an extended body, a sky position, or a heading. Those are the cases treated in this paper, and in Appendices B and C of [1].

## 7. A remark on galactic rotation curves

The emitter-side rotation has a consequence that the author has not seen treated in the rotation-curve literature. For a galaxy viewed near edge-on, the receding limb's stars launch their light forward-rotated along their own velocity, so the observer receives light that left each star somewhat further around its orbit toward the far side than the naive line of sight implies. The approaching limb is affected in the opposite sense. The net effect is a small asymmetry between the redshifted and blueshifted halves that is not removed by the usual systemic-velocity subtraction. Whether this is large enough to matter for fitted curves is not established here; the companion rotation-curve analysis [4] does not include it. It is recorded as an open item because it is a direct consequence of §3.5 and not of any new assumption.

The interferometer demo draws the ingredient for a single emitter. Figure 9 is its lower-left plot with the Aberration Test option on: for an emitter moving to the right at $0.569c$, the received wavelength as a function of the direction the light is received from, relative to the emitted wavelength, drawn as a radius and repeated for ten successive wavelengths so the shape reads as nested rings. The stages are applied in the pipeline order of §4.1: the source-side Doppler first, then the emitter-side rotation. The Doppler is what makes the rings a limaçon rather than a circle, compressed ahead of the emitter and stretched behind it, since the signals lagging behind a moving emitter are the ones it has run away from. The rotation then turns that pattern forward, so the direction of maximum compression is not the direction of motion but lies ahead of it by the emitter-side angle. The yellow circles are the ten wavelengths along the observer's own direction. Dilate adds the $1/\gamma$ clock factor to the Doppler, to compare against what the emitter's own frame would report; at galactic speeds the difference is far below anything a rotation-curve fit can see, and the forward turn of the pattern is the only part of this that survives to §7's remark. The demo's Galaxy option, which stacks this plot over rings of a rotating disk, is not used here because its rotation sense is currently drawn wrongly.

![Figure 9. Received wavelength by direction for a moving emitter](fig/aberration/interferometer4-doppler-rings.png)

*Figure 9. `math/indexInterferometer4.html`, Aberration Test on, Galaxy off, velocity $0.569c$ to the right. Lower left: received wavelength relative to emitted, by direction of reception, for ten successive wavelengths; the pattern is Doppler-compressed ahead and stretched behind, then rotated forward by the emitter-side aberration. Yellow circles: the wavelengths along the line of sight. Upper right: the aberration map at this speed, each hue a source direction drawn along the direction it is received from. Centre: the interferometer of Figure 2 at the same velocity.*

The same plot at higher speed shows where the shape goes. Before dilation the received wavelength is proportional to $1-\beta\cos\theta$ in the direction of reception, which is a limaçon; as $\beta\to1$ it closes to the cardioid $1-\cos\theta$ with its cusp at the emitter. Figure 9B is the progression. The forward and backward shifts the demo reports are $1.908$ and $0.52$ at $0.569c$, $4.405$ and $0.23$ at $0.902c$, and $22.3$ and $0.045$ at $0.996c$, so the last panel is drawn at a fifth of the length scale of the first and the backward arcs still run off the canvas. The emitter-side rotation is what turns the cusp to face the direction of motion.

![Figure 9B. Received-wavelength rings at three emitter speeds](fig/aberration/doppler-rings-row-annotated.png)

*Figure 9B. The lower-left plot of Figure 9 at $0.569c$, $0.902c$, and $0.996c$, emitter moving to the right, Dilate on, Galaxy off. Length scale 120, 60, and 25 pixels per light-second so that the shape stays on the canvas. The limaçon of the first panel closes toward a cardioid in the third; the small loop that a two-way Doppler without rotation would draw behind the emitter does not appear, because the rotation is applied.*

## 8. Summary

Aberration in the homogeneous propagation framework is a single operation: an oriented rotation of a propagation direction about the local endpoint, with magnitude given by the standard cosine relation and axis given by $\hat n\times\hat v$. It arises because the propagation line runs from where the source was to where the receiver will be, and because the endpoint measures that line with its own contracted ruler. It applies at emission as well as at reception, and the emission-side application is what a co-moving apparatus requires in order to be self-consistent. Switched on in an orthographic projection it warps the world; switched on in a perspective projection it restores it. That restoration is the visual form of the interferometer null, and it is why the remaining papers in the series, which deal with spheres and collinear costs, can leave it out.

## Appendix A. Demonstrations used in this paper

All demonstrations are static pages in the repository https://github.com/d3x0r/STFRPhysics and are served at https://d3x0r.github.io/STFRPhysics/ unless noted.

| Figure | Page | What it toggles |
|---|---|---|
| 1 | `math/indexInterferometer4.html` | Michelson interferometer with velocity, direction, and a photon stream; reports per-leg and two-way path lengths. Aberration Test (with Animate off) draws the received-wavelength polar plot of Figure 9 and the aberration map. Dilate adds $1/\gamma$ to the Doppler factor. The Galaxy option and the `-all` variant are not used here. |
| 2 | `math/indexLightSpeed3b.html` | Two spaces with independent velocities; checkboxes for aberration, length contraction, velocity vectors, and an $x$–$t$ graph. |
| 3 | `math/ai/codex-sphere-aberration2.html` | Laterally moving star; propagation-only versus emitter-side aberration intensity. |
| 4 | Voxelarium `index2-dual-view.html` (separate repository, d3x0r/Voxelarium.js) | Voxel world with per-vertex delay, contraction, and aberration in a shader; orthographic and perspective cameras side by side. Checkboxes for each effect; independent world and observer velocities and directions, lockable for the co-moving case. |
| 5 | Desmos 3D, links in the caption | Past-light-cone scheduling and the aberration rotation. |
| 6 | `math/indexLightSpeed-radial.html`, `-radial-waves.html`, `-radial-stationary.html` | Pulse(s) emitted from the centre of a moving, contracted cavity; wall-strike times by emission angle and the refocusing of the reflected rays at the moving centre. Sliders for $C$, $v$, half-length, time; toggles for contraction and (stationary variant) cavity-frame drawing. |

The aberration function shared by the two-dimensional demonstrations and the shader is the rotation rule of §3.2. It takes the seen position, the local velocity, and the local origin, forms the dot product for the magnitude and the cross product for the axis, and returns the rotated position at unchanged distance.

## Appendix B. Energy, count, and momentum flux over one round trip

(Hypothetical based on existing physics models, unchecked in detail)

This appendix supports §2.5.2. A cavity moves through the layer at $\vec v=\beta C\,\hat x$. At one instant it emits $N$ quanta, each of energy $E_0$ in the cavity's own terms, isotropically in its own terms. Everything below is written in the layer frame, and the only inputs are the emitter-side rotation (3.2) and the emitter-side Doppler stage of the pipeline in §4.1, both taken from [1, §7].

### B.1 One quantum

A quantum emitted at felt angle $\theta'$ from $\hat x$ leaves the cavity along the layer direction $\theta$ with

$$\cos\theta=\frac{\cos\theta'+\beta}{1+\beta\cos\theta'}, \qquad E=\gamma E_0\,(1+\beta\cos\theta'), \qquad \gamma=\frac{1}{\sqrt{1-\beta^2}}. \tag{B.1}$$

The first is (2.4) in the emitter-side sign. The second is the emitter-side Doppler factor: the cavity's clock runs at $1/\gamma$ against the layer, and the front is compressed ahead and stretched behind by $(1+\beta\cos\theta')$. Its momentum is $E/C$ along $\theta$.

### B.2 Sums over the sphere

With $\mu=\cos\theta'$ and isotropy in the cavity's terms, the fraction of quanta in $d\mu$ is $d\mu/2$. The layer-frame forward hemisphere $\cos\theta>0$ is $\mu>-\beta$.

Quantum count:

$$N_{\rm fwd}=N\int_{-\beta}^{1}\frac{d\mu}{2}=N\,\frac{1+\beta}{2}, \qquad N_{\rm back}=N\,\frac{1-\beta}{2}. \tag{B.2}$$

Energy:

$$E_{\rm fwd}=N\gamma E_0\int_{-\beta}^{1}(1+\beta\mu)\frac{d\mu}{2}
=N\gamma E_0\left[\frac{1+\beta}{2}+\frac{\beta(1-\beta^2)}{4}\right], \tag{B.3}$$

$$E_{\rm back}=N\gamma E_0\left[\frac{1-\beta}{2}-\frac{\beta(1-\beta^2)}{4}\right], \qquad E_{\rm fwd}+E_{\rm back}=N\gamma E_0. \tag{B.4}$$

Longitudinal momentum, using (B.1) so that the Doppler factor cancels the denominator of the rotation:

$$P_x=\frac{N\gamma E_0}{C}\int_{-1}^{1}(1+\beta\mu)\frac{\mu+\beta}{1+\beta\mu}\frac{d\mu}{2}
=\frac{N\gamma E_0}{C}\int_{-1}^{1}(\mu+\beta)\frac{d\mu}{2}=\frac{N\gamma E_0\,\beta}{C}. \tag{B.5}$$

The transverse momentum vanishes by symmetry. Comparing (B.4) and (B.5),

$$P_x=\frac{E_{\rm total}}{C}\,\beta=\frac{E_{\rm total}}{C^2}\,v. \tag{B.6}$$

### B.3 What (B.6) says

The radiation leaves with total energy $E_{\rm total}=N\gamma E_0$ and total momentum $E_{\rm total}v/C^2$. That is the momentum of a mass $E_{\rm total}/C^2$ moving at $v$. The cavity has lost exactly that much mass-equivalent, and the momentum that went with it is the momentum that mass was already carrying. The cavity's velocity is unchanged. There is no recoil in the layer frame, just as there is none in the cavity's own terms, even though the forward hemisphere got $(1+\beta)/2$ of the quanta and the larger share (B.3) of the energy. The forward excess in energy is paid for by the forward excess in momentum, and the ratio of the two is fixed at $\beta/C$ by (B.1).

Numerically, at the three speeds of Figure 8:

| $\beta$ | $N_{\rm fwd}/N$ | $E_{\rm fwd}/E_{\rm total}$ | $P_x C/E_{\rm total}$ |
|---|---|---|---|
| 0.3 | 0.650 | 0.718 | 0.300 |
| 0.75 | 0.875 | 0.957 | 0.750 |
| 0.9 | 0.950 | 0.993 | 0.900 |

### B.4 The return half

The cavity is closed, so every quantum is absorbed by a wall. For the contracted cavity of half-length $L\sqrt{1-\beta^2}$ the quantum emitted along felt angle $\theta'$ reaches the wall at the layer time

$$t(\theta')=\gamma\,\frac{L}{C}\,(1+\beta\cos\theta'), \tag{B.7}$$

which is the angle-dependent strike time of §4.6. At the front, where the wall recedes, it is the contracted half-length divided by $C-v$: $L\sqrt{1-\beta^2}/(C(1-\beta))=\gamma L(1+\beta)/C$. At the rear it is $\gamma L(1-\beta)/C$, and at the felt-lateral direction it is $\gamma L/C$, the cavity's own $L/C$ dilated. The front half of the sphere is absorbed over a longer interval than the rear half, which is the alternation in time that §2.5.2 describes. The mean over the sphere is $\gamma L/C$, so one round trip takes $2\gamma L/C$ in the layer: the cavity's clock runs slow by $1/\gamma$, with no further input.

Absorption of a quantum of energy $E$ and momentum $E/C$ along $\theta$ by a wall moving at $v$ delivers that energy and momentum to the cavity. Summing over the sphere gives back (B.4) and (B.5): the cavity regains mass-equivalent $E_{\rm total}/C^2$ and momentum $E_{\rm total}v/C^2$, and its velocity is again unchanged. Over the round trip the net impulse on the cavity is zero and the net energy change is zero. The receding front wall takes the larger energy and the larger momentum, the advancing rear wall takes the smaller of each, and the two imbalances are the same imbalance, so they cancel together.

### B.5 Where the contraction enters

The cancellation in B.3 does not use the contraction; (B.6) holds for any isotropic emitter with the Doppler and rotation of (B.1). The contraction enters in B.4. If the cavity's half-length were $L$ in the layer instead of $L\sqrt{1-\beta^2}$, the strike times would be $\gamma^2 L(1+\beta\cos\theta')/C$ and the re-emitted rays from the walls would no longer refocus on the moving centre at one instant. The round trip would still conserve momentum, but the cavity would not close as a resonator: the standing field would drift against the walls, which is the fringe shift of §2.4 and Appendix C of [1] in another guise. The contraction is what makes (B.7) the clock of a stable bound system, not what makes (B.6) balance.

## References

[1] Buckeyne J. *The Homogeneous Light Propagation Framework.* Zenodo, 2026. DOI: 10.5281/zenodo.18997960. Sections 7, Appendix B, Appendix C.

[2] Buckeyne J. *The Homogeneous Propagation Framework: A Comparative Overview.* Zenodo, 2026. DOI: 10.5281/zenodo.19316374. Appendix A.

[3] Buckeyne J. *A Normalized Sidereal Pulsar-Timing Test for Longitudinal Delay Nulls and Aberrated Source Heading.* Companion manuscript, 2026.

[4] Buckeyne J. *Galaxy Rotation Curves Without Dark Matter: The Displacement Framework Applied to 177 Galaxies.* Zenodo, 2026. DOI: 10.5281/zenodo.20131281.

[5] Bradley J. "A Letter from the Reverend Mr. James Bradley … giving an Account of a new discovered Motion of the Fix'd Stars." *Philosophical Transactions* 35 (1729) 637–661.

[6] Einstein A. "On the Electrodynamics of Moving Bodies." *Annalen der Physik* 17 (1905) 891–921, §7.

[7] Tatum J. B. *Celestial Mechanics*, Chapter 11.3.4, "Aberration of Light." LibreTexts.

[8] OpenStax, *University Physics, Volume 3*, Section 5.7, "Doppler Effect for Light."
