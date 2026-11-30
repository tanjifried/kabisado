# MITRE ATT&CK: Brute Force (T1110, T1110.001, T1110.003)

- Source: https://attack.mitre.org/techniques/T1110/
- Source: https://attack.mitre.org/techniques/T1110/001/
- Source: https://attack.mitre.org/techniques/T1110/003/
- Accessed: 2026-11-30
- Licence or terms: © 2026 The MITRE Corporation. This work is reproduced and distributed with the permission of The MITRE Corporation. Licence: MITRE ATT&CK Terms of Use, https://attack.mitre.org/resources/legal-and-branding/terms-of-use/


## T1110 Brute Force / Overview

Brute Force, Technique T1110 - Enterprise | MITRE ATT&CK®

- Home

- Techniques

- Enterprise

- Brute Force

Brute Force

 Sub-techniques (4)

 ID
 Name

 T1110.001

 Password Guessing

 T1110.002

 Password Cracking

 T1110.003

 Password Spraying

 T1110.004

 Credential Stuffing

Adversaries may use brute force techniques to gain access to accounts when passwords are unknown or when password hashes are obtained.[1] Without knowledge of the password for an account or set of accounts, an adversary may systematically guess the password using a repetitive or iterative mechanism.[2] Brute forcing passwords can take place via interaction with a service that will check the validity of those credentials or offline against previously acquired credential data, such as password hashes.

Brute forcing credentials may take place at various points during a breach. For example, adversaries may attempt to brute force access to Valid Accounts within a victim environment leveraging knowledge gathered from other post-compromise behaviors such as OS Credential Dumping, Account Discovery, or Password Policy Discovery. Adversaries may also combine brute forcing activity with behaviors such as External Remote Services as part of Initial Access.

If an adversary guesses the correct password but fails to log in to a compromised account due to location-based conditional access policies, they may change their infrastructure until they match the victim’s location and therefore bypass those policies.[3]

 ID: T1110

 Sub-techniques:
 T1110.001, T1110.002, T1110.003, T1110.004

 ⓘ

 Tactic:
 Credential Access

 ⓘ

 Platforms: Containers, ESXi, IaaS, Identity Provider, Linux, Network Devices, Office Suite, SaaS, Windows, macOS

 Contributors: Alfredo Oliveira, Trend Micro; David Fiser, @anu4is, Trend Micro; Ed Williams, Trustwave, SpiderLabs; Magno Logan, @magnologan, Trend Micro; Mohamed Kmal; ReliaQuest; Yossi Weizman, Azure Defender Research Team

 Version: 2.8

 Created: 31 May 2017

 Last Modified: 03 November 2026

 Version Permalink

 Live Version

## T1110 Brute Force / Procedure Examples

ID
 Name
 Description

 C0025

 2016 Ukraine Electric Power Attack

During the 2016 Ukraine Electric Power Attack, Sandworm Team used a script to attempt RPC authentication against a number of hosts.[2]

 G1030

 Agrius

Agrius engaged in various brute forcing activities via SMB in victim environments.[4]

 C0064

 AI-Assisted Breach of Mexico's Government Infrastructure

During the AI-Assisted Breach of Mexico's Government Infrastructure, the adversary tasked Claude Code with attempting to brute force SSH connections to systems. [5]

 G0007

 APT28

APT28 can perform brute force attacks to obtain credentials.[6][1][7]

 G0082

 APT38

APT38 has used brute force techniques to attempt account access when passwords are unknown or when password hashes are unavailable.[8]

 G0087

 APT39

APT39 has used Ncrack to reveal credentials.[9]

 G0096

 APT41

APT41 performed password brute-force attacks on the local admin account.[10]

 S0572

 Caterpillar WebShell

Caterpillar WebShell has a module to perform brute force attacks on a system.[11]

 S0220

 Chaos

Chaos conducts brute force attacks against SSH services to gain initial access.[12]

 S0488

 CrackMapExec

CrackMapExec can brute force supplied user credentials across a network range.[13]

 G0105

 DarkVishnya

DarkVishnya used brute-force attack to obtain login data.[14]

 G0035

 Dragonfly

Dragonfly has attempted to brute force credentials to gain access.[15]

 G1003

 Ember Bear

Ember Bear used the su-bruteforce tool to brute force specific users using the su command.[16]

 G0053

 FIN5

FIN5 has has used the tool GET2 Penetrator to look for remote login and hard-coded credentials.[17][18]

 G0117

 Fox Kitten

Fox Kitten has brute forced RDP credentials.[19]

 G1001

 HEXANE

