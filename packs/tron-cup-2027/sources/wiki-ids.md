# Wikipedia: Intrusion detection system

- Source: https://en.wikipedia.org/wiki/Intrusion_detection_system
- Accessed: 2026-11-30
- Licence or terms: CC BY-SA 4.0


## Overview

Intrusion detection system - Wikipedia

Jump to content

From Wikipedia, the free encyclopedia

Network protection device or software

"Intrusion Detection" redirects here; not to be confused with intruder detection or Security alarm.

An intrusion detection system (IDS) is a device or software application that monitors a network or systems for malicious activity or policy violations.[1] Any intrusion activity or violation is typically either reported to an administrator or collected centrally using a security information and event management (SIEM) system. A SIEM system combines outputs from multiple sources and uses alarm filtering techniques to distinguish malicious activity from false alarms.[2]

IDS types range in scope from single computers to large networks.[3][4] The most common classifications are network intrusion detection systems (NIDS) and host-based intrusion detection systems (HIDS). A system that monitors important operating system files is an example of an HIDS, while a system that analyzes incoming network traffic is an example of an NIDS. It is also possible to classify IDS by detection approach. The most well-known variants are signature-based detection (recognizing bad patterns, such as exploitation attempts) and anomaly-based detection (detecting deviations from a model of "good" traffic, which often relies on machine learning). Another common variant is reputation-based detection (recognizing the potential threat according to the reputation scores). Some IDS products have the ability to respond to detected intrusions. Systems with response capabilities are typically referred to as an intrusion prevention system (IPS).[5] Intrusion detection systems can also serve specific purposes by augmenting them with custom tools, such as using a honeypot to attract and characterize malicious traffic.[6]

## Comparison with firewalls

[edit]

Although they both relate to network security, an IDS differs from a firewall in that a conventional network firewall (distinct from a next-generation firewall) uses a static set of rules to permit or deny network connections. It implicitly prevents intrusions, assuming an appropriate set of rules have been defined. Essentially, firewalls limit access between networks to prevent intrusion and do not signal an attack from inside the network. An IDS describes a suspected intrusion once it has taken place and signals an alarm. An IDS also watches for attacks that originate from within a system. This is traditionally achieved by examining network communications, identifying heuristics and patterns (often known as signatures) of common computer attacks, and taking action to alert operators. A system that terminates connections is called an intrusion prevention system, and performs access control like an application layer firewall.[7]

## Intrusion detection category

[edit]

IDS can be classified by where detection takes place (network or host) or the detection method that is employed (signature or anomaly-based).[8]

## Analyzed activity

[edit]

Network intrusion detection systems
[edit]

Network intrusion detection systems (NIDS) are placed at a strategic point or points within the network to monitor traffic to and from all devices on the network.[9] It performs an analysis of passing traffic on the entire subnet, and matches the traffic that is passed on the subnets to the library of known attacks. Once an attack is identified, or abnormal behavior is sensed, the alert can be sent to the administrator. NIDS function to safeguard every device and the entire network from unauthorized access.[10]

An example of an NIDS would be installing it on the subnet where firewalls are located in order to see if someone is trying to break into the firewall. Ideally one would scan all inbound and outbound traffic, however doing so might create a bottleneck that would impair the overall speed of the network. OPNET and NetSim are commonly used tools for simulating network intrusion detection systems. NID Systems are also capable of comparing signatures for similar packets to link and drop harmful detected packets which have a signature matching the records in the NIDS. When we classify the design of the NIDS according to the system interactivity property, there are two types: on-line and off-line NIDS, often referred to as inline and tap mode, respectively. On-line NIDS deals with the network in real time. It analyses the Ethernet packets and applies some rules, to decide if it is an attack or not. Off-line NIDS deals with stored data and passes it through some processes to decide if it is an attack or not.

NIDS can be also combined with other technologies to increase detection and prediction rates. Artificial Neural Network (ANN) based IDS are capable of analyzing huge volumes of data due to the hidden layers and non-linear modeling, however this process requires time due its complex structure.[10] This allows IDS to more efficiently recognize intrusion patterns.[11] Neural networks assist IDS in predicting attacks by learning from mistakes; ANN based IDS help develop an early warning system, based on two layers. The first layer accepts single values, while the second layer takes the first's layers output as input; the cycle repeats and allows the system to automatically recognize new unforeseen patterns in the network.[12] This system can average 99.9% detection and classification rate, based on research results of 24 network attacks, divided in four categories: DOS, Probe, Remote-to-Local, and user-to-root.[13]

Host intrusion detection systems
[edit]

Main article: Host-based intrusion detection system

Host intrusion detection systems (HIDS) run on individual hosts or devices on the network. A HIDS monitors the inbound and outbound packets from the device only and will alert the user or administrator if suspicious activity is detected. It takes a snapshot of existing system files and matches it to the previous snapshot. If the critical system files were modified or deleted, an alert is sent to the administrator to investigate. An example of HIDS usage can be seen on mission critical machines, which are not expected to change their configurations.[14][15]

## Detection method

[edit]

Signature-based
[edit]

