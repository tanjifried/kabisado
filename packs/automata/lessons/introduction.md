---
title: Introduction to Automata Theory
summary: Why we study automata, what automata and automata theory are, abstract machines, Turing machines, the objective of the theory, the characteristics of machines (inputs, outputs, states) and the four major families of automata.
---

## Why we study automata

- It allows us to think systematically about why machines do what they do, without going into hardware details.
- To understand how machines solve problems (how to produce an output).

Examples: modern computers, pendulum clock, missile guidance system, complex telephone network. [[src:notes#1]]

The video makes the same two points. We can study a machine without having it physically in front of us, and automata theory helps computer scientists understand how a computer or machine solves a certain problem, or how it produces an output. Without automata theory, scientists would find it difficult, and would waste time, designing a system that performs a repeatable action based on a specific input. Modern computers are one of the most common examples of automata. [[src:intro-video#00:52]] [[src:intro-video#01:00]] [[src:intro-video#01:12]] [[src:intro-video#01:39]]

The speaker's other examples range from basic devices, such as the pendulum clock, to the missile guidance system and the complex telephone network. A thermostat is also an example. It checks the temperature of its surroundings at a specific interval and turns on when the temperature reaches a certain level, so it has only two potential states. An automaton can be much more complex than a thermostat: a modern computer has a large number of inputs, processes and potential states. [[src:intro-video#02:25]] [[src:intro-video#02:46]] [[src:intro-video#03:04]]

## What is Automata

Automata → "automata" (Greek word) → "self-acting, self-making" → automatic machine.

Example: elevator, TV.

Automatic → automaton (singular) / automata (plural). [[src:notes#1]]

In the video, the speaker says that "automata" comes from a Greek word meaning self-acting or self-making, that is, an automatic machine. Pressing a floor button makes an elevator take you to that floor, and entering a channel number makes a TV switch to that channel. A computer displays "R" when you press the R key, and an ATM checks a balance or releases a withdrawal once you enter your PIN. These are all automatic mechanisms. The speaker also clarifies that *automata* is the plural of *automaton*, which is why articles use both words. [[src:intro-video#03:40]] [[src:intro-video#03:59]] [[src:intro-video#04:30]] [[src:intro-video#05:08]]

## What is Automata Theory

Theory of Automata → theoretical branch of computer science and mathematics, focused on the mathematical concepts of computing.

It established its roots during the 20th century.

Mathematicians, beyond developing theory, found that literal machines have certain limited features, wherein completing calculations more quickly and more reliably became possible.

Theory of automata → equivalent of automata → the study of abstract machines (either hardware or software). [[src:notes#1]]

The video gives the same definition: the theory of automata is a theoretical branch of computer science and mathematics, and it focuses on the mathematical concept of computing. It established its roots in the 20th century, when mathematicians began developing machines, both theoretically and literally, that had certain limited features of humans and could complete calculations more quickly and more reliably. Another definition is that automata theory is the study of abstract machines. [[src:intro-video#05:26]] [[src:intro-video#05:45]] [[src:intro-video#05:51]] [[src:intro-video#06:12]]

**Correction:** the notes' sentence about mathematicians is garbled ("literal machines have certain limited features"). The video's version is that the machines they developed have certain limited features *of humans*. Also, in the line "Theory of automata → equivalent of automata → the study of abstract machines", it is the *abstract machine* that is equivalent to automata (see the next section); the theory is the *study* of these machines.

## Abstract Machines

Abstract machines → Automata → a model of a computer system.

- Allows detailed and precise analysis of how the computer system works.
- A model usually consists of input, output, and operations that can be performed (the operation set).

Example: an abstract machine that models a banking system: "deposit", "withdraw", "transfer", etc.

Input → Process → Output

Model of an automata: input → automata (states) → output [[src:notes#1]] [[src:notes#2]]

The figure on page 2 shows this model: a row of inputs I1, I2, … In goes into a box labelled AUTOMATA with states q1, q2, … qn, and a row of outputs O1, O2, … On comes out. [[src:notes#2]]

The video says that an abstract machine is equivalent to automata, a model of a computer system, either hardware or software. Using it allows detailed and precise analysis of how the computer system works. The model usually consists of input, output and process, that is, the operations that can be performed, which together are called the **operation set**. The speaker's example is a model of a banking system, where you can deposit, withdraw, transfer and so on. [[src:intro-video#06:24]] [[src:intro-video#06:35]] [[src:intro-video#06:47]] [[src:intro-video#07:13]]

**Note:** the speaker's sentence can be heard as calling input, output and process together the operation set. The notes name only the operations that can be performed as the operation set, and this course follows the notes.

## Turing Machines

Abstract machines → Turing machines: the best known abstract machines; the most general and powerful automata (developed by Alan Turing). [[src:notes#2]]

The video repeats this: the best known abstract machine, and the most general and powerful automata, is the Turing machine, developed by Alan Turing. [[src:intro-video#07:35]]

## Virtual machine and machine

AUTOMATA →

- Virtual machine: implemented in software.
- Machine: implemented in hardware. [[src:notes#2]]

In the video: when an automata is implemented in software it is called a **virtual machine**; when it is implemented in hardware it is simply called a **machine**. [[src:intro-video#07:49]]

## Objective of Automata Theory

Theory of automata → to develop methods to describe and analyze the dynamic behavior of "discrete systems".

To develop methods by which computer scientists can describe and analyze the dynamic behavior of discrete systems, in which signals are sampled periodically. [[src:notes#2]]

The video presents this as another definition of automata theory and as its main objective: methods that computer scientists use to describe and analyze the dynamic behavior of a certain discrete system, one in which signals are sampled periodically. [[src:intro-video#08:03]] [[src:intro-video#08:19]]

## Characteristics of Machines

- **Inputs:** assumed to be sequences of symbols selected from a finite set I of input signals. Namely, set I is the set {x1, x2, x0, … xk} where k is the number of inputs.
- **Outputs:** sequences of symbols selected from a finite set Z. Namely, set Z is the set {y1, y2, y3, … ym} where m is the number of outputs.
- **States:** a finite set Q, whose definition depends on the type of automaton. [[src:notes#2]]

**Correction:** the notes write the input set as {x1, x2, x0, … xk}. The third element should be x3, so the set is {x1, x2, x3, … xk}.

The video says the characteristics of a machine are divided into three: the input, the output and the state. Inputs are sequences of symbols selected from a finite set of input signals. Outputs are sequences of symbols selected from a finite set of objects (the speaker names this set Z). The state is a finite set of objects whose definition depends on the type of automaton. [[src:intro-video#08:39]] [[src:intro-video#08:47]] [[src:intro-video#08:55]] [[src:intro-video#09:05]]

## Four Major Families of Automata

- Finite-state machine: simplest form of automata
- Pushdown automata
- Linear-bounded automata
- Turing machine: most complex [[src:notes#2]]

The video lists the same four families: the finite-state machine, the pushdown automata, the linear-bounded automata and the Turing machine. They can be read as a hierarchy from top to bottom. The finite-state machine is the simplest form of automata, and the Turing machine is the most complex of the four. [[src:intro-video#09:19]] [[src:intro-video#09:33]]

**Correction:** the notes' heading says "Four Major Families of Automation"; the families are families of *automata*.