HEXANE has used brute force attacks to compromise valid credentials.[20]

 S0599

 Kinsing

Kinsing has attempted to brute force hosts over SSH.[21]

 G0049

 OilRig

OilRig has used brute force techniques to obtain credentials.[22][23]

 C0022

 Operation Dream Job

During Operation Dream Job, Lazarus Group performed brute force attacks against administrator accounts.[24]

 S0378

 PoshC2

PoshC2 has modules for brute forcing local administrator and AD user accounts.[25]

 S0583

 Pysa

Pysa has used brute force attempts against a central management console, as well as some Active Directory accounts.[26]

 S0650

 QakBot

QakBot can conduct brute force attacks to capture credentials.[27][28][29]

 G1057

 ShinyHunters

ShinyHunters has performed brute force attacks against edge devices, such as VPNs or firewall solutions.[30]

 G1053

 Storm-0501

Storm-0501 has leveraged brute force attacks to obtain credentials.[31]

 G0010

 Turla

Turla may attempt to connect to systems within a victim's network using net use commands and a predefined list or collection of passwords.[32]

 G1055

 VOID MANTICORE

VOID MANTICORE has conducted brute-force attempts against organizational VPN infrastructure.[33]

## T1110 Brute Force / Mitigations

ID
 Mitigation
 Description

 M1036

 Account Use Policies

Set account lockout policies after a certain number of failed login attempts to prevent passwords from being guessed. Too strict a policy may create a denial of service condition and render environments un-usable, with all accounts used in the brute force being locked-out. Use conditional access policies to block logins from non-compliant devices or from outside defined organization IP ranges.[34] Consider blocking risky authentication requests, such as those originating from anonymizing services/proxies.[35]

 M1032

 Multi-factor Authentication

Use multi-factor authentication. Where possible, also enable multi-factor authentication on externally facing services.

 M1027

 Password Policies

Refer to NIST guidelines when creating password policies.[36]

 M1018

 User Account Management

Proactively reset accounts that are known to be part of breached credentials either immediately, or after detecting bruteforce attempts.

## T1110 Brute Force / Detection Strategy

ID
 Name
 Analytic ID
 Analytic Description

 DET0463

 Brute Force Authentication Failures with Multi-Platform Log Correlation

 AN1275

High volume of failed logon attempts followed by a successful one from a suspicious user, host, or timeframe

 AN1276

Multiple authentication failures for valid or invalid users followed by success from same IP/user

 AN1277

Password spraying or brute force attempts across user pool within short time intervals

 AN1278

Multiple failed authentications in unified logs (e.g., loginwindow or sshd)

 AN1279

Excessive login attempts followed by success from SaaS apps like O365, Dropbox, etc.

## T1110 Brute Force / References

-

 Hacquebord, F., Remorin, L. (2020, December 17). Pawn Storm’s Lack of Sophistication as a Strategy. Retrieved January 13, 2021.

-

 Joe Slowik. (2018, October 12). Anatomy of an Attack: Detecting and Defeating CRASHOVERRIDE. Retrieved December 18, 2020.

-

 Hayden Evans. (2024, April 4). Health Care Social Engineering Campaign. Retrieved May 22, 2025.

-

 Or Chechik, Tom Fakterman, Daniel Frank & Assaf Dahan. (2023, November 6). Agonizing Serpens (Aka Agrius) Targeting the Israeli Higher Education and Tech Sectors. Retrieved May 22, 2024.

-

 Eyal Sela. (2026, April). The AI-Assisted Breach of Mexico's Government Infrastructure. Retrieved September 2, 2026.

-

 Hacquebord, F. (n.d.). Pawn Storm in 2019 A Year of Scanning and Credential Phishing on High-Profile Targets. Retrieved December 29, 2020.

-

 Burt, T. (2020, September 10). New cyberattacks targeting U.S. elections. Retrieved March 24, 2021.

-

 DHS/CISA. (2020, August 26). FASTCash 2.0: North Korea's BeagleBoyz Robbing Banks. Retrieved September 29, 2021.

-

 Hawley et al. (2019, January 29). APT39: An Iranian Cyber Espionage Group Focused on Personal Information. Retrieved February 19, 2019.

-

 Fraser, N., et al. (2019, August 7). Double DragonAPT41, a dual espionage and cyber crime operation APT41. Retrieved September 23, 2019.

-

 ClearSky Cyber Security. (2021, January). “Lebanese Cedar” APT Global Lebanese Espionage Campaign Leveraging Web Servers. Retrieved February 10, 2021.