Signature-based IDS is the detection of attacks by looking for specific patterns, such as byte sequences in network traffic, or known malicious instruction sequences used by malware.[16] This terminology originates from anti-virus software, which refers to these detected patterns as signatures. Although signature-based IDS can easily detect known attacks, it is difficult to detect new attacks, for which no pattern is available.[17]

In signature-based IDS, the signatures are released by a vendor for all its products. On-time updating of the IDS with the signature is a key aspect.

Anomaly-based
[edit]

Anomaly-based intrusion detection systems were primarily introduced to detect unknown attacks, in part due to the rapid development of malware. The basic approach is to use machine learning to create a model of trustworthy activity, and then compare new behavior against this model. Since these models can be trained according to the applications and hardware configurations, machine learning based method has a better generalized property in comparison to traditional signature-based IDS. Although this approach enables the detection of previously unknown attacks, it may suffer from false positives: previously unknown legitimate activity may also be classified as malicious. Most of the existing IDSs suffer from the time-consuming during detection process that degrades the performance of IDSs. Efficient feature selection algorithm makes the classification process used in detection more reliable.[18] Recent research has also explored deep learning approaches for anomaly-based intrusion detection, as these methods can learn complex traffic patterns and help identify previously unseen attacks more effectively.[19]

New types of what could be called anomaly-based intrusion detection systems are being viewed by Gartner as User and Entity Behavior Analytics (UEBA)[20] (an evolution of the user behavior analytics category) and network traffic analysis (NTA).[21] In particular, NTA deals with malicious insiders as well as targeted external attacks that have compromised a user machine or account. Gartner has noted that some organizations have opted for NTA over more traditional IDS.[22]

## Intrusion prevention

[edit]

Some systems may attempt to stop an intrusion attempt but this is neither required nor expected of a monitoring system. Intrusion detection and prevention systems (IDPS) are primarily focused on identifying possible incidents, logging information about them, and reporting attempts. In addition, organizations use IDPS for other purposes, such as identifying problems with security policies, documenting existing threats and deterring individuals from violating security policies. IDPS have become a necessary addition to the security infrastructure of nearly every organization.[23]

IDPS typically record information related to observed events, notify security administrators of important observed events and produce reports. Many IDPS can also respond to a detected threat by attempting to prevent it from succeeding. They use several response techniques, which involve the IDPS stopping the attack itself, changing the security environment (e.g. reconfiguring a firewall) or changing the attack's content.[23]

Intrusion prevention systems (IPS), also known as intrusion detection and prevention systems (IDPS), are network security appliances that monitor network or system activities for malicious activity. The main functions of intrusion prevention systems are to identify malicious activity, log information about this activity, report it and attempt to block or stop it.[23].

Intrusion prevention systems are considered extensions of intrusion detection systems because they both monitor network traffic and/or system activities for malicious activity. The main differences are, unlike intrusion detection systems, intrusion prevention systems are placed in-line and are able to actively prevent or block intrusions that are detected.[24]: 273 [25]: 289  IPS can take such actions as sending an alarm, dropping detected malicious packets, resetting a connection or blocking traffic from the offending IP address.[26] An IPS also can correct cyclic redundancy check (CRC) errors, defragment packet streams, mitigate TCP sequencing issues, and clean up unwanted transport and network layer options.[24]: 278 [27]

## Classification

[edit]

Intrusion prevention systems can be classified into four different types:[23][28]

- Network-based intrusion prevention system (NIPS): monitors the entire network for suspicious traffic by analyzing protocol activity.

- Wireless intrusion prevention system (WIPS): monitor a wireless network for suspicious traffic by analyzing wireless networking protocols.

- Network behavior analysis (NBA): examines network traffic to identify threats that generate unusual traffic flows, such as distributed denial of service (DDoS) attacks, certain forms of malware and policy violations.

- Host-based intrusion prevention system (HIPS): an installed software package which monitors a single host for suspicious activity by analyzing events occurring within that host.

## Detection methods

[edit]

The majority of intrusion prevention systems utilize one of three detection methods: signature-based, statistical anomaly-based, and stateful protocol analysis.[25]: 301 [29]

- Signature-based detection: Signature-based IDS monitors packets in the Network and compares with pre-configured and pre-determined attack patterns known as signatures. While it is the simplest and most effective method, it fails to detect unknown attacks and variants of known attacks.[30]

- Statistical anomaly-based detection: An IDS which is anomaly-based will monitor network traffic and compare it against an established baseline. The baseline will identify what is "normal" for that network – what sort of bandwidth is generally used and what protocols are used. It may however, raise a False Positive alarm for legitimate use of bandwidth if the baselines are not intelligently configured.[31] Ensemble models that use Matthews correlation co-efficient to identify unauthorized network traffic have obtained 99.73% accuracy.[32]

- Stateful protocol analysis detection: This method identifies deviations of protocol states by comparing observed events with "pre-determined profiles of generally accepted definitions of benign activity".[25] While it is capable of knowing and tracing the protocol states, it requires significant resources.[30]

## Placement

[edit]

