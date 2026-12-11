# ADS Keysight (Simulation)

## μA741

The μA741 operational amplifier was designed by Dave Fullagar in 1968 while working at Fairchild Semiconductor.

<img src="/01/page04/ua741_sch.svg" alt="UA741 schematic" style="max-width:100%; height:auto;">

> **Note**
>
> **Model parameters**
>
> * Current gain: $\beta = 200$
> * Forward Early voltage: $V_{AF} = 50\ \text{V}$
> * Junction potentials: $V_{JE} = V_{JS} = V_{JC} = 0.6\ \text{V}$
> * Supply voltages: $V_{DD}, V_{CC} = \pm 15\ \text{V}$

<div style="height:1.5em"></div>

I've simulated the ideal and the calculated μA741.

<div style="height:.7em"></div>

<img src="/01/page04/comp_sch.svg" alt="Ideal and calculated μA741 comparison schematic" style="max-width:100%; height:auto;">

<div style="height:.7em"></div>

<img src="/01/page04/ua_01.svg" alt="μA741 simulation result" style="max-width:100%; height:auto;">

For the ideal OpAmp, $A_{v} = 108\ \text{dB}$.

As you may notice, the calculated plot above is not quite linear.

:::note

I found that almost all of the hand-analysis and simulated results matched, except for $I_{C14}$. The hand analysis gave $I_{C14} = 138\ \mu\text{A}$, while the simulation gave approximately $52\ \mu\text{A}$. I have not yet figured out why the difference is so large.

:::

## BSIM-CMG

Here you may see the characteristics of the BSIM-CMG model.

> **Note**
>
> There are two different temperatures: 25 °C and 45 °C.
>
> [BSIM-CMG](https://bsim.berkeley.edu/models/bsimcmg/)

<p align="center">
  <img src="/01/page04/sch.webp" alt="Schematic" width="250">
</p>

<br>

<a href="/01/page04/char.html" target="_blank">Open plots in a new tab</a>

<iframe src="/01/page04/char.html" width="100%" height="500" style="border:none;"></iframe>

<br>

<a href="/01/page04/mos.html" target="_blank">Open all variables in a new tab</a>

<iframe src="/01/page04/mos.html" width="100%" height="500" style="border:none;"></iframe>