-

 Sebastian Feldmann. (2018, February 14). Chaos: a Stolen Backdoor Rising Again. Retrieved March 5, 2018.

-

 byt3bl33d3r. (2018, September 8). SMB: Command Reference. Retrieved July 17, 2020.

-

 Golovanov, S. (2018, December 6). DarkVishnya: Banks attacked through direct connection to local network. Retrieved May 15, 2020.

-

 CISA. (2020, December 1). Russian State-Sponsored Advanced Persistent Threat Actor Compromises U.S. Government Targets. Retrieved December 9, 2021.

-

 US Cybersecurity & Infrastructure Security Agency et al. (2024, September 5). Russian Military Cyber Actors Target U.S. and Global Critical Infrastructure. Retrieved September 6, 2024.

-

 Higgins, K. (2015, October 13). Prolific Cybercrime Gang Favors Legit Login Credentials. Retrieved October 4, 2017.

-

 Bromiley, M. and Lewis, P. (2016, October 7). Attacking the Hospitality and Gaming Industries: Tracking an Attacker Around the World in 7 Years. Retrieved October 6, 2017.

-

 ClearSky. (2020, December 17). Pay2Key Ransomware – A New Campaign by Fox Kitten. Retrieved December 21, 2020.

-

 SecureWorks 2019, August 27 LYCEUM Takes Center Stage in Middle East Campaign Retrieved. 2019/11/19

-

 Singer, G. (2020, April 3). Threat Alert: Kinsing Malware Attacks Targeting Container Environments. Retrieved April 1, 2021.

-

 Davis, S. and Caban, D. (2017, December 19). APT34 - New Targeted Attack in the Middle East. Retrieved December 20, 2017.

-

 Kessem, L. (2019, December 4). New Destructive Wiper ZeroCleare Targets Energy Sector in the Middle East. Retrieved September 4, 2024.

-

 Breitenbacher, D and Osis, K. (2020, June 17). OPERATION IN(TER)CEPTION: Targeted Attacks Against European Aerospace and Military Companies. Retrieved December 20, 2021.

-

 Nettitude. (2018, July 23). Python Server for PoshC2. Retrieved April 23, 2019.

-

 CERT-FR. (2020, April 1). ATTACKS INVOLVING THE MESPINOZA/PYSA RANSOMWARE. Retrieved March 1, 2021.

-

 Sette, N. et al. (2020, June 4). Qakbot Malware Now Exfiltrating Emails for Sophisticated Thread Hijacking Attacks. Retrieved September 27, 2021.

-

 CS. (2020, October 7). Duck Hunting with Falcon Complete: A Fowl Banking Trojan Evolves, Part 2. Retrieved September 27, 2021.

-

 Kuzmenko, A. et al. (2021, September 2). QakBot technical analysis. Retrieved September 27, 2021.

-

 Büyükkaya, A. (2025, September 22). ShinyHunters Calling: Financially Motivated Data Extortion Group Targeting Enterprise Cloud Applications. Retrieved May 18, 2026.

-

 Microsoft Threat Intelligence. (2024, September 26). Storm-0501: Ransomware attacks expanding to hybrid cloud environments. Retrieved October 19, 2025.

-

 Kaspersky Lab's Global Research and Analysis Team. (2014, August 7). The Epic Turla Operation: Solving some of the mysteries of Snake/Uroburos. Retrieved December 11, 2014.

-

 Check Point Research. (2026, March 12). “Handala Hack” – Unveiling Group’s Modus Operandi. Retrieved April 20, 2026.

-

 Microsoft. (2022, December 14). Conditional Access templates. Retrieved February 21, 2023.

-

 Moussa Diallo and Brett Winterford. (2024, April 26). How to Block Anonymizing Services using Okta. Retrieved May 28, 2024.

-

 Temoshok, D., et al. (July 2025). SP 800-63-4, Digital Identity Guidelines. Retrieved July 29, 2026.

×

 Core ATT&CK Objects

 Matrices
 Tactics
 Techniques
 Sub-Techniques

 Defenses

 Mitigations
 Assets
 Detection Strategies
 Analytics
 Data Components

 CTI

 Groups
 Software
 Campaigns

 Reference

 Resources

 Domains

 Enterprise
 Mobile
 ICS

## T1110.001 Password Guessing / Overview

Brute Force: Password Guessing, Sub-technique T1110.001 - Enterprise | MITRE ATT&CK®

- Home

- Techniques

- Enterprise

- Brute Force

- Password Guessing

