---
title: "Finite Automata: States, Symbols, DFA and NFA"
summary: What a finite automaton is, its accept and reject states, the 5-tuple (Q, Σ, δ, q0, F), the input tape and finite control, deterministic (DFA) and non-deterministic (NFA) automata, how they differ, and where lexical analysis uses them.
---

## What is a finite automaton

- The simplest machine to recognize patterns.
- It has a set of states and rules for moving from one state to another, but it depends upon the applied input symbol.
- An abstract model of a digital computer.
- Used to recognize patterns.
- It takes a string of symbols as input and changes its state accordingly. When the desired symbol is found, the transition occurs.

[[src:notes#3]]

The notes' figure on this page shows the same machine the video uses: an arrow with no source points at q0, an edge labelled `1` goes from q0 to q1, and q1 is drawn with a double circle and has a loop labelled `0,1`. A second copy of the figure adds an edge labelled `0` from q0 to q2, a plain circle with no edges leaving it. [[src:notes#3]]

In the lecture, the speaker shows a small diagram: a circle is a state, and an arrow labelled with an input symbol (for example `1`) moves the machine from one state to another. What kind of pattern is recognized depends on the abstract machine, or the problem, that you are preparing. [[src:fa-video#00:44]] [[src:fa-video#01:21]] [[src:fa-video#01:37]]

## Transitions, accept and reject states

- At the time of transition, the automata can either move to the next state or stay on the same state.
- Finite automata have two kinds of states: **Accept state** or **Reject state**. When the input string is processed successfully and the automata reaches its final state, it will accept.

[[src:notes#3]]

In the video, the speaker explains that one input symbol can send the machine to another state, while a different symbol (for example `0` at q1) can send it back to the same state. The machine is an accept state when it ends in a final state (drawn as a double circle). If the input ends somewhere that is not a final state, such as q2 in the example, the machine rejects. [[src:fa-video#02:30]] [[src:fa-video#03:12]] [[src:fa-video#03:50]]

## Features of automata

Features of automata:
- Input
- Output

The video lists the features as the input, the output, the state of automata, the state relation and the output relation. [[src:notes#3]] [[src:notes#4]] [[src:fa-video#04:24]]

**Correction:** the notes write "Input — States of automata" and then (after a page break) "Output — Output relation / State relation". The video separates these properly: input and output are features, and so are the state of the automata, the state relation and the output relation.

## Formal specification: the 5-tuple

Formal specification of a machine is (Q, Σ, δ, q, F) → characteristic of finite automata:
- Finite set of states (Q)
- Set of symbols or input symbols, sigma (Σ) / finite set of input symbols
- Transition function, delta (δ)
- Initial state (q)
- Final state (F)

A finite automaton is a collection of a 5-tuple (Q, Σ, δ, q0, F). [[src:notes#4]]

You can say it is a finite automaton if it has:
- A finite set of states (Q)
- A set of input symbols (Σ), sigma
- A delta symbol (δ), the transition function
- An initial state (q), the start
- A final state (F), the end / final output

[[src:notes#5]]

The speaker reads the symbols aloud: Q is the finite set of states, Σ the finite set of input symbols, δ the transition, q0 the initial state (the starting point, where the machine begins) and F the final state (the end or output state). [[src:fa-video#04:46]] [[src:fa-video#05:25]] [[src:fa-video#18:19]] [[src:fa-video#19:32]]

**Correction:** page 4 writes the initial state as "q" in the list and as "q0" in the 5-tuple. They mean the same thing: the initial state, written q0. The video confirms this: the symbol is q0 because the starting point is q0 [[src:fa-video#19:52]]. Also, F is a set of final states (there can be several, see below), while the initial state is a single state.

**Correction:** page 4 says "A finite state is a specific, exact set of states." It should read "finite set of states": Q is a set with a specific, exact (finite) list of members, for example {A, B, C, D}. [[src:fa-video#06:14]]

### Example: a 5-tuple read from a diagram

- Q: {A, B, C, D}
- Σ: {0, 1}
- δ: A → B
- q0: A
- F: {D}

Finite automata can be represented as a directed graph. [[src:notes#4]]

**Correction:** "δ: A → B" is only a loose sample of one transition (from A to B on input 1). The transition function δ takes a state and an input symbol and gives the next state, and it covers every state, not just A. The table below shows the whole δ. In the table, A goes to C on input 0 and to B on input 1.

**Correction:** the notes' figure on page 4 does not match the table and the video in three ways. D is drawn as a plain circle, not a double circle (the video says D is the double circle). The edge from B back to A is labelled `0`, but the table (and the video at 12:14) gives B on `1` → A, and B on `0` → D. The edges C on `0` → A, D on `0` → B and D on `1` → C are missing from the drawing. Use the table as the full δ and read D as final, as the video does. [[src:notes#4]]

Reading the diagram, as the speaker does: the circles are the states, the labels on the edges are the input symbols, the state with an arrow coming in from nowhere is the initial state, and the state drawn with a double circle is the final state (here D). When there is only one initial state, no set braces are needed. When a model has several final states, a set is used. [[src:fa-video#05:56]] [[src:fa-video#07:26]] [[src:fa-video#09:26]] [[src:fa-video#10:00]]

### Transition table

| | 0 | 1 |
|---|---|---|
| A | C | B |
| B | D | A |
| C | A | D |
| D | B | C |

[[src:notes#4]]

The video builds this table row by row from the diagram: the first column lists the states (the set Q), the next columns are the input symbols 0 and 1, and each cell is the state reached. It makes the model easier to visualize. [[src:fa-video#10:52]] [[src:fa-video#11:26]] [[src:fa-video#12:50]]

## The finite automata model: input tape and finite control

- **Input tape:** a linear tape having some number of cells. Each input symbol is placed in each cell.
- **Finite control:** decides the next state on receiving a particular input from the input tape. The tape reader reads the cells one by one from left to right, and at a time only one symbol is read.

Finite automata can be represented by an input tape and a finite control. [[src:notes#4]] [[src:notes#5]]

In the video, the finite automata model is composed of two parts. The input tape holds the input symbols, one per cell or box. The finite control holds the present state (for example q0, q1, q2) and decides which state to move to on receiving a particular input from the tape. The arrow pointing at the current cell is the read head. It moves from left to right and cannot go back. [[src:fa-video#13:19]] [[src:fa-video#13:59]] [[src:fa-video#14:27]] [[src:fa-video#15:28]]

The notes' figures show the tape as a row of cells, for example `a b c a b b a`, with the finite control as a box below it and an arrow from the box to the cell being read (the tape reader, or read head). A second figure shows the tape, the input `a b a a b`, the read head and the finite control. [[src:notes#5]]

Trace from the video: with input `a b a a b` and start state q0, the machine reads `a` and moves to q1, reads `b` and moves to q0, and so on until the tape ends. The state where it halts is the last state. [[src:fa-video#15:46]] [[src:fa-video#17:28]]

q1 ∈ F: Accepted (if in final list — accepted). q2 ∉ F: Not Accepted (if not in final list — rejected). [[src:notes#5]]

The video says the same: if the last state is in the list of final states, the string is accepted. [[src:fa-video#17:43]]

**Correction:** at 17:54 the video's wording (as transcribed) says the string is "accepted" if the last state is *not* in the list of final states. From context and the notes, it should be "not accepted" (rejected).

## Types of finite automata

Finite Automata
- Deterministic Finite Automata (DFA)
- Non-Deterministic Finite Automata (NFA)

[[src:notes#5]] [[src:fa-video#20:29]]

Deterministic finite automata (DFA) refers to the uniqueness of the computation. In a DFA, the machine goes to only one state for a particular input character. DFA does not accept the null move.

Non-Deterministic finite automata (NFA) is used to transition to any number of states for a particular input. It can accept the null move.

[[src:notes#6]]

The notes' figure draws a DFA as a single edge from q to q' on `a`, and an NFA as a state q with two edges labelled `a`, one to q' and one to p. [[src:notes#6]]

The video stresses the word "uniqueness" for a DFA: for a given state and input, there is exactly one place to go. In an NFA, a state may have no transition for an input, or two or more transitions on the same input going to different states. The speaker compares this to two students: one is determined to become an engineer (one fixed path), the other is good at both math and science and could go to either engineering or medicine (more than one possible path). This is context only. [[src:fa-video#20:44]] [[src:fa-video#21:53]] [[src:fa-video#22:25]] [[src:fa-video#25:02]] [[src:fa-video#26:56]]

## Important points about DFA and NFA

- Every DFA is an NFA, but an NFA is not necessarily a DFA.
- There can be multiple final states in both NFA and DFA.
- DFA is used in Lexical Analysis in computers.
- NFA is more of a theoretical concept.

[[src:notes#6]]

The video gives the reason for the first point: an NFA with two transitions on the same input cannot be a DFA, because a DFA cannot have two transitions on one input. [[src:fa-video#23:11]] [[src:fa-video#23:33]] [[src:fa-video#23:43]]

### Lexical analysis and lexical tokens

- **Lexical Analysis (Compiler):** the first phase of the compiler, called the scanner. It converts a high-level input program into a sequence of tokens.
- **Lexical Token:** a sequence of characters that can be treated as a unit in the grammar of a programming language.

[[src:notes#6]]

In the video, examples of tokens are identifiers (ID), numbers, reals, and keywords such as `if`, `void` and `return`. [[src:fa-video#24:01]] [[src:fa-video#24:36]]

## Difference between NFA and DFA

| DFA (Deterministic Finite Automata) | NFA (Non-Deterministic Finite Automata) |
|---|---|
| Stands for deterministic finite automata | Stands for non-deterministic finite automata |
| There is always a unique state to go next | Several choices may exist for the next state |
| In any state, the next state is fixed for a particular input | In any state, the next state is not fixed for a particular input |
| Only single choice | Multiple choices can be selected at random |
| Cannot use empty string transition | Can use empty string transition |
| Defined as 5-tuple: (Q, Σ, q0, F, δ) | Defined as 5-tuple: (Q, Σ, q0, F, δ) |
| Q: finite non-empty set of states | Q: finite non-empty set of states |
| Σ: finite set of input symbols | Σ: finite set of input symbols |
| δ: transition mapping Q × Σ → Q | δ: transition mapping Q × Σ → 2^Q |
| q0: initial state of the finite automata | q0: initial state of the finite automata |
| F: finite set of final states | F: finite set of final states |
| Can be understood as one machine | Can be understood as multiple machines running at the same time |
| More difficult to construct | Easier to construct |
| Requires more space | Requires less space |
| Complete system | Not required to be complete |
| A dead state may be needed | A dead state is not needed |

[[src:notes#6]] [[src:notes#7]]

In the video, the speaker goes through the table in this order:

- **Next state.** A DFA has a unique state to go to next. An NFA has several choices: on input `1` it may go to q1 or q2. In a DFA, one input symbol can never lead to two states. [[src:fa-video#28:12]] [[src:fa-video#28:51]] [[src:fa-video#29:13]]
- **Single or multiple choice.** A DFA needs only a single choice. An NFA can have multiple choices. [[src:fa-video#29:45]]
- **Empty string transition.** A DFA cannot use it, because each move needs a specific input. An NFA can. [[src:fa-video#29:59]] [[src:fa-video#30:15]]
- **5-tuple and δ.** Both are defined by the 5-tuple and are the same in every component except the transition mapping. In a DFA, a state combined with an input symbol gives one state (Q × Σ → Q). In an NFA, it gives a set of states (Q × Σ → 2^Q), so two or more states are possible. The initial state q0 and the final states F are the same for both. [[src:fa-video#30:25]] [[src:fa-video#30:37]] [[src:fa-video#31:27]]
- **One machine or many.** A DFA can be understood as one machine, an NFA as multiple machines running at the same time. [[src:fa-video#31:35]]
- **Construction and space.** A DFA is more difficult to construct and requires more space. An NFA is easier to construct and requires less space. [[src:fa-video#31:53]] [[src:fa-video#32:03]]
- **Completeness and dead state.** A DFA is a complete system, so it may need a dead state to take the inputs that go nowhere else. An NFA is not required to be complete, so it does not need a dead state. [[src:fa-video#32:09]] [[src:fa-video#32:19]]

**Correction:** the table says an NFA has "Multiple choices can be selected at random". The video repeats "random" at 29:55. The choice in an NFA is not random. An NFA allows more than one possible next state, and it can be seen as exploring all of them (hence "multiple machines at the same time").

**Correction:** the table lists the 5-tuple as (Q, Σ, q0, F, δ), while page 4 lists it as (Q, Σ, δ, q0, F). The five components are the same; only the order written differs.

## Telling a DFA from an NFA

Practice in the video, from reading a diagram:

- If some state has two transitions on the same input symbol going to different states (for example, on `0` the machine may go to q0 or to q1), it is an NFA. A DFA cannot do this.
- If every state has exactly one place to go for each input, it is a DFA.
- It is fine for a DFA to have two different input symbols that lead to the same state. What a DFA cannot have is one input symbol leading to two states.

[[src:fa-video#32:39]] [[src:fa-video#33:12]] [[src:fa-video#34:19]] [[src:fa-video#35:13]] [[src:fa-video#35:36]] [[src:fa-video#36:03]] [[src:fa-video#37:05]]
