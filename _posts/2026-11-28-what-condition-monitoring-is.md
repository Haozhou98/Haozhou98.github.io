---
title: What condition monitoring is
date: 2026-11-28
---
The check-engine light in cars is probably the condition monitoring system we're most familiar with. Admittedly it is a crude one—it gives a single signal, often late, with no indication of the cause. Picture the same idea done properly, for machines that cost far more and sit a hundred metres up a tower or inside a factory. That is what condition monitoring research works on.

Machines, like people, have a life cycle. People who get regular checkups and follow their doctor's advice tend to live longer and better, and the same holds for machines. The difference is that a machine cannot describe its symptoms. It runs normally until the day it stops, and that stop is {% include note.html on="expensive" text="[NIST estimates](https://doi.org/10.6028/NIST.AMS.100-34) that preventable maintenance problems cost U.S. discrete manufacturing $119 billion in 2016." %}.

Condition monitoring is how the warning signs are caught early enough for maintenance to prevent the stop. It often takes three steps.

*Data acquisition.* Collect health-related data from the machine, usually through sensors that take its "pulse" by measuring signals such as vibration and electrical current. On a wind turbine, that could be a vibration sensor on the gearbox. *Diagnosis.* Translate the processed data into a reading of the machine's health. The vibration pattern might show that one bearing in the gearbox has a damaged ring. *Prognosis.* Estimate how the fault will develop and how long the machine has left. Prognosis results can tell engineers whether the bearing can run until the next scheduled maintenance. Technically speaking, condition monitoring covers the first two steps. With prognosis added, the full workflow is called prognostics and health management (PHM).

Key takeaways:

- *Condition monitoring is* a health checkup for machines.
- *Condition monitoring works in* three steps: data acquisition (collect sensor data), diagnosis (work out what is wrong) and prognosis (estimate how long the machine has left).
- *With condition monitoring applied,* machine faults are caught early enough to repair before an unplanned stop.