Brute Force: Password Guessing

 Other sub-techniques of Brute Force
 (4)

 ID
 Name

 T1110.001

 Password Guessing

 T1110.002

 Password Cracking

 T1110.003

 Password Spraying

 T1110.004

 Credential Stuffing

Adversaries with no prior knowledge of legitimate credentials within the system or environment may guess passwords to attempt access to accounts. Without knowledge of the password for an account, an adversary may opt to systematically guess the password using a repetitive or iterative mechanism. An adversary may guess login credentials without prior knowledge of system or environment passwords during an operation by using a list of common passwords. Password guessing may or may not take into account the target's policies on password complexity or use policies that may lock accounts out after a number of failed attempts.

Guessing passwords can be a risky option because it could cause numerous authentication failures and account lockouts, depending on the organization's login failure policies.[1]

Typically, management services over commonly used ports are used when guessing passwords. Commonly targeted services include the following:

- SSH (22/TCP)

- Telnet (23/TCP)

- FTP (21/TCP)

- NetBIOS / SMB / Samba (139/TCP & 445/TCP)

- LDAP (389/TCP)

- Kerberos (88/TCP)

- RDP / Terminal Services (3389/TCP)

- HTTP/HTTP Management Services (80/TCP & 443/TCP)

- MSSQL (1433/TCP)

- Oracle (1521/TCP)

- MySQL (3306/TCP)

- VNC (5900/TCP)

- SNMP (161/UDP and 162/TCP/UDP)

In addition to management services, adversaries may "target single sign-on (SSO) and cloud-based applications utilizing federated authentication protocols," as well as externally facing email applications, such as Office 365.[2] Further, adversaries may abuse network device interfaces (such as wlanAPI) to brute force accessible wifi-router(s) via wireless authentication protocols.[3]

In default environments, LDAP and Kerberos connection attempts are less likely to trigger events over SMB, which creates Windows "logon failure" event ID 4625.

 ID: T1110.001

 Sub-technique of:
 T1110

 ⓘ

 Tactic:
 Credential Access

 ⓘ

 Platforms: Containers, ESXi, IaaS, Identity Provider, Linux, Network Devices, Office Suite, SaaS, Windows, macOS

 Contributors: Microsoft Threat Intelligence Center (MSTIC); Mohamed Kmal

 Version: 1.7

 Created: 11 February 2020

 Last Modified: 03 November 2026

 Version Permalink

 Live Version

## T1110.001 Password Guessing / Procedure Examples

ID
 Name
 Description

 G0007

 APT28

APT28 has used a brute-force/password-spray tooling that operated in two modes: in brute-force mode it typically sent over 300 authentication attempts per hour per targeted account over the course of several hours or days.[4] APT28 has also used a Kubernetes cluster to conduct distributed, large-scale password guessing attacks.[5]

 G0016

 APT29

APT29 has successfully conducted password guessing attacks against a list of mailboxes.[6]

 S0020

 China Chopper

China Chopper's server component can perform brute force password guessing against authentication portals.[7]

 S0488

 CrackMapExec

CrackMapExec can brute force passwords for a specified user on a single target system or across an entire network.[8]

 S0367

 Emotet

Emotet has been observed using a hard coded list of passwords to brute force user accounts. [9][10][11][12][13][14]

 S0698

 HermeticWizard

HermeticWizard can use a list of hardcoded credentials in attempt to authenticate to SMB shares.[15]

 S0532

 Lucifer

Lucifer has attempted to brute force TCP ports 135 (RPC) and 1433 (MSSQL) with the default username or list of usernames and passwords.[16]

 S0598

 P.A.S. Webshell

P.A.S. Webshell can use predefined users and passwords to execute brute force attacks against SSH, FTP, POP3, MySQL, MSSQL, and PostgreSQL services.[17]

 S0453

 Pony

Pony has used a small dictionary of common passwords against a collected list of local accounts.[18]

 G1045

 Salt Typhoon

Salt Typhoon has used weak credentials to gain access to victim devices.[19]

 S0374

 SpeakUp

SpeakUp can perform brute forcing using a pre-defined list of usernames and passwords in an attempt to log in to administrative panels. [20]

 G1055

 VOID MANTICORE

VOID MANTICORE has conducted password guessing to gain initial access.[21]

 S0341

 Xbash

Xbash can obtain a list of weak passwords from the C2 server to use for brute forcing as well as attempt to brute force services with open ports.[22][23]

## T1110.001 Password Guessing / Mitigations

ID
 Mitigation
 Description

 M1036

 Account Use Policies

