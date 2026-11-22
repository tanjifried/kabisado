---
title: Software Testing Fundamentals
summary: Error, defect and failure; test plans and suites; QA and QC; white-, black- and gray-box testing; the four levels of functional testing; non-functional testing.
---

## The testing imperative

Software testing is a critical discipline ensuring the **quality**, **reliability**, and **user satisfaction** of applications, preventing potentially catastrophic failures in complex systems. [[src:testing-slides#3]]

## Core terminology

- An **Error** is a human mistake, like a developer misunderstanding requirements or making a typo. This human oversight introduces problems into the software.
- A **Defect** (or bug) is a flaw in the code resulting from an error. For instance, a typo in a calculation formula becomes a defect.
- A **Failure** is the observable manifestation of a defect during execution. The incorrect calculation due to the defect causes the software to fail.

The chain always runs **error → defect → failure**. [[src:testing-slides#4]]

## Test plan and test suite

A **Test Plan** is a comprehensive document detailing the entire testing strategy for a project. It defines scope, objectives, resources, schedule, and entry/exit criteria.

A **Test Suite** is a logical collection of related **test cases** designed for specific testing objectives. For instance, all test cases verifying login functionality would form a "Login Test Suite." [[src:testing-slides#6]]

## Quality Assurance and Quality Control

| | Quality Assurance (QA) | Quality Control (QC) |
|---|---|---|
| Nature | **proactive** | **reactive** |
| Focus | preventing defects throughout the entire SDLC | identifying defects in the completed product |
| Examples | peer code reviews, architectural design inspections | system testing, user acceptance testing (UAT) |
| Goal | defect prevention | defect detection and correction |

[[src:testing-slides#7]]

## White-, black- and gray-box testing

- **White-box testing** evaluates software with full knowledge of its internal structure and code. It focuses on **code coverage**, paths, and loops. Examples: **Unit Testing** and **Code Coverage analysis**. [[src:testing-slides#8]]
- **Black-Box Testing** assesses software **functionality** from an external perspective, without access to internal code. Examples: Functional Testing and User Interface (UI) Testing. [[src:testing-slides#9]]
- **Gray-Box Testing** is a hybrid approach. Testers possess **partial knowledge** of internal structures, like database schemas or architecture, but not full code access — for example, evaluating data flow between modules. [[src:testing-slides#10]]

## Levels of functional testing

1. **Unit testing** — the **first level**: individual code components (units) are tested in isolation, often with frameworks like JUnit or NUnit. [[src:testing-slides#11]]
2. **Integration testing** — verifies the interfaces and interactions between integrated software units. [[src:testing-slides#12]]
3. **System testing** — evaluates the entire integrated software system against specified requirements, in a production-like environment. [[src:testing-slides#13]]
4. **Acceptance Testing (UAT)** — the final stage where end-users validate the system against business requirements. [[src:testing-slides#14]]

## Non-functional testing

Non-functional testing evaluates software's operational characteristics, not specific functions: **Performance** (speed, scalability), **Security** (vulnerabilities), **Usability** (ease of use), **Reliability**, **Maintainability**. [[src:testing-slides#15]]

## Developing a test case

For the requirement "Users must reset passwords via email":

1. **Preconditions**: User exists, email is valid.
2. **Steps**: Initiate reset, receive email, click link, enter new password.
3. **Expected Result**: Password successfully updated, user can log in with new password.

[[src:testing-slides#16]]