The correct placement of intrusion detection systems is critical and varies depending on the network. The most common placement is behind the firewall, on the edge of a network. This practice provides the IDS with high visibility of traffic entering your network and will not receive any traffic between users on the network. The edge of the network is the point in which a network connects to the extranet. Another practice that can be accomplished if more resources are available is a strategy where a technician will place their first IDS at the point of highest visibility and depending on resource availability will place another at the next highest point, continuing that process until all points of the network are covered.[33]

If an IDS is placed beyond a network's firewall, its main purpose would be to defend against noise from the internet but, more importantly, defend against common attacks, such as port scans and network mapper. An IDS in this position would monitor layers 4 through 7 of the OSI model and would be signature-based. This is a very useful practice, because rather than showing actual breaches into the network that made it through the firewall, attempted breaches will be shown which reduces the amount of false positives. The IDS in this position also assists in decreasing the amount of time it takes to discover successful attacks against a network.[34]

Sometimes an IDS with more advanced features will be integrated with a firewall in order to be able to intercept sophisticated attacks entering the network. Examples of advanced features would include multiple security contexts in the routing level and bridging mode. All of this in turn potentially reduces cost and operational complexity.[34]

Another option for IDS placement is within the actual network. These will reveal attacks or suspicious activity within the network. Ignoring the security within a network can cause many problems, it will either allow users to bring about security risks or allow an attacker who has already broken into the network to roam around freely. Intense intranet security makes it difficult for even those hackers within the network to maneuver around and escalate their privileges.[34]

## Limitations

[edit]

- Noise can severely limit an intrusion detection system's effectiveness. Bad packets generated from software bugs, corrupt DNS data, and local packets that escaped can create a significantly high false-alarm rate.[35]

- It is not uncommon for the number of real attacks to be far below the number of false-alarms. Number of real attacks is often so far below the number of false-alarms that the real attacks are often missed and ignored.[35]

- Many attacks are geared for specific versions of software that are usually outdated. A constantly changing library of signatures is needed to mitigate threats. Outdated signature databases can leave the IDS vulnerable to newer strategies.[35]

- For signature-based IDS, there will be lag between a new threat discovery and its signature being applied to the IDS. During this lag time, the IDS will be unable to identify the threat.[31]

- It cannot compensate for weak identification and authentication mechanisms or for weaknesses in network protocols. When an attacker gains access due to weak authentication mechanisms then IDS cannot prevent the adversary from any malpractice.

- Encrypted packets are not processed by most intrusion detection devices. Therefore, the encrypted packet can allow an intrusion to the network that is undiscovered until more significant network intrusions have occurred.

- Intrusion detection software provides information based on the network address that is associated with the IP packet that is sent into the network. This is beneficial if the network address contained in the IP packet is accurate. However, the address that is contained in the IP packet could be faked or scrambled.

- Due to the nature of NIDS systems, and the need for them to analyse protocols as they are captured, NIDS systems can be susceptible to the same protocol-based attacks to which network hosts may be vulnerable. Invalid data and TCP/IP stack attacks may cause a NIDS to crash.[36]

- The security measures on cloud computing do not consider the variation of user's privacy needs.[37] They provide the same security mechanism for all users no matter if users are companies or an individual person.[37]

## Evasion techniques

[edit]

Main article: Intrusion detection system evasion techniques

There are a number of techniques which attackers are using, the following are considered 'simple' measures which can be taken to evade IDS:

- Fragmentation: by sending fragmented packets, the attacker will be under the radar and can easily bypass the detection system's ability to detect the attack signature.

- Avoiding defaults: The TCP port utilised by a protocol does not always provide an indication to the protocol which is being transported. For example, an IDS may expect to detect a trojan on port 12345. If an attacker had reconfigured it to use a different port, the IDS may not be able to detect the presence of the trojan.

- Coordinated, low-bandwidth attacks: coordinating a scan among numerous attackers (or agents) and allocating different ports or hosts to different attackers makes it difficult for the IDS to correlate the captured packets and deduce that a network scan is in progress.

- Address spoofing/proxying: attackers can increase the difficulty of the Security Administrators ability to determine the source of the attack by using poorly secured or incorrectly configured proxy servers to bounce an attack. If the source is spoofed and bounced by a server, it makes it very difficult for IDS to detect the origin of the attack.

- Pattern change evasion: IDS generally rely on 'pattern matching' to detect an attack. By changing the data used in the attack slightly, it may be possible to evade detection. For example, an Internet Message Access Protocol (IMAP) server may be vulnerable to a buffer overflow, and an IDS is able to detect the attack signature of 10 common attack tools. By modifying the payload sent by the tool, so that it does not resemble the data that the IDS expects, it may be possible to evade detection.

## Development

[edit]

The earliest preliminary IDS concept was delineated in 1980 by James P. Anderson at the National Security Agency and consisted of a set of tools intended to help administrators review audit trails.[38] User access logs, file access logs, and system event logs are examples of audit trails.

Fred Cohen noted in 1987 that it is impossible to detect an intrusion in every case, and that the resources needed to detect intrusions grow with the amount of usage.[39]