Set account lockout policies after a certain number of failed login attempts to prevent passwords from being guessed. Too strict a policy may create a denial of service condition and render environments un-usable, with all accounts used in the brute force being locked-out. Use conditional access policies to block logins from non-compliant devices or from outside defined organization IP ranges.[24] Consider blocking risky authentication requests, such as those originating from anonymizing services/proxies.[25]

 M1032

 Multi-factor Authentication

Use multi-factor authentication. Where possible, also enable multi-factor authentication on externally facing services.

 M1027

 Password Policies

Refer to NIST guidelines when creating password policies. [26]

 M1051

 Update Software

Upgrade management services to the latest supported and compatible version. Specifically, any version providing increased password complexity or policy enforcement preventing default or weak passwords.

## T1110.001 Password Guessing / Detection Strategy

ID
 Name
 Analytic ID
 Analytic Description

 DET0551

 Password Guessing via Multi-Source Authentication Failure Correlation

 AN1521

Series of authentication failures (Event ID 4625) targeting the same or similar user accounts over time from one or more remote IPs

 AN1522

Repeated failed SSH login attempts followed by a possible success from the same remote host

 AN1523

Series of failed logins from loginwindow or sshd with repeated usernames or password prompts

 AN1524

Multiple failed sign-in attempts from external sources across many users followed by success from the same IP

 AN1525

Login attempt failures over SNMP, Telnet, or SSH interface, often reflected in logs or syslog events

 AN1526

Password guessing attempts against web-based apps (e.g., Dropbox, Google Workspace) reflected in API or sign-in logs

## T1110.001 Password Guessing / References

-

 Cylance. (2014, December). Operation Cleaver. Retrieved September 14, 2017.

-

 US-CERT. (2018, March 27). TA18-068A Brute Force Attacks Conducted by Cyber Actors. Retrieved October 2, 2019.

-

 Cybercrime & Digital Threat Team. (2020, February 13). Emotet Now Spreads via Wi-Fi. Retrieved February 16, 2022.

-

 Microsoft Threat Intelligence Center (MSTIC). (2020, September 10). STRONTIUM: Detecting new patterns in credential harvesting. Retrieved September 11, 2020.

-

 NSA, CISA, FBI, NCSC. (2021, July). Russian GRU Conducting Global Brute Force Campaign to Compromise Enterprise and Cloud Environments. Retrieved July 26, 2021.

-

 Douglas Bienstock. (2022, August 18). You Can’t Audit Me: APT29 Continues Targeting Microsoft 365. Retrieved February 23, 2023.

-

 FireEye. (2018, March 16). Suspected Chinese Cyber Espionage Group (TEMP.Periscope) Targeting U.S. Engineering and Maritime Industries. Retrieved April 11, 2018.

-

 byt3bl33d3r. (2018, September 8). SMB: Command Reference. Retrieved July 17, 2020.

-

 Smith, A.. (2017, December 22). Protect your network from Emotet Trojan with Malwarebytes Endpoint Security. Retrieved January 17, 2019.

-

 Symantec. (2018, July 18). The Evolution of Emotet: From Banking Trojan to Threat Distributor. Retrieved March 25, 2019.

-

 US-CERT. (2018, July 20). Alert (TA18-201A) Emotet Malware. Retrieved March 25, 2019.

-

 Mclellan, M.. (2018, November 19). Lazy Passwords Become Rocket Fuel for Emotet SMB Spreader. Retrieved March 25, 2019.

-

 CIS. (2018, December 12). MS-ISAC Security Primer- Emotet. Retrieved March 25, 2019.

-

 Binary Defense. (n.d.). Emotet Evolves With new Wi-Fi Spreader. Retrieved September 8, 2023.

-

 ESET. (2022, March 1). IsaacWiper and HermeticWizard: New wiper and worm targetingUkraine. Retrieved April 10, 2022.

-

 Hsu, K. et al. (2020, June 24). Lucifer: New Cryptojacking and DDoS Hybrid Malware Exploiting High and Critical Vulnerabilities to Infect Windows Devices. Retrieved November 16, 2020.

-

 ANSSI. (2021, January 27). SANDWORM INTRUSION SET CAMPAIGN TARGETING CENTREON SYSTEMS. Retrieved March 30, 2021.

-

 hasherezade. (2016, April 11). No money, but Pony! From a mail to a trojan horse. Retrieved May 21, 2020.

-

 CISA. (2025, September 3). Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide to Feed Global Espionage System. Retrieved September 22, 2026.

-

 Check Point Research. (2019, February 4). SpeakUp: A New Undetected Backdoor Linux Trojan. Retrieved April 17, 2019.

