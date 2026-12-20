---
title: What condition monitoring is
date: 2026-11-28
---
The check-engine light in cars is probably the condition monitoring system we're most familiar with. Admittedly it is a crude one—it gives a single signal, often late, with no indication of the cause. Picture the same idea done properly, for machines that cost far more and sit a hundred metres up a tower or inside a factory. That is what condition monitoring research works on.

Machines, like people, have a life cycle. People who get regular checkups and follow their doctor's advice tend to live longer and better, and the same holds for machines. The difference is that a machine cannot describe its symptoms. It runs normally until the day it stops, and that stop is {% include note.html on="expensive" text="[NIST estimates](https://doi.org/10.6028/NIST.AMS.100-34) that preventable maintenance problems cost U.S. discrete manufacturing $119 billion in 2016." %}.

Condition monitoring is how the warning signs are caught early enough for maintenance to prevent the stop. It often takes three steps.

*Data acquisition.* Collect health-related data from the machine, usually through sensors that take its "pulse" by measuring signals such as {% include note.html on="vibration" text="Machine vibration monitoring has its own international standard, [ISO 13373-1](https://www.iso.org/standard/21831.html)." %} and {% include note.html on="electrical current" text="In electric motors, many faults show up in the current the motor draws; see [Nandi, Toliyat and Li's review](https://doi.org/10.1109/TEC.2005.847955)." %}.

*Diagnosis.* Translate the processed data into a reading of the machine's health. The vibration pattern might show that a bearing has a damaged ring.

*{% include note.html on="Prognosis" text="Strictly, condition monitoring covers the first two steps ([Jardine, Lin and Banjevic, 2006](https://doi.org/10.1016/j.ymssp.2005.09.012)). With prognosis added, the full workflow is called prognostics and health management, or PHM ([Lee et al., 2014](https://doi.org/10.1016/j.ymssp.2013.06.004))." %}.* Estimate how the fault will develop and how long the machine has left. Prognosis results can tell engineers whether the bearing can run until the next scheduled maintenance.

In practice, two things make this hard. The first is that failures are rare. Most machines run fine most of the time, so a condition monitoring system that learns what failure looks like from data has few examples to learn from. Hard disk drives are a good case: Backblaze, a cloud storage company, runs about 344,000 of them, and about 1.4 in 100 failed in {% include note.html on="2025" text="[Backblaze Drive Stats for 2025](https://www.backblaze.com/blog/backblaze-drive-stats-for-2025/): 344,196 drives, with an annualized failure rate of 1.36%." %}. Rarity also means you seldom find out whether a diagnosis was right.

The second is that the useful data is often buried. Sensors collect plenty of raw data. You have to pick the signals that might reflect the machine's health, then separate the part that tracks deterioration from noise. Neither step is easy. Transformers are a classic example. The standard check sends a sample of the tank oil to a {% include note.html on="lab" text="This is dissolved gas analysis: faults release gases into the oil, and the [IEEE C57.104-2019 guide](https://standards.ieee.org/ieee/C57.104/7476) sets out how to read them." %}. New approaches continuously record vibration on the outside of the tank, but that vibration could move mostly with operating conditions such as load, and tying what is left to the transformer's health is {% include note.html on="hard" text="Tank vibration follows the load current and, through the core, the voltage ([Beltle and Tenbohlen, 2012](https://www.ieh.uni-stuttgart.de/dokumente/publikationen/2012_Usability_of_Vibration_Measurement_for-Power_Transformer_Beltle.pdf))." %}.

Key takeaways:

- Condition monitoring is a health checkup for machines.
- Condition monitoring works in three steps: data acquisition (collect sensor data), diagnosis (work out what is wrong) and prognosis (estimate how long the machine has left).
- Two things make it hard: failures are rare, and the data that matters is buried in noise.