Dorothy E. Denning, assisted by Peter G. Neumann, published a model of an IDS in 1986 that formed the basis for many systems today.[40][41] Her model used statistics for anomaly detection, and resulted in an early IDS at SRI International named the Intrusion Detection Expert System (IDES), which ran on Sun workstations and could consider both user and network level data.[42] IDES had a dual approach with a rule-based Expert System to detect known types of intrusions plus a statistical anomaly detection component based on profiles of users, host systems, and target systems. The author of "IDES: An Intelligent System for Detecting Intruders", Teresa F. Lunt, proposed adding an artificial neural network as a third component. She said all three components could then report to a resolver. SRI followed IDES in 1993 with the Next-generation Intrusion Detection Expert System (NIDES).[43]

The Multics intrusion detection and alerting system (MIDAS), an expert system using P-BEST and Lisp, was developed in 1988 based on the work of Denning and Neumann.[44] Haystack was also developed in that year using statistics to reduce audit trails.[45]

In 1986 the National Security Agency started an IDS research transfer program under Rebecca Bace. Bace later published the seminal text on the subject, Intrusion Detection, in 2000.[46]

Wisdom & Sense (W&S) was a statistics-based anomaly detector developed in 1989 at the Los Alamos National Laboratory.[47] W&S created rules based on statistical analysis, and then used those rules for anomaly detection.

In 1990, the Time-based Inductive Machine (TIM) did anomaly detection using inductive learning of sequential user patterns in Common Lisp on a VAX 3500 computer.[48] The Network Security Monitor (NSM) performed masking on access matrices for anomaly detection on a Sun-3/50 workstation.[49] The Information Security Officer's Assistant (ISOA) was a 1990 prototype that considered a variety of strategies including statistics, a profile checker, and an expert system.[50] ComputerWatch at AT&T Bell Labs used statistics and rules for audit data reduction and intrusion detection.[51]

Then, in 1991, researchers at the University of California, Davis created a prototype Distributed Intrusion Detection System (DIDS), which was also an expert system.[52] The Network Anomaly Detection and Intrusion Reporter (NADIR), also in 1991, was a prototype IDS developed at the Los Alamos National Laboratory's Integrated Computing Network (ICN), and was heavily influenced by the work of Denning and Lunt.[53] NADIR used a statistics-based anomaly detector and an expert system.

The Lawrence Berkeley National Laboratory announced Bro in 1998, which used its own rule language for packet analysis from libpcap data.[54] Network Flight Recorder (NFR) in 1999 also used libpcap.[55]

APE was developed as a packet sniffer, also using libpcap, in November, 1998, and was renamed Snort one month later. Snort has since become the world's largest used IDS/IPS system with over 300,000 active users.[56] It can monitor both local systems, and remote capture points using the TZSP protocol.

The Audit Data Analysis and Mining (ADAM) IDS in 2001 used tcpdump to build profiles of rules for classifications.[57] In 2003, Yongguang Zhang and Wenke Lee argue for the importance of IDS in networks with mobile nodes.[58]

In 2015, Viegas and his colleagues [59] proposed an anomaly-based intrusion detection engine, aiming System-on-Chip (SoC) for applications in Internet of Things (IoT), for instance. The proposal applies machine learning for anomaly detection, providing energy-efficiency to a Decision Tree, Naive-Bayes, and k-Nearest Neighbors classifiers implementation in an Atom CPU and its hardware-friendly implementation in a FPGA.[60][61] In the literature, this was the first work that implement each classifier equivalently in software and hardware and measures its energy consumption on both. Additionally, it was the first time that was measured the energy consumption for extracting each features used to make the network packet classification, implemented in software and hardware.[62]

## See also

[edit]

- Application protocol-based intrusion detection system (APIDS)

- Artificial immune system

- Bypass switch

- Denial-of-service attack

- DNS analytics

- Extrusion detection

- Intrusion Detection Message Exchange Format

- Network detection and response (NDR)

- Protocol-based intrusion detection system (PIDS)

- Real-time adaptive security

- Security management

- ShieldsUp

- Software-defined protection

## References

[edit]

- ↑ "What is an Intrusion Detection System (IDS)?". Check Point Software Technologies. 2023. Retrieved 27 December 2023.

- ↑ Martellini, Maurizio; Malizia, Andrea (2017-10-30). Cyber and Chemical, Biological, Radiological, Nuclear, Explosives Challenges: Threats and Counter Efforts. Springer. ISBN 978-3-319-62108-1.

- ↑ Axelsson, S (2000). "Intrusion Detection Systems: A Survey and Taxonomy" (retrieved 21 May 2018)

- ↑ Hou, Yong; Zheng, Xue-feng (29–30 October 2010). "Quantum Self Organized Map-based intrusion detection system". 2010 International Conference on Artificial Intelligence and Education (ICAIE). pp. 140–145. doi:10.1109/ICAIE.2010.5641414. ISBN 978-1-4244-6935-2.

- ↑ Newman, R.C. (23 June 2009). Computer Security: Protecting Digital Resources. Jones & Bartlett Learning. ISBN 978-0-7637-5994-0. Retrieved 27 December 2023.