-

 DomainTools Investigations. (2026, April 6). Handala: MOIS Linked Cyber Influence Ecosystem Threat Intelligence Assessment. Retrieved April 20, 2026.

-

 Xiao, C. (2018, September 17). Xbash Combines Botnet, Ransomware, Coinmining in Worm that Targets Linux and Windows. Retrieved November 14, 2018.

-

 Trend Micro. (2018, September 19). New Multi-Platform Xbash Packs Obfuscation, Ransomware, Coinminer, Worm and Botnet. Retrieved June 4, 2019.

-

 Microsoft. (2022, December 14). Conditional Access templates. Retrieved February 21, 2023.

-

 Moussa Diallo and Brett Winterford. (2024, April 26). How to Block Anonymizing Services using Okta. Retrieved May 28, 2024.

-

 Temoshok, D., et al. (July 2025). SP 800-63-4, Digital Identity Guidelines. Retrieved July 29, 2026.

×

 Core ATT&CK Objects

 Matrices
 Tactics
 Techniques
 Sub-Techniques

 Defenses

 Mitigations
 Assets
 Detection Strategies
 Analytics
 Data Components

 CTI

 Groups
 Software
 Campaigns

 Reference

 Resources

 Domains

 Enterprise
 Mobile
 ICS

## T1110.003 Password Spraying / Overview

Brute Force: Password Spraying, Sub-technique T1110.003 - Enterprise | MITRE ATT&CK®

- Home

- Techniques

- Enterprise

- Brute Force

- Password Spraying

Brute Force: Password Spraying

 Other sub-techniques of Brute Force
 (4)

 ID
 Name

 T1110.001

 Password Guessing

 T1110.002

 Password Cracking

 T1110.003

 Password Spraying

 T1110.004

 Credential Stuffing

Adversaries may use a single or small list of commonly used passwords against many different accounts to attempt to acquire valid account credentials. Password spraying uses one password (e.g. 'Password01'), or a small list of commonly used passwords, that may match the complexity policy of the domain. Logins are attempted with that password against many different accounts on a network to avoid account lockouts that would normally occur when brute forcing a single account with many passwords.[1]

Typically, management services over commonly used ports are used when password spraying. Commonly targeted services include the following:

- SSH (22/TCP)

- Telnet (23/TCP)

- FTP (21/TCP)

- NetBIOS / SMB / Samba (139/TCP & 445/TCP)

- LDAP (389/TCP)

- Kerberos (88/TCP)

- RDP / Terminal Services (3389/TCP)

- HTTP/HTTP Management Services (80/TCP & 443/TCP)

- MSSQL (1433/TCP)

- Oracle (1521/TCP)

- MySQL (3306/TCP)

- VNC (5900/TCP)

In addition to management services, adversaries may "target single sign-on (SSO) and cloud-based applications utilizing federated authentication protocols," as well as externally facing email applications, such as Office 365.[2]

In order to avoid detection thresholds, adversaries may deliberately throttle password spraying attempts to avoid triggering security alerting. Additionally, adversaries may leverage LDAP and Kerberos authentication attempts, which are less likely to trigger high-visibility events such as Windows "logon failure" event ID 4625 that is commonly triggered by failed SMB connection attempts.[3]

 ID: T1110.003

 Sub-technique of:
 T1110

 ⓘ

 Tactic:
 Credential Access

 ⓘ

 Platforms: Containers, ESXi, IaaS, Identity Provider, Linux, Network Devices, Office Suite, SaaS, Windows, macOS

 Contributors: John Strand; Microsoft Threat Intelligence Center (MSTIC)

 Version: 1.8

 Created: 11 February 2020

 Last Modified: 04 November 2026

 Version Permalink

 Live Version

## T1110.003 Password Spraying / Procedure Examples

ID
 Name
 Description

 G1030

 Agrius

Agrius engaged in password spraying via SMB in victim environments.[4]

 C0064

 AI-Assisted Breach of Mexico's Government Infrastructure

During the AI-Assisted Breach of Mexico's Government Infrastructure, the adversary tasked Claude Code to attempt to password spray several database servers.[5]

During the AI-Assisted Breach of Mexico's Government Infrastructure, the adversary has also instructed Claude Code to attempt to password spray a SCADA web interface.[5]

 G0007

 APT28

APT28 has used a brute-force/password-spray tooling that operated in two modes: in password-spraying mode it conducted approximately four authentication attempts per hour per targeted account over the course of several days or weeks.[6][7] APT28 has also used a Kubernetes cluster to conduct distributed, large-scale password spray attacks.[8]

 C0051

 APT28 Nearest Neighbor Campaign

