---
title: Checking what a condition monitoring product claims, with an AI agent
date: 2026-12-21
---
A condition monitoring product has three parts. Sensors on the machine collect data. A link carries the data to the vendor's analysis software, which looks at them and alerts engineers when something seems wrong.

Before rolling out a condition monitoring product at scale, every user wants to know whether it works and how it reaches its answers. The practical way to find out is to install it on a few units first, then check the data it collects. LLM agents can help with the analysis.

But there are two objections.

First, if the machines in the pilot stay healthy, which they almost always will because faults are rare, there is nothing for the product to catch. No one can tell whether it works.

Second, LLM agents are now {% include note.html on="remarkably capable" text="See the latest system cards from [Anthropic](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card) and [OpenAI](https://deploymentsafety.openai.com/gpt-6-3-astra). Many widely reported failures, made-up references among them, have stopped showing up within about 16 months of being reported ([Glickman, Nature, 2026](https://doi.org/10.1038/d41586-026-03753-1))." %}. If an agent carries the analysis from start to finish, who is accountable for the conclusion? And if it is wrong, where would anyone check or correct it?

I think both have workable answers. I'll take the second first.

On accountability, my suggestion is to quarantine the agent from the decision. The agent builds the scaffolding, such as tools that make it easy for engineers to get at the product's data, analyze it, and draw conclusions from it. Engineers do not need to know how the scaffolding works inside, but they must be able to check what it produces.

For example, if an agent builds a data workbench, keep a copy of the vendor's export beside it. When the workbench draws a figure, an engineer can redraw it from that copy with a script of their own and compare

On the first objection: even when no machine in the pilot is faulty, the product can still be tested by looking for relationships in its data that should not be there. The premise we rely on is that a health reading should change *mainly* because the machine's health changes. For example, the operating conditions (how the machine is being run) and the environmental conditions (its surroundings) change as well. If the health reading of a healthy machine rises and falls with either of them, that could be a warning sign, and the product's claims would deserve a closer look.