- ↑ Mohammed, Mohssen; Rehman, Habib-ur (2015-12-02). Honeypots and Routers: Collecting Internet Attacks. CRC Press. ISBN 978-1-4987-0220-1.

- ↑ Vacca, John R. (2013-08-26). Network and System Security. Elsevier. ISBN 978-0-12-416695-0.

- ↑ Vacca, John R. (2009-05-04). Computer and Information Security Handbook. Morgan Kaufmann. ISBN 978-0-08-092194-5.

- ↑ Bace, Rebecca Gurley; Mell, Peter (2001). Intrusion detection systems. [U.S. Dept. of Commerce, Technology Administration, National Institute of Standards and Technology]. OCLC 70689163.

- 1 2 Ahmad, Zeeshan; Shahid Khan, Adnan; Wai Shiang, Cheah; Abdullah, Johari; Ahmad, Farhan (2020-10-16). "Network intrusion detection system: A systematic study of machine learning and deep learning approaches". Transactions on Emerging Telecommunications Technologies. 32 (1) e4150. doi:10.1002/ett.4150. ISSN 2161-3915.

- ↑ Garzia, Fabio; Lombardi, Mara; Ramalingam, Soodamani (2017). "An integrated internet of everything — Genetic algorithms controller — Artificial neural networks framework for security/Safety systems management and support". 2017 International Carnahan Conference on Security Technology (ICCST). IEEE. pp. 1–6. doi:10.1109/ccst.2017.8167863. ISBN 978-1-5386-1585-0. S2CID 19805812.

- ↑ Vilela, Douglas W. F. L.; Lotufo, Anna Diva P.; Santos, Carlos R. (2018). "Fuzzy ARTMAP Neural Network IDS Evaluation applied for real IEEE 802.11w data base". 2018 International Joint Conference on Neural Networks (IJCNN). IEEE. pp. 1–7. doi:10.1109/ijcnn.2018.8489217. hdl:11449/187060. ISBN 978-1-5090-6014-6. S2CID 52987664.

- ↑ Dias, L. P.; Cerqueira, J. J. F.; Assis, K. D. R.; Almeida, R. C. (2017). "Using artificial neural network in intrusion detection systems to computer networks". 2017 9th Computer Science and Electronic Engineering (CEEC). IEEE. pp. 145–150. doi:10.1109/ceec.2017.8101615. ISBN 978-1-5386-3007-5. S2CID 24107983.

- ↑ Network World. IDG Network World Inc. 2003-09-15.

- ↑ Groom, Frank M.; Groom, Kevin; Jones, Stephan S. (2016-08-19). Network and Data Security for Non-Engineers. CRC Press. ISBN 978-1-315-35021-9.

- ↑ Brandon Lokesak (December 4, 2008). "A Comparison Between Signature Based and Anomaly Based Intrusion Detection Systems" (PPT). www.iup.edu.

- ↑ Douligeris, Christos; Serpanos, Dimitrios N. (2007-02-09). Network Security: Current Status and Future Directions. John Wiley & Sons. ISBN 978-0-470-09973-5.

- ↑ Rowayda, A. Sadek; M Sami, Soliman; Hagar, S Elsayed (November 2013). "Effective anomaly intrusion detection system based on neural network with indicator variable and rough set reduction". International Journal of Computer Science Issues. 10 (6).

- ↑ Assiri, Mohammed (2026-03-09). "Artificial intelligence-based intrusion detection and secure communication model for sustainable 6G-IoT networks". Scientific Reports. doi:10.1038/s41598-026-42664-z. ISSN 2045-2322.

- ↑ "Gartner report: Market Guide for User and Entity Behavior Analytics". September 2015.

- ↑ "Gartner: Hype Cycle for Infrastructure Protection, 2016".

- ↑ "Gartner: Defining Intrusion Detection and Prevention Systems". Retrieved 2016-09-20.

- 1 2 3 4 Scarfone, Karen; Mell, Peter (February 2007). "NIST – Guide to Intrusion Detection and Prevention Systems (IDPS)" (PDF). Computer Security Resource Center (800–94). doi:10.6028/NIST.SP.800-94. Retrieved 27 December 2023.

- 1 2 Newman, R.C. (19 February 2009). Computer Security: Protecting Digital Resources. Jones & Bartlett Learning. ISBN 978-0-7637-5994-0. Retrieved 27 December 2023.

- 1 2 3 Michael E. Whitman; Herbert J. Mattord (2009). Principles of Information Security. Cengage Learning EMEA. ISBN 978-1-4239-0177-8. Retrieved 25 June 2010.

- ↑ Tim Boyles (2010). CCNA Security Study Guide: Exam 640-553. John Wiley and Sons. p. 249. ISBN 978-0-470-52767-2. Retrieved 29 June 2010.

- ↑ Harold F. Tipton; Micki Krause (2007). Information Security Management Handbook. CRC Press. p. 1000. ISBN 978-1-4200-1358-0. Retrieved 29 June 2010.

- ↑ John R. Vacca (2010). Managing Information Security. Syngress. p. 137. ISBN 978-1-59749-533-2. Retrieved 29 June 2010.