During APT28 Nearest Neighbor Campaign, APT28 performed password-spray attacks against public facing services to validate credentials.[9]

 G0016

 APT29

APT29 has conducted brute force password spray attacks.[10][11][12]

 G0064

 APT33

APT33 has used password spraying to gain access to target systems.[13][14]

 S0606

 Bad Rabbit

Bad Rabbit’s infpub.dat file uses NTLM login credentials to brute force Windows machines.[15]

 G0114

 Chimera

Chimera has used multiple password spraying attacks against victim's remote services to obtain valid user and administrator accounts.[16]

 S0488

 CrackMapExec

CrackMapExec can brute force credential authentication by using a supplied list of usernames and a single password.[17]

 G1003

 Ember Bear

Ember Bear has conducted password spraying against Outlook Web Access (OWA) infrastructure to identify valid user names and passwords.[18]

 G0125

 HAFNIUM

HAFNIUM has gained initial access through password spray attacks.[19]

 G1001

 HEXANE

HEXANE has used password spraying attacks to obtain valid credentials.[20]

 G0032

 Lazarus Group

Lazarus Group malware attempts to connect to Windows shares for lateral movement by using a generated list of usernames, which center around permutations of the username Administrator, and weak passwords.[21][22]

 G0077

 Leafminer

Leafminer used a tool called Total SMB BruteForcer to perform internal password spraying.[23]

 S0362

 Linux Rabbit

Linux Rabbit brute forces SSH passwords in order to attempt to gain access and install its malware onto the server. [24]

 S0413

 MailSniper

MailSniper can be used for password spraying against Exchange and Office 365.[25]

 G1059

 NIMBUS MANTICORE

NIMBUS MANTICORE has conducted password spraying attacks against victim environments.[26]

 C0055

 Quad7 Activity

Quad7 Activity has conducted a throttled variant of password spraying techniques that only utilized a single attempt to sign in within a 24-hour time period, eluding brute force detection thresholds.[3]

 G0122

 Silent Librarian

Silent Librarian has used collected lists of names and e-mail accounts to use in password spraying attacks against private sector targets.[27]

## T1110.003 Password Spraying / Mitigations

ID
 Mitigation
 Description

 M1036

 Account Use Policies

Set account lockout policies after a certain number of failed login attempts to prevent passwords from being guessed. Too strict a policy may create a denial of service condition and render environments un-usable, with all accounts used in the brute force being locked-out. Use conditional access policies to block logins from non-compliant devices or from outside defined organization IP ranges.[28] Consider blocking risky authentication requests, such as those originating from anonymizing services/proxies.[29]

 M1032

 Multi-factor Authentication

Use multi-factor authentication. Where possible, also enable multi-factor authentication on externally facing services.

 M1027

 Password Policies

Refer to NIST guidelines when creating password policies. [30]

## T1110.003 Password Spraying / Detection Strategy

ID
 Name
 Analytic ID
 Analytic Description

 DET0487

 Distributed Password Spraying via Authentication Failures Across Multiple Accounts

 AN1336

A high volume of authentication failures using a single password (or small set) across many different user accounts within a defined time window

 AN1337

Authentication failures across different accounts using a repeated or similar password via SSH or PAM stack within a short window

 AN1338

Multiple failed login attempts across different users using common password patterns (e.g., 'Welcome2023')

 AN1339

Sign-in failures across enterprise SSO applications or SaaS platforms from same IP address using the same password against multiple user identities

 AN1340

Authentication failure logs on routers/switches showing repeated use of default or common passwords across multiple accounts

 AN1341

Repeated failed authentication attempts to container APIs, control planes, or login shells across many user names using same password

 AN1342

Failed authentication attempts across user mailboxes using identical or common passwords (e.g., OWA brute attempts)

 AN1343

SaaS applications receiving authentication failures for dozens of accounts using same password or login signature

## T1110.003 Password Spraying / References

-

 Thyer, J. (2015, October 30). Password Spraying & Other Fun with RPCCLIENT. Retrieved April 25, 2017.

-

 US-CERT. (2018, March 27). TA18-068A Brute Force Attacks Conducted by Cyber Actors. Retrieved October 2, 2019.

-

 Microsoft Threat Intelligence. (2024, October 31). Chinese threat actor Storm-0940 uses credentials from password spray attacks from a covert network. Retrieved June 4, 2025.

