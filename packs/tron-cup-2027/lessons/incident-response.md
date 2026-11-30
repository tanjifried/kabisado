---
title: Incident Response
summary: "Level: Intermediate. Events versus incidents, the incident response life cycle phases named in NIST SP 800-61 (Preparation, Detection & Analysis, Containment, Eradication & Recovery, Post-Incident Activity), containment, eradication, recovery, lessons learned, incident reports and reporting, and the six NIST CSF 2.0 Functions (Govern, Identify, Protect, Detect, Respond, Recover) with their Categories, and investigation practice: reading an incident timeline, eradication versus recovery actions, what an incident report contains, evidence preservation and chain of custody, lessons learned actions, and triage of an incident queue."
---

## Events and incidents

An **event** is any observable occurrence that involves computing assets, including physical and virtual platforms, networks, services, and cloud environments. Examples are user login attempts, the installation of software updates, and an application responding to a transaction request. [[src:nist-sp800-61r3#10]]

**Adverse events** are any events associated with a negative consequence regardless of cause, including natural disasters, power failures, or cybersecurity attacks. The guide addresses only adverse cybersecurity events, and additional analysis is often needed to decide whether one indicates that an incident has occurred. [[src:nist-sp800-61r3#10]]

A **cybersecurity incident** (or simply incident) is "an occurrence that actually or imminently jeopardizes, without lawful authority, the integrity, confidentiality, or availability of information or an information system; or constitutes a violation or imminent threat of violation of law, security policies, security procedures, or acceptable use policies." [[src:nist-sp800-61r3#47]]

**Incident response** is defined in the glossary as the remediation or mitigation of violations of security policies and recommended practices. [[src:nist-sp800-61r3#47]]

## The incident response life cycle model

The source depicts the previous version's (SP 800-61r2) life cycle model as circular. It treated incident response as a separate set of activities performed by a separate team. Formal post-incident activities identified needed improvements and fed them into the preparation stage, starting the cycle again. Response was typically intermittent rather than continuous. [[src:nist-sp800-61r3#12]]

The source says that the situation has changed: incidents now occur frequently and cause far more damage, and recovery often takes weeks or months. Incident response is now a critical part of cybersecurity risk management that should be integrated across organizational operations. Lessons learned should often be shared as soon as they are identified, not delayed until after recovery concludes. [[src:nist-sp800-61r3#12]]

The new model is based on the six CSF 2.0 Functions. Preparation activities (Govern, Identify, Protect) are not part of the incident response itself. They are broader risk management activities that also support it. Incident response is Detect, Respond, and Recover. Continuous improvement is the Improvement Category (ID.IM) within Identify, fed by lessons from all Functions. [[src:nist-sp800-61r3#13]]

The source maps the previous model's phases to CSF 2.0 Functions. [[src:nist-sp800-61r3#14]]

| Previous life cycle phase (in the source's order) | CSF 2.0 Functions |
|---|---|
| Preparation | Govern, Identify (all Categories), Protect |
| Detection & Analysis | Detect, Identify (Improvement Category) |
| Containment, Eradication & Recovery | Respond, Recover, Identify (Improvement Category) |
| Post-Incident Activity | Identify (Improvement Category) |

[[src:nist-sp800-61r3#14]]

Gap: SP 800-61r3 does not present a six-phase list of its own. The phase names above (and Lessons Learned, below) are the ones the source uses. Containment, Eradication, and Recovery appear as a single previous-model phase and as separate outcomes in the CSF Respond and Recover Functions.

## Phase: Preparation

In the Community Profile, Preparation covers Govern, Identify, and Protect. These Functions support the incident response part of the profile. [[src:nist-sp800-61r3#18]]

Most of the elements in this part are not specific to executing incident response, so they have lower priorities for incident response and carry few recommendations. This does not mean they are unnecessary. [[src:nist-sp800-61r3#19]]

Policies belong here. Most incident response policies include a statement of management commitment, purpose and objectives, scope, definitions of events and incidents, roles and authorities, guidelines for prioritizing incidents, and performance measures. Procedures can be documented as playbooks, which provide actionable steps for various scenarios. [[src:nist-sp800-61r3#16]] [[src:nist-sp800-61r3#17]]

## Phase: Detection and Analysis

The Detect Function covers all of the monitoring and analysis activities that find and characterize potentially adverse events and, in turn, find cybersecurity incidents. [[src:nist-sp800-61r3#31]]

Continuous monitoring should involve networks and network services, computing hardware and software and their data, the physical environment, personnel activity and technology usage, and external service provider activities. [[src:nist-sp800-61r3#31]]

Adverse event analysis studies the data collected by monitoring to find possible attacks and compromises and to declare when an incident has occurred, which initiates incident response activities. The volume of events is high, so organizations should rely on technical solutions that filter large amounts of event data. [[src:nist-sp800-61r3#33]]

Incident reports are then triaged and validated. A preliminary review verifies that a cybersecurity incident has occurred and estimates its severity and the urgency needed to respond (RS.MA-02). [[src:nist-sp800-61r3#35]]

## Phase: Triage and prioritization (part of Respond)

Incident management means overseeing responses to all incidents and shifting priorities and resources as needed. Evaluating the overall risk from an incident and applying the appropriate prioritization are perhaps the most critical decision points. Incidents should not be handled on a first-come, first-served basis. [[src:nist-sp800-61r3#34]]

Examples of risk evaluation factors are asset criticality, functional impact of the incident, data impact of the incident, stage of observed activity, threat actor characterization, and recoverability. [[src:nist-sp800-61r3#35]]

Responses balance quick recovery against the need to observe the attacker or investigate more thoroughly, and every response strategy has trade-offs. [[src:nist-sp800-61r3#36]]

## Incident analysis

The Incident Analysis Category (RS.AN) focuses on investigating, determining, and documenting what happened during an incident, and how and why. [[src:nist-sp800-61r3#36]]

Handlers establish the sequence of events and the root cause, record the actions performed during the investigation with integrity and provenance preserved, collect incident data and metadata, and estimate and validate the incident's magnitude. [[src:nist-sp800-61r3#37]]

## Phase: Containment

The Respond Function's Incident Mitigation Category (RS.MI) covers activities performed to prevent expansion of an event and mitigate its effects. [[src:nist-sp800-61r3#40]]

**Containment** refers to preventing the expansion of an incident. It can prevent additional damage and avoid overwhelming the organization's resources, and most incidents require some form of containment. Examples are quarantining malware, moving a compromised endpoint to an isolated remediation network, or halting an infected container. [[src:nist-sp800-61r3#40]]

Redirecting an attacker to a sandbox to gather evidence delays containment and eradication and can be dangerous, so the team should first discuss it with the legal department. [[src:nist-sp800-61r3#40]]

## Phase: Eradication

**Eradication** refers to mitigating an incident's effects. After containment, it may be necessary to eliminate persistence mechanisms and entry points, such as deleting malware, disabling breached user accounts, and identifying and mitigating all exploited vulnerabilities. The recommendation is to identify all affected hosts and services so all flaws and weaknesses can be remediated. [[src:nist-sp800-61r3#41]]

## Phase: Recovery

The Recover Function covers assets and operations affected by a cybersecurity incident being restored. During recovery, personnel restore systems to normal operations, confirm they function normally, and (if applicable) remediate vulnerabilities to prevent similar incidents. [[src:nist-sp800-61r3#41]]

Recovery operations include restoring systems from clean backups, rebuilding systems, replacing compromised files with clean versions, installing patches, changing passwords, and tightening security controls. [[src:nist-sp800-61r3#41]]

Recovery plan execution (RC.RP) involves selecting, prioritizing, and performing recovery actions securely, verifying the integrity of recovered assets, declaring the end of incident recovery, and completing incident documentation. Backups and other restoration assets should be checked for integrity before use. [[src:nist-sp800-61r3#42]]

Recovery communication (RC.CO) continues the communication activities of RS.CO. [[src:nist-sp800-61r3#43]]

## Phase: Lessons Learned (Post-Incident Activity)

In the Community Profile, Table 2 covers Preparation (Govern, Identify, Protect) and Lessons Learned (Identify-Improvement). [[src:nist-sp800-61r3#18]]

The previous model's last phase is called Post-Incident Activity, mapped to the Identify Function's Improvement Category. [[src:nist-sp800-61r3#14]]

Improvements are often identified when creating follow-up reports for incidents or holding "lessons learned" meetings as recovery concludes, especially for a major incident. The meeting reviews what happened, what actions were taken, and how effective they were, and hears from all parties involved. [[src:nist-sp800-61r3#27]] [[src:nist-sp800-61r3#28]]

## Incident reports

The source gives no template or writing guide for an incident report, so this section is limited to what it states.

- Incident reports are triaged and validated, and a preliminary review verifies that an incident has occurred. [[src:nist-sp800-61r3#35]]
- Organizations should have ways for third parties to report possible incidents. [[src:nist-sp800-61r3#35]]
- The incident response status should be tracked for each incident, with an incident summary, related indicators of compromise, the status and expected time frame for each assigned action, and next steps. [[src:nist-sp800-61r3#35]]
- At the end of recovery, the recommendation is to prepare an after-action report that documents the incident itself, the response and recovery actions taken, and lessons learned (RC.RP-06). [[src:nist-sp800-61r3#42]]
- Incident response records can hold sensitive information, so confidentiality and integrity must be safeguarded and only authorized personnel should have access. [[src:nist-sp800-61r3#37]]

## Reporting and communication

The Incident Response Reporting and Communication Category (RS.CO) coordinates response activities with internal and external stakeholders as required by laws, regulations, or policies. Its activities tend to fall into four categories. [[src:nist-sp800-61r3#38]]

- **Incident coordination**: communicating current and planned response activities among internal and external parties with roles.
- **Incident notification**: formally informing affected customers, employees, partners, regulators, or others about a data breach or other incident.
- **Public communication**: communicating to the public about an incident's status, such as responding to media inquiries.
- **Incident information sharing**: sharing cybersecurity threat information with others, usually voluntarily.

[[src:nist-sp800-61r3#38]]

## The Community Profile

A CSF Community Profile is a baseline of CSF outcomes created and published to address shared interests and goals for reducing cybersecurity risk among a number of organizations. SP 800-61r3 defines one for cyber incident risk management. [[src:nist-sp800-61r3#18]]

Table 2 covers Preparation (Govern, Identify, and Protect) and Lessons Learned (Identify-Improvement). Table 3 covers Incident Response (Detect, Respond, and Recover). [[src:nist-sp800-61r3#18]]

Each row has a priority. **High** functions as a core incident response activity for most organizations. **Medium** directly supports incident response. **Low** indirectly supports it. Items in the last column are R (recommendation), C (consideration), or N (note). [[src:nist-sp800-61r3#18]]

## CSF 2.0: Functions and structure

The CSF Core is arranged by Function, then Category, and finally Subcategory. The Functions organize cybersecurity outcomes at their highest level. Each Function is named after a verb, and Categories are related outcomes that collectively comprise it. The order does not imply sequence or importance. [[src:nist-csf-2#8]] [[src:nist-csf-2#10]]

The Functions are shown as a wheel because they all relate to one another, and Govern is in the center because it informs how an organization implements the other five. [[src:nist-csf-2#9]]

The Functions should be addressed concurrently. Govern, Identify, Protect, and Detect actions happen continuously, while Respond and Recover actions should be ready at all times and happen when incidents occur. Govern, Identify, and Protect help prevent and prepare for incidents. Govern, Detect, Respond, and Recover help discover and manage them. [[src:nist-csf-2#10]]

### Govern (GV)

The organization's cybersecurity risk management strategy, expectations, and policy are established, communicated, and monitored. It informs what an organization may do to achieve and prioritize the outcomes of the other five Functions. [[src:nist-csf-2#8]]

Categories: Organizational Context (GV.OC), Risk Management Strategy (GV.RM), Roles, Responsibilities, and Authorities (GV.RR), Policy (GV.PO), Oversight (GV.OV), and Cybersecurity Supply Chain Risk Management (GV.SC). [[src:nist-csf-2#20]]

### Identify (ID)

The organization's current cybersecurity risks are understood. It covers assets, suppliers, and related risks, and also the identification of improvement opportunities for policies, plans, processes, procedures, and practices, which informs all six Functions. [[src:nist-csf-2#8]] [[src:nist-csf-2#9]]

Categories: Asset Management (ID.AM), Risk Assessment (ID.RA), and Improvement (ID.IM). [[src:nist-csf-2#20]]

### Protect (PR)

Safeguards to manage the organization's cybersecurity risks are used. It supports the ability to secure assets to prevent or lower the likelihood and impact of adverse cybersecurity events. [[src:nist-csf-2#9]]

Categories: Identity Management, Authentication, and Access Control (PR.AA), Awareness and Training (PR.AT), Data Security (PR.DS), Platform Security (PR.PS), and Technology Infrastructure Resilience (PR.IR). [[src:nist-csf-2#20]]

### Detect (DE)

Possible cybersecurity attacks and compromises are found and analyzed. It enables the timely discovery and analysis of anomalies, indicators of compromise, and other potentially adverse events, and supports successful incident response and recovery. [[src:nist-csf-2#9]]

Categories: **Continuous Monitoring (DE.CM)**, where assets are monitored to find anomalies, indicators of compromise, and other potentially adverse events. **Adverse Event Analysis (DE.AE)**, where those events are analyzed to characterize them and detect cybersecurity incidents. [[src:nist-csf-2#26]]

### Respond (RS)

Actions regarding a detected cybersecurity incident are taken. It supports the ability to contain the effects of incidents, and covers incident management, analysis, mitigation, reporting, and communication. [[src:nist-csf-2#9]]

Categories: **Incident Management (RS.MA)**: responses to detected incidents are managed. **Incident Analysis (RS.AN)**: investigations support effective response and forensics and recovery. **Incident Response Reporting and Communication (RS.CO)**: activities are coordinated with stakeholders. **Incident Mitigation (RS.MI)**: prevent expansion of an event and mitigate its effects, with the subcategories "Incidents are contained" (RS.MI-01) and "Incidents are eradicated" (RS.MI-02). [[src:nist-csf-2#27]]

### Recover (RC)

Assets and operations affected by a cybersecurity incident are restored. It supports the timely restoration of normal operations to reduce the effects of incidents and enable appropriate communication during recovery. [[src:nist-csf-2#9]]

Categories: **Incident Recovery Plan Execution (RC.RP)**: restoration activities are performed to ensure operational availability of systems and services affected by incidents. **Incident Recovery Communication (RC.CO)**: restoration activities are coordinated with internal and external parties. [[src:nist-csf-2#27]] [[src:nist-csf-2#28]]

## Investigation practice

These are the facts to use when you are handed a timeline, a ticket queue, a host listing or a draft report and asked what happened and what to do next. Where a source is silent, this section says so.

### Placing an action in the timeline

Containment actions prevent the expansion of an incident: quarantining malware, transferring a compromised endpoint to an isolated remediation network, or halting an infected container. [[src:nist-sp800-61r3#40]]

Redirecting an attacker to a sandbox to gather evidence delays containment and eradication and can be dangerous, because the attacker could escalate unauthorized access or compromise other systems. The team should first discuss it with the legal department. [[src:nist-sp800-61r3#40]]

Before a restored host returns to production, check restoration assets (backups) for indicators of compromise, file corruption and other integrity issues, check restored assets for indicators of compromise, and remediate the root causes of the incident. A host restored from an unchecked backup before the root cause is fixed can be reinfected. [[src:nist-sp800-61r3#42]]

### Eradication or recovery for a concrete action

Eradication follows containment and eliminates persistence mechanisms and entry points: deleting malware, disabling breached user accounts, and identifying and mitigating all exploited vulnerabilities. A service that is enabled to start a hidden binary at boot and calls out to an external address is a persistence mechanism, so deleting it is eradication. [[src:nist-sp800-61r3#41]]

Recovery operations include restoring systems from clean backups, rebuilding systems, replacing compromised files with clean versions, installing patches, changing passwords, and tightening security controls. So disabling a breached account is eradication, while changing passwords is a recovery operation. [[src:nist-sp800-61r3#41]]

Eradication also means identifying all affected hosts and services in the organization so that all flaws and weaknesses can be remediated. Finding the persistence on the first host is not the end of the scoping. [[src:nist-sp800-61r3#41]]

### What an incident report contains

The sources give no single report template. What they do state, piece by piece:

- An after-action report, prepared when recovery ends, documents the incident itself, the response and recovery actions taken, and lessons learned. [[src:nist-sp800-61r3#42]]
- Analysis establishes the sequence of events that occurred during the incident and which assets and resources were involved in each, and looks for the underlying or systemic root causes. [[src:nist-sp800-61r3#36]]
- While an incident is open, track a summary, related indicators of compromise, the status and expected time frame for each assigned action, and next steps. [[src:nist-sp800-61r3#35]]
- SP 800-86 describes reporting as presenting the results of the analysis, which may include describing the actions performed, what other actions are needed, and recommended improvements to policies, guidelines, procedures and tools. [[src:nist-sp800-86#25]]

The report depends on its reader and on what is known. When information is incomplete and an event has two or more plausible explanations, each should be given due consideration, using a methodical approach to prove or disprove each one. [[src:nist-sp800-86#30]]

Law enforcement involvement requires highly detailed reports of all information gathered and may require copies of all evidentiary data. A system administrator might want network traffic and related statistics in great detail. Senior management might want a high-level overview, such as a simplified visual of how the attack occurred and what should be done to prevent similar incidents. Reporting also identifies actionable information, such as a backdoor that could be used for future attacks or a worm scheduled to start spreading at a certain time. [[src:nist-sp800-86#31]]

### Evidence before containment and eradication

Volatile OS data can be collected only from a live system that has not been rebooted or shut down since the event. Powering off the system or even disconnecting it from the network can eliminate the opportunity to collect it, so the analyst should decide as quickly as possible whether it should be preserved. [[src:nist-sp800-86#53]]

When choosing which data sources to acquire first, weigh likely value, volatility, and the amount of effort required. In many cases, acquiring volatile data should be given priority over non-volatile data. [[src:nist-sp800-86#27]]

The containment decision should be based on policy and the risk posed, mitigating risk while maintaining the integrity of potential evidence whenever possible. The organization should also consider how each containment strategy affects its ability to operate, because significant downtime can mean substantial losses and disruption should be minimized. [[src:nist-sp800-86#29]]

### Chain of custody

When evidence may be used in legal or internal disciplinary proceedings, follow a clearly defined chain of custody: keep a log of every person who had physical custody of the evidence, document the actions they performed and at what time, store the evidence in a secure location when it is not being used, make a copy and perform examination and analysis using only the copied evidence, and verify the integrity of the original and the copy. If it is unclear whether evidence needs to be preserved, by default it generally should be preserved. [[src:nist-sp800-86#28]]

When making a bit stream image, compute and record the message digest of the original media before imaging. Afterwards compute the digest of the copy and compare it with the original's, then compute the original's digest again to verify that the imaging process did not alter the original, and document all results. [[src:nist-sp800-86#40]]

### Lessons learned actions

Improvements are identified across all CSF Functions (ID.IM). Those that affect incident response can be made to the incident response program itself (plan, policy, processes, procedures) or to other aspects of risk management, such as identifying TTPs that are not currently blocked by safeguards or flagged by detection technologies. Improvements are often identified through follow-up reports or "lessons learned" meetings as recovery concludes. [[src:nist-sp800-61r3#27]]

After changes to guidelines and procedures are implemented, all team members should be informed and frequently reminded of the proper procedures, and teams typically track changes and the current version of each document. [[src:nist-sp800-86#31]]

### Triage of an incident queue

Incidents should not be handled first-come, first-served. Triage, prioritization, escalation and elevation should be based on a set of risk evaluation factors. [[src:nist-sp800-61r3#34]]

Example factors are asset criticality, functional impact, data impact, stage of observed activity, threat actor characterization, and recoverability. A more detailed review categorizes incidents by type, for example data breach, ransomware, account takeover, or denial of service. [[src:nist-sp800-61r3#35]]