- ↑ Engin Kirda; Somesh Jha; Davide Balzarotti (2009). Recent Advances in Intrusion Detection: 12th International Symposium, RAID 2009, Saint-Malo, France, September 23–25, 2009, Proceedings. Springer. p. 162. ISBN 978-3-642-04341-3. Retrieved 29 June 2010.

- 1 2 Liao, Hung-Jen; Richard Lin, Chun-Hung; Lin, Ying-Chih; Tung, Kuang-Yuan (2013-01-01). "Intrusion detection system: A comprehensive review". Journal of Network and Computer Applications. 36 (1): 16–24. doi:10.1016/j.jnca.2012.09.004. ISSN 1084-8045.

- 1 2 nitin.; Mattord, verma (2008). Principles of Information Security. Course Technology. pp. 290–301. ISBN 978-1-4239-0177-8.

- ↑ Nti, Isaac Kofi; Nyarko-Boateng, Owusu; Adekoya, Adebayo Felix; Arjun, R (December 2021). "Network Intrusion Detection with StackNet: A phi coefficient Based Weak Learner Selection Approach". 2021 22nd International Arab Conference on Information Technology (ACIT). pp. 1–11. doi:10.1109/ACIT53391.2021.9677338. ISBN 978-1-6654-1995-6. S2CID 246039483.

- ↑ "IDS Best Practices". cybersecurity.att.com. Retrieved 2020-06-26.

- 1 2 3 Pappas, Nicholas (2008-04-11). "Network IDS & IPS Deployment Strategies". SANS Institute. Retrieved 2025-04-24.

- 1 2 3 Anderson, Ross (2001). Security Engineering: A Guide to Building Dependable Distributed Systems. New York: John Wiley & Sons. pp. 387–388. ISBN 978-0-471-38922-4.

- ↑ Schupp, Steve (1 December 2000). "Limitations of Network Intrusion Detection" (PDF). Global Information Assurance Certification. Retrieved 17 December 2023.

- 1 2 Hawedi, Mohamed; Talhi, Chamseddine; Boucheneb, Hanifa (2018-09-01). "Multi-tenant intrusion detection system for public cloud (MTIDS)". The Journal of Supercomputing. 74 (10): 5199–5230. doi:10.1007/s11227-018-2572-6. ISSN 0920-8542. S2CID 52272540.

- ↑ Anderson, James P. (1980-04-15). "Computer Security Threat Monitoring and Surveillance" (PDF). csrc.nist.gov. Washington, PA, James P. Anderson Co. Archived (PDF) from the original on 2019-05-14. Retrieved 2021-10-12.

- ↑ David M. Chess; Steve R. White (2000). "An Undetectable Computer Virus" (PDF). Proceedings of Virus Bulletin Conference.

- ↑ Denning, Dorothy E., "An Intrusion Detection Model," Proceedings of the Seventh IEEE Symposium on Security and Privacy, May 1986, pages 119–131

- ↑ Denning, Dorothy E. (1987). "An Intrusion-Detection Model". IEEE Transactions on Software Engineering. SE-13 (2): 222–232. Bibcode:1987ITSEn..13..222D. doi:10.1109/TSE.1987.232894.

- ↑ Lunt, Teresa F., "IDES: An Intelligent System for Detecting Intruders," Proceedings of the Symposium on Computer Security; Threats, and Countermeasures; Rome, Italy, November 22–23, 1990, pages 110–121.

- ↑ Lunt, Teresa F., "Detecting Intruders in Computer Systems," 1993 Conference on Auditing and Computer Technology, SRI International

- ↑ Sebring, Michael M., and Whitehurst, R. Alan., "Expert Systems in Intrusion Detection: A Case Study," The 11th National Computer Security Conference, October, 1988

- ↑ Smaha, Stephen E., "Haystack: An Intrusion Detection System," The Fourth Aerospace Computer Security Applications Conference, Orlando, FL, December, 1988

- ↑ McGraw, Gary (May 2007). "Silver Bullet Talks with Becky Bace" (PDF). IEEE Security & Privacy. 5 (3): 6–9. Bibcode:2007ISPri...5c...6.. doi:10.1109/MSP.2007.70. Archived from the original (PDF) on 19 April 2017. Retrieved 18 April 2017.

- ↑ Vaccaro, H.S., and Liepins, G.E., "Detection of Anomalous Computer Session Activity," The 1989 IEEE Symposium on Security and Privacy, May, 1989

- ↑ Teng, Henry S., Chen, Kaihu, and Lu, Stephen C-Y, "Adaptive Real-time Anomaly Detection Using Inductively Generated Sequential Patterns," 1990 IEEE Symposium on Security and Privacy

- ↑ Heberlein, L. Todd, Dias, Gihan V., Levitt, Karl N., Mukherjee, Biswanath, Wood, Jeff, and Wolber, David, "A Network Security Monitor," 1990 Symposium on Research in Security and Privacy, Oakland, CA, pages 296–304

- ↑ Winkeler, J.R., "A UNIX Prototype for Intrusion and Anomaly Detection in Secure Networks," The Thirteenth National Computer Security Conference, Washington, DC., pages 115–124, 1990