-

 Or Chechik, Tom Fakterman, Daniel Frank & Assaf Dahan. (2023, November 6). Agonizing Serpens (Aka Agrius) Targeting the Israeli Higher Education and Tech Sectors. Retrieved May 22, 2024.

-

 Eyal Sela. (2026, April). The AI-Assisted Breach of Mexico's Government Infrastructure. Retrieved September 2, 2026.

-

 Microsoft Threat Intelligence Center (MSTIC). (2020, September 10). STRONTIUM: Detecting new patterns in credential harvesting. Retrieved September 11, 2020.

-

 Burt, T. (2020, September 10). New cyberattacks targeting U.S. elections. Retrieved March 24, 2021.

-

 NSA, CISA, FBI, NCSC. (2021, July). Russian GRU Conducting Global Brute Force Campaign to Compromise Enterprise and Cloud Environments. Retrieved July 26, 2021.

-

 Koessel, Sean. Adair, Steven. Lancaster, Tom. (2024, November 22). The Nearest Neighbor Attack: How A Russian APT Weaponized Nearby Wi-Fi Networks for Covert Access. Retrieved February 25, 2025.

-

 MSRC. (2021, June 25). New Nobelium activity. Retrieved August 4, 2021.

-

 Microsoft Threat Intelligence Center. (2021, October 25). NOBELIUM targeting delegated administrative privileges to facilitate broader attacks. Retrieved March 25, 2022.

-

 UK National Cyber Security Center et al. (2024, February). SVR cyber actors adapt tactics for initial cloud access. Retrieved March 1, 2024.

-

 Ackerman, G., et al. (2018, December 21). OVERRULED: Containing a Potentially Destructive Adversary. Retrieved January 17, 2019.

-

 Microsoft Threat Protection Intelligence Team. (2020, June 18). Inside Microsoft Threat Protection: Mapping attack chains from cloud to endpoint. Retrieved June 22, 2020.

-

 Mamedov, O. Sinitsyn, F. Ivanov, A.. (2017, October 24). Bad Rabbit ransomware. Retrieved January 28, 2021.

-

 Jansen, W . (2021, January 12). Abusing cloud services to fly under the radar. Retrieved September 12, 2024.

-

 byt3bl33d3r. (2018, September 8). SMB: Command Reference. Retrieved July 17, 2020.

-

 US Cybersecurity & Infrastructure Security Agency et al. (2024, September 5). Russian Military Cyber Actors Target U.S. and Global Critical Infrastructure. Retrieved September 6, 2024.

-

 Microsoft Threat Intelligence . (2025, March 5). Silk Typhoon targeting IT supply chain. Retrieved March 20, 2025.

-

 SecureWorks 2019, August 27 LYCEUM Takes Center Stage in Middle East Campaign Retrieved. 2019/11/19

-

 Novetta Threat Research Group. (2016, February 24). Operation Blockbuster: Unraveling the Long Thread of the Sony Attack. Retrieved February 25, 2016.

-

 Novetta Threat Research Group. (2016, February 24). Operation Blockbuster: Remote Administration Tools & Content Staging Malware Report. Retrieved March 16, 2016.

-

 Symantec Security Response. (2018, July 25). Leafminer: New Espionage Campaigns Targeting Middle Eastern Regions. Retrieved August 28, 2018.

-

 Anomali Labs. (2018, December 6). Pulling Linux Rabbit/Rabbot Malware Out of a Hat. Retrieved March 4, 2019.

-

 Bullock, B., . (2018, November 20). MailSniper. Retrieved October 4, 2019.

-

 El-Banna, M., et al. (2025, November 17). Frontline Intelligence: Analysis of UNC1549 TTPs, Custom Tools, and Malware Targeting the Aerospace and Defense Ecosystem. Retrieved September 28, 2026.

-

 DOJ. (2018, March 23). U.S. v. Rafatnejad et al . Retrieved February 3, 2021.

-

 Microsoft. (2022, December 14). Conditional Access templates. Retrieved February 21, 2023.

-

 Moussa Diallo and Brett Winterford. (2024, April 26). How to Block Anonymizing Services using Okta. Retrieved May 28, 2024.

-

 Temoshok, D., et al. (July 2025). SP 800-63-4, Digital Identity Guidelines. Retrieved July 29, 2026.

×

 Core ATT&CK Objects

 Matrices
 Tactics
 Techniques
 Sub-Techniques

 Defenses

 Mitigations
 Assets
 Detection Strategies
 Analytics
 Data Components

 CTI

 Groups
 Software
 Campaigns

 Reference

 Resources

 Domains

 Enterprise
 Mobile
 ICS
