---
title: Coding Standards and Best Practices
summary: Why standards matter, naming conventions, DRY, KISS and YAGNI, premature optimization, commenting, and common style guides.
---

## Why standards matter

- Enhances team collaboration and shared understanding.
- Minimizes errors, improves code reliability.
- Simplifies maintenance, ensures project consistency.
- Promotes readability, reduces technical debt.

[[src:standards-slides#4]]

**Coding standards** are agreed-upon rules for code formatting and structure: consistent indentation (e.g., Python's 4 spaces), maximum line length (e.g., 80–120 characters), and uniform comment placement and style. [[src:standards-slides#5]]

## Naming conventions

| Convention | Used for | Example |
|---|---|---|
| PascalCase | Classes | `MyClass` |
| camelCase | Variables/functions | `myVariable` |
| snake_case | Variables/functions | `my_variable` |

[[src:standards-slides#6]]

## Clean code principles

- **DRY** (Don't Repeat Yourself): Minimize redundant code, enhance maintainability. Encapsulate repetitive logic within a single, reusable function. [[src:standards-slides#8]]
- **KISS**: Favor simplicity, reduce complexity, avoid over-engineering. For a function that sums two numbers, a direct arithmetic operation is sufficient. [[src:standards-slides#9]]
- **YAGNI** (You Ain't Gonna Need It): Implement only necessary features, prevent bloat. It advocates against adding functionality until it's absolutely necessary. [[src:standards-slides#10]]

**Premature optimization** is optimizing code for performance before identifying actual bottlenecks. **Donald Knuth** famously stated, "Premature optimization is the root of all evil." [[src:standards-slides#10]]

## Commenting: explain *why*

- Explain **why** code exists, not **what** it does.
- Document design decisions, assumptions, and trade-offs.
- Strive for self-documenting code with clear naming.

[[src:standards-slides#11]]

## Common style guides

- **Python: PEP 8** — indentation (4 spaces), line length (79 chars), and naming conventions.
- **JavaScript: StandardJS** — no semicolons and consistent spacing.
- **Java: Google Style Guide** — bracing styles and ordering of members.

[[src:standards-slides#12]]