- ↑ Dowell, Cheri, and Ramstedt, Paul, "The ComputerWatch Data Reduction Tool," Proceedings of the 13th National Computer Security Conference, Washington, D.C., 1990

- ↑ Snapp, Steven R, Brentano, James, Dias, Gihan V., Goan, Terrance L., Heberlein, L. Todd, Ho, Che-Lin, Levitt, Karl N., Mukherjee, Biswanath, Smaha, Stephen E., Grance, Tim, Teal, Daniel M. and Mansur, Doug, "DIDS (Distributed Intrusion Detection System) -- Motivation, Architecture, and An Early Prototype," The 14th National Computer Security Conference, October, 1991, pages 167–176.

- ↑ Jackson, Kathleen, DuBois, David H., and Stallings, Cathy A., "A Phased Approach to Network Intrusion Detection," 14th National Computing Security Conference, 1991

- ↑ Paxson, Vern, "Bro: A System for Detecting Network Intruders in Real-Time," Proceedings of the 7th USENIX Security Symposium, San Antonio, TX, 1998

- ↑ Amoroso, Edward, "Intrusion Detection: An Introduction to Internet Surveillance, Correlation, Trace Back, Traps, and Response," Intrusion.Net Books, Sparta, New Jersey, 1999, ISBN 0-9666700-7-8

- ↑ Kohlenberg, Toby (Ed.), Alder, Raven, Carter, Dr. Everett F. (Skip) Jr., Esler, Joel., Foster, James C., Jonkman Marty, Raffael, and Poor, Mike, "Snort IDS and IPS Toolkit," Syngress, 2007, ISBN 978-1-59749-099-3

- ↑ Barbara, Daniel, Couto, Julia, Jajodia, Sushil, Popyack, Leonard, and Wu, Ningning, "ADAM: Detecting Intrusions by Data Mining," Proceedings of the IEEE Workshop on Information Assurance and Security, West Point, NY, June 5–6, 2001

- ↑ Zhang, Yongguang; Lee, Wenke; Huang, Yi-An (2003). "Intrusion Detection Techniques for Mobile Wireless Networks" (PDF). ACM Winet.

- ↑ Viegas, E.; Santin, A. O.; Fran?a, A.; Jasinski, R.; Pedroni, V. A.; Oliveira, L. S. (2017-01-01). "Towards an Energy-Efficient Anomaly-Based Intrusion Detection Engine for Embedded Systems". IEEE Transactions on Computers. 66 (1): 163–177. Bibcode:2017ITCmp..66..163V. doi:10.1109/TC.2016.2560839. ISSN 0018-9340. S2CID 20595406.

- ↑ França, A. L.; Jasinski, R.; Cemin, P.; Pedroni, V. A.; Santin, A. O. (2015-05-01). "The energy cost of network security: A hardware vs. Software comparison". 2015 IEEE International Symposium on Circuits and Systems (ISCAS). pp. 81–84. doi:10.1109/ISCAS.2015.7168575. ISBN 978-1-4799-8391-9. S2CID 6590312.

- ↑ França, A. L. P. d; Jasinski, R. P.; Pedroni, V. A.; Santin, A. O. (2014-07-01). "Moving Network Protection from Software to Hardware: An Energy Efficiency Analysis". 2014 IEEE Computer Society Annual Symposium on VLSI. pp. 456–461. doi:10.1109/ISVLSI.2014.89. ISBN 978-1-4799-3765-3. S2CID 12284444.

- ↑ "Towards an Energy-Efficient Anomaly-Based Intrusion Detection Engine for Embedded Systems" (PDF). SecPLab.

 This article incorporates public domain material from Karen Scarfone, Peter Mell. Guide to Intrusion Detection and Prevention Systems, SP800-94 (PDF). National Institute of Standards and Technology. Retrieved 9 July 2025.

## Further reading

[edit]

- Bace, Rebecca Gurley (2000). Intrusion Detection. Indianapolis, IN: Macmillan Technical. ISBN 978-1-57870-185-8.

- Bezroukov, Nikolai (11 December 2008). "Architectural Issues of Intrusion Detection Infrastructure in Large Enterprises (Revision 0.82)". Softpanorama. Retrieved 30 July 2010.

- P.M. Mafra and J.S. Fraga and A.O. Santin (2014). "Algorithms for a distributed IDS in MANETs". Journal of Computer and System Sciences. 80 (3): 554–570. doi:10.1016/j.jcss.2013.06.011.

- Hansen, James V.; Benjamin Lowry, Paul; Meservy, Rayman; McDonald, Dan (2007). "Genetic programming for prevention of cyberterrorism through dynamic and evolving intrusion detection". Decision Support Systems. 43 (4): 1362–1374. doi:10.1016/j.dss.2006.04.004. SSRN 877981.

- Scarfone, Karen; Mell, Peter (February 2007). "NIST – Guide to Intrusion Detection and Prevention Systems (IDPS)" (PDF). Computer Security Resource Center (800–94). doi:10.6028/NIST.SP.800-94. Retrieved 27 December 2023.

- Singh, Abhishek. "Evasions In Intrusion Prevention Detection Systems". Virus Bulletin. Retrieved 1 April 2010.

- Dubey, Abhinav. "Implementation of Network Intrusion Detection System using Deep Learning". Medium. Retrieved 17 April 2021.

- Al_Ibaisi, T., Abu-Dalhoum, A. E.-L., Al-Rawi, M., Alfonseca, M., & Ortega, A. (n.d.). Network Intrusion Detection Using Genetic Algorithm to find Best DNA Signature. http://www.wseas.us/e-library/transactions/systems/2008/27-535.pdf

- Ibaisi, T. A., Kuhn, S., Kaiiali, M., & Kazim, M. (2023). Network Intrusion Detection Based on Amino Acid Sequence Structure Using Machine Learning. Electronics, 12(20), 4294. https://doi.org/10.3390/electronics12204294

## External links

[edit]

- Common vulnerabilities and exposures (CVE) by product

- NIST SP 800-83, Guide to Malware Incident Prevention and Handling

- NIST SP 800-94, Guide to Intrusion Detection and Prevention Systems (IDPS)

- v

- t

- e

Information security

Threats

- Adware

- Advanced persistent threat

- Arbitrary code execution

- Backdoors

- Bombs

- Fork

- Logic

- Time

- Zip

- Hardware backdoors

- Code injection

- Crimeware

- Cross-site scripting

- Cross-site leaks

- DOM clobbering

- History sniffing

- Cryptojacking

- Botnets

- Data breach

- Drive-by download

- Browser Helper Objects

- Viruses

- Data scraping

- Denial-of-service attack

- Eavesdropping

- Email fraud

- Email spoofing

- Exploits

- Fraudulent dialers

- Hacktivism

- Infostealer

- Insecure direct object reference

- Keystroke loggers

- Malware

- Payload

- Phishing

- Voice

- Polymorphic engine

- Privilege escalation

- Ransomware

- Rootkits

- Scareware

- Shellcode

- Spamming

- Social engineering

- Spyware

- Software bugs

- Trojan horses

- Hardware Trojans

- Remote access trojans

- Vulnerability

- Web shells

- Wiper

- Worms

- SQL injection

- Rogue security software

- Zombie

vectorial version

Defenses

- Application security

- Secure coding

- Secure by default

- Secure by design

- Misuse case

- Computer access control

- Authentication

- Multi-factor authentication

- Authorization

- Computer security software

- Antivirus software

- Security-focused operating system

- Data-centric security

- Software obfuscation

- Data masking

- Encryption

- Firewall

- Intrusion detection system

- Host-based intrusion detection system (HIDS)

- Anomaly detection

- Information security management

- Information risk management

- Security information and event management (SIEM)

- Runtime application self-protection

- Site isolation

- Scrubber Center

Cybersecurity domains

- Application security

- Cloud computing security

- Cryptography

- Data security

- Digital forensics

- Governance, risk, and compliance

- Identity and access management

- Malware analysis and reverse engineering

- Network security

- OT/ICS security

- Penetration testing

- Security architecture and engineering

- Security operations

- Threat intelligence

- Vulnerability management

Related

security

topics

- Computer security

- Automotive security

- Cybercrime

- Cybersex trafficking

- Computer fraud

- Cybergeddon

- Cyberterrorism

- Cyberwarfare

- Electronic warfare

- Information warfare

- Internet security

- Mobile security

- Copy protection

- Digital rights management

- v

- t

- e

Malware

Infectious malware

- Computer virus

- Computer worm

- List of computer worms

- Timeline of computer viruses and worms

Concealment

- Backdoor

- Clickjacking

- Man-in-the-browser

- Man-in-the-middle

- Rootkit

- Trojan horse

- Zombie computer

Malware for profit

- Adware

- Botnet

- Crimeware

- Fleeceware

- Form grabbing

- Fraudulent dialer

- Infostealer

- Keystroke logging

- Malbot

- Pay-per-install

- Privacy-invasive software

- Ransomware

- Rogue security software

- Scareware

- Spyware

- Web threats

By operating system

- Android malware

- Classic Mac OS viruses

- iOS malware

- Linux malware

- MacOS malware

- Macro virus

- Mobile malware

- Palm OS viruses

- HyperCard viruses

Protection

- Anti-keylogger

- Antivirus software

- Browser security

- Data loss prevention software

- Defensive computing

- Firewall

- Internet security

- Intrusion detection system

- Mobile security

- Network security

Countermeasures

- Computer and network surveillance

- Honeypot

- Operation: Bot Roast

-  Malware

Authority control databases

International

- GND

National

- United States

- France

- BnF data

- Israel

Other

- Yale LUX

Retrieved from "https://en.wikipedia.org/w/index.php?title=Intrusion_detection_system&oldid=1386183564"

Categories:

- Intrusion detection systems

- Computer network security

- System administration

Hidden categories:

- Articles with short description

- Short description is different from Wikidata

- CS1: long volume value

- Wikipedia articles incorporating text from the National Institute of Standards and Technology

Intrusion detection system

Add topic
