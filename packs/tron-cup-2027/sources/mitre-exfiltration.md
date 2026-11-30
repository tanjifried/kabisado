# MITRE ATT&CK: Exfiltration (TA0010, T1041, T1048, T1071.004)

- Source: https://attack.mitre.org/tactics/TA0010/
- Source: https://attack.mitre.org/techniques/T1041/
- Source: https://attack.mitre.org/techniques/T1048/
- Source: https://attack.mitre.org/techniques/T1071/004/
- Accessed: 2026-11-30
- Licence or terms: © 2026 The MITRE Corporation. This work is reproduced and distributed with the permission of The MITRE Corporation. Licence: MITRE ATT&CK Terms of Use, https://attack.mitre.org/resources/legal-and-branding/terms-of-use/


## TA0010 Exfiltration / Overview

Exfiltration, Tactic TA0010 - Enterprise | MITRE ATT&CK®

- Home

- Tactics

- Enterprise

- Exfiltration

Exfiltration

The adversary is trying to steal data.

Exfiltration consists of techniques that adversaries may use to steal data from your network. Once they’ve collected data, adversaries often package it to avoid detection while removing it. This can include compression and encryption. Techniques for getting data out of a target network typically include transferring it over their command and control channel or an alternate channel and may also include putting size limits on the transmission.

ID: TA0010

Created: 17 October 2018

Last Modified: 25 April 2025

 Version Permalink

 Live Version

## TA0010 Exfiltration / Techniques

Techniques: 10

 ID
 Name
 Description

 T1700

 AI-Enabled Exfiltration

 Adversaries may utilize Direct Prompt Injection, Indirect Prompt Injection or other methods to instruct enterprise AI agents to exfiltrate data. When enterprise systems incorporate the use of AI assistants or other AI agents, adversaries may abuse these systems to weaponize sanctioned tools available to the agent.

 T1020

 Automated Exfiltration

 Adversaries may exfiltrate data, such as sensitive documents, through the use of automated processing after being gathered during Collection.

 .001

 Traffic Duplication

 Adversaries may leverage traffic mirroring in order to automate data exfiltration over compromised infrastructure. Traffic mirroring is a native feature for some devices, often used for network analysis. For example, devices may be configured to forward network traffic to one or more destinations for analysis by a network analyzer or other monitoring device.

 T1030

 Data Transfer Size Limits

 An adversary may exfiltrate data in fixed size chunks instead of whole files or limit packet sizes below certain thresholds. This approach may be used to avoid triggering network data transfer threshold alerts.

 T1048

 Exfiltration Over Alternative Protocol

 Adversaries may steal data by exfiltrating it over a different protocol than that of the existing command and control channel. The data may also be sent to an alternate network location from the main command and control server.

 .001

 Exfiltration Over Symmetric Encrypted Non-C2 Protocol

 Adversaries may steal data by exfiltrating it over a symmetrically encrypted network protocol other than that of the existing command and control channel. The data may also be sent to an alternate network location from the main command and control server.

 .002

 Exfiltration Over Asymmetric Encrypted Non-C2 Protocol

 Adversaries may steal data by exfiltrating it over an asymmetrically encrypted network protocol other than that of the existing command and control channel. The data may also be sent to an alternate network location from the main command and control server.

 .003

 Exfiltration Over Unencrypted Non-C2 Protocol

 Adversaries may steal data by exfiltrating it over an un-encrypted network protocol other than that of the existing command and control channel. The data may also be sent to an alternate network location from the main command and control server.

 T1041

 Exfiltration Over C2 Channel

 Adversaries may steal data by exfiltrating it over an existing command and control channel. Stolen data is encoded into the normal communications channel using the same protocol as command and control communications.

 T1011

 Exfiltration Over Other Network Medium

 Adversaries may attempt to exfiltrate data over a different network medium than the command and control channel. If the command and control network is a wired Internet connection, the exfiltration may occur, for example, over a WiFi connection, modem, cellular data connection, Bluetooth, or another radio frequency (RF) channel.

 .001

 Exfiltration Over Bluetooth

 Adversaries may attempt to exfiltrate data over Bluetooth rather than the command and control channel. If the command and control network is a wired Internet connection, an adversary may opt to exfiltrate data using a Bluetooth communication channel.

 T1052

 Exfiltration Over Physical Medium

 Adversaries may attempt to exfiltrate data via a physical medium, such as a removable drive. In certain circumstances, such as an air-gapped network compromise, exfiltration could occur via a physical medium or device introduced by a user. Such media could be an external hard drive, USB drive, cellular phone, MP3 player, or other removable storage and processing device. The physical medium or device could be used as the final exfiltration point or to hop between otherwise disconnected systems.

 .001

 Exfiltration over USB

 Adversaries may attempt to exfiltrate data over a USB connected physical device. In certain circumstances, such as an air-gapped network compromise, exfiltration could occur via a USB device introduced by a user. The USB device could be used as the final exfiltration point or to hop between otherwise disconnected systems.

 T1567

 Exfiltration Over Web Service

 Adversaries may use an existing, legitimate external Web service to exfiltrate data rather than their primary command and control channel. Popular Web services acting as an exfiltration mechanism may give a significant amount of cover due to the likelihood that hosts within a network are already communicating with them prior to compromise. Firewall rules may also already exist to permit traffic to these services.

 .001

 Exfiltration to Code Repository

 Adversaries may exfiltrate data to a code repository rather than over their primary command and control channel. Code repositories are often accessible via an API (ex: https://api.github.com). Access to these APIs is often over HTTPS, which gives the adversary an additional level of protection.

 .002

 Exfiltration to Cloud Storage

 Adversaries may exfiltrate data to a cloud storage service rather than over their primary command and control channel. Cloud storage services allow for the storage, edit, and retrieval of data from a remote cloud storage server over the Internet.

 .003

 Exfiltration to Text Storage Sites

 Adversaries may exfiltrate data to text storage sites instead of their primary command and control channel. Text storage sites, such as pastebin[.]com, are commonly used by developers to share code and other information.

 .004

 Exfiltration Over Webhook

 Adversaries may exfiltrate data to a webhook endpoint rather than over their primary command and control channel. Webhooks are simple mechanisms for allowing a server to push data over HTTP/S to a client without the need for the client to continuously poll the server. Many public and commercial services, such as Discord, Slack, and webhook.site, support the creation of webhook endpoints that can be used by other services, such as Github, Jira, or Trello. When changes happen in the linked services (such as pushing a repository update or modifying a ticket), these services will automatically post the data to the webhook endpoint for use by the consuming application.

 T1029

 Scheduled Transfer

 Adversaries may schedule data exfiltration to be performed only at certain times of day or at certain intervals. This could be done to blend traffic patterns with normal activity or availability.

 T1537

 Transfer Data to Cloud Account

 Adversaries may exfiltrate data by transferring the data, including through sharing/syncing and creating backups of cloud environments, to another cloud account they control on the same service.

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

## T1041 Exfiltration Over C2 Channel / Overview

Exfiltration Over C2 Channel, Technique T1041 - Enterprise | MITRE ATT&CK®

- Home

- Techniques

- Enterprise

- Exfiltration Over C2 Channel

Exfiltration Over C2 Channel

Adversaries may steal data by exfiltrating it over an existing command and control channel. Stolen data is encoded into the normal communications channel using the same protocol as command and control communications.[1]

 ID: T1041

 Sub-techniques:
 No sub-techniques

 ⓘ

 Tactic:
 Exfiltration

 ⓘ

 Platforms: ESXi, Linux, Windows, macOS

 Contributors: William Cain

 Version: 2.4

 Created: 31 May 2017

 Last Modified: 11 September 2026

 Version Permalink

 Live Version

## T1041 Exfiltration Over C2 Channel / Procedure Examples

ID
 Name
 Description

 S0045

 ADVSTORESHELL

ADVSTORESHELL exfiltrates data over the same channel used for C2.[2]

 G1030

 Agrius

Agrius exfiltrated staged data using tools such as Putty and WinSCP, communicating with command and control servers.[3]

 S1025

 Amadey

Amadey has sent victim data to its C2 servers.[4]

 S0584

 AppleJeus

AppleJeus has exfiltrated collected host information to a C2 server.[5]

 S0622

 AppleSeed

AppleSeed can exfiltrate files via the C2 channel.[6]

 G0022

 APT3

APT3 has a tool that exfiltrates data over the C2 channel.[7]

 G0050

 APT32

APT32's backdoor has exfiltrated data using the already opened channel with its C&C server.[8]

 G0082

 APT38

APT38 has exfiltrated victim device and user details contained in a POST request to register the compromised system with C2 infrastructure.[9][10]

 G0087

 APT39

APT39 has exfiltrated stolen victim data through C2 communications.[11]

 C0046

 ArcaneDoor

ArcaneDoor included use of existing command and control channels for data exfiltration.[12][13]

 S9031

 AshTag

AshTag has exfiltrated reconnaissance data on targeted systems to C2 servers.[14]

 S0373

 Astaroth

Astaroth exfiltrates collected information from its r1.log file to the external C2 server. [15]

 S0438

 Attor

Attor has exfiltrated data over the C2 channel.[16]

 S1029

 AuTo Stealer

AuTo Stealer can exfiltrate data over actor-controlled C2 servers via HTTP or TCP.[17]

 S0031

 BACKSPACE

Adversaries can direct BACKSPACE to upload files to the C2 Server.[18]

 S1081

 BADHATCH

BADHATCH can exfiltrate data over the C2 channel.[19][20]

 S0234

 Bandook

Bandook can upload files from a victim's machine over the C2 channel.[21]

 S0239

 Bankshot

Bankshot exfiltrates data over its C2 channel.[22]

 S1246

 BeaverTail

BeaverTail has exfiltrated data collected from victim devices to C2 servers.[23][24][25]

 S0268

 Bisonal

Bisonal has added the exfiltrated data to the URL over the C2 channel.[26]

 G1043

 BlackByte

BlackByte transmitted collected victim host information via HTTP POST to command and control infrastructure.[27]

 S0520

 BLINDINGCAN

BLINDINGCAN has sent user and system information to a C2 server via HTTP POST requests.[28][29]

 S0657

 BLUELIGHT

BLUELIGHT has exfiltrated data over its C2 channel.[30]

 S0651

 BoxCaon

BoxCaon uploads files and data from a compromised host over the existing C2 channel.[31]

 S9015

 BRICKSTORM

BRICKSTORM has uploaded files from the victim system to C2 servers.[32][33][34][35][36][37][38]

 S1039

 Bumblebee

Bumblebee can send collected data in JSON format to C2.[39]

 C0017

 C0017

During C0017, APT41 used its Cloudflare services C2 channels for data exfiltration.[40]

 S0077

 CallMe

CallMe exfiltrates data to its C2 server over the same protocol as C2 communications.[41]

 S0351

 Cannon

Cannon exfiltrates collected data over email via SMTP/S and POP3/S C2 channels.[42]

 S0484

 Carberp

Carberp has exfiltrated data via HTTP to already established C2 servers.[43][44]

 S0572

 Caterpillar WebShell

Caterpillar WebShell can upload files over the C2 channel.[45]

 S0674

 CharmPower

CharmPower can exfiltrate gathered data to a hardcoded C2 URL via HTTP POST.[46]

 G0114

 Chimera

Chimera has used Cobalt Strike C2 beacons for data exfiltration.[47]

 S1149

 CHIMNEYSWEEP

CHIMNEYSWEEP can upload collected files to the command-and-control server.[48]

 S0667

 Chrommme

Chrommme can exfiltrate collected data via C2.[49]

 G0142

 Confucius

Confucius has exfiltrated stolen files to its C2 server.[50]

 G1052

 Contagious Interview

Contagious Interview has exfiltrated data from a compromised host to actor-controlled C2 servers.[51][52][53][54][23][55][56][57][24][25]

 S1024

 CreepySnail

CreepySnail can connect to C2 for data exfiltration.[58]

 S0115

 Crimson

Crimson can exfiltrate stolen information over its C2.[59]

 S0538

 Crutch

Crutch can exfiltrate data over the primary C2 channel (Dropbox HTTP API).[60]

 S1153

 Cuckoo Stealer

Cuckoo Stealer can send information about the targeted system to C2 including captured passwords, OS build, hostname, and username.[61]

 G1012

 CURIUM

CURIUM has used IMAP and SMTPS for exfiltration via tools such as IMAPLoader.[62]

 S0687

 Cyclops Blink

Cyclops Blink has the ability to upload exfiltrated files to a C2 server.[63]

 S1111

 DarkGate

DarkGate uses existing command and control channels to retrieve captured cryptocurrency wallet credentials.[64]

 S9063

 DEEPROOT

DEEPROOT has the ability to upload files to C2.[65]

 S1021

 DnsSystem

DnsSystem can exfiltrate collected data to its C2 server.[66]

 S0600

 Doki

Doki has used Ngrok to establish C2 and exfiltrate data.[67]

 S0502

 Drovorub

Drovorub can exfiltrate files over C2 infrastructure.[68]

 S1159

 DUSTTRAP

DUSTTRAP can exfiltrate collected data over C2 channels.[69]

 S0062

 DustySky

DustySky has exfiltrated data to the C2 server.[70]

 S0024

 Dyre

Dyre has the ability to send information staged on a compromised host externally to C2.[71]

 S0377

 Ebury

Ebury exfiltrates a list of outbound and inbound SSH sessions using OpenSSH's known_host files and wtmp records. Ebury can exfiltrate SSH credentials through custom DNS queries or use the command Xcat to send the process's ssh session's credentials to the C2 server.[72][73]

 S0367

 Emotet

Emotet has exfiltrated data over its C2 channel.[74][75]

 S0363

 Empire

Empire can send data gathered from a target through the command and control channel.[76][77]

 S0568

 EVILNUM

EVILNUM can upload files over the C2 channel from the infected host.[78]

 S0696

 Flagpro

Flagpro has exfiltrated data to the C2 server.[79]

 S0381

 FlawedAmmyy

FlawedAmmyy has sent data collected from a compromised host to its C2 servers.[80]

 S0661

 FoggyWeb

FoggyWeb can remotely exfiltrate sensitive information from a compromised AD FS server.[81]

 C0001

 Frankenstein

During Frankenstein, the threat actors collected information via Empire, which sent the data back to the adversary's C2.[77]

 S1044

 FunnyDream

FunnyDream can execute commands, including gathering user information, and send the results to C2.[82]

 G0093

 GALLIUM

GALLIUM used Web shells and HTRAN for C2 and to exfiltrate data.[83]

 G0047

 Gamaredon Group

A Gamaredon Group file stealer can transfer collected files to a hardcoded C2 server.[84][85][86]

 S0493

 GoldenSpy

GoldenSpy has exfiltrated host environment information to an external C2 domain via port 9006.[87]

 S0588

 GoldMax

GoldMax can exfiltrate files over the existing C2 channel.[88][89]

 S0477

 Goopy

Goopy has the ability to exfiltrate data over the Microsoft Outlook C2 channel.[90]

 S0531

 Grandoreiro

Grandoreiro can send data it retrieves to the C2 server.[91]

 S0632

 GrimAgent

GrimAgent has sent data related to a compromise host over its C2 channel.[92]

 S0391

 HAWKBALL

HAWKBALL has sent system information and files over the C2 channel.[93]

 S1249

 HexEval Loader

HexEval Loader has exfiltrated victim data using HTTPS POST requests to its C2 servers.[54][55]

 G0126

 Higaisa

Higaisa exfiltrated data over its C2 channel.[94]

 C0038

 HomeLand Justice

During HomeLand Justice, threat actors used HTTP to transfer data from compromised Exchange servers.[95]

 S0376

 HOPLIGHT

HOPLIGHT has used its C2 channel to exfiltrate data.[96]

 S0431

 HotCroissant

HotCroissant has the ability to download files from the infected host to the command and control (C2) server.[97]

 S9007

 HTTPTroy

HTTPTroy has exfiltrated encrypted data over the C2 channel using the up <FILENAME> command.[98]

 S1022

 IceApple

IceApple's Multi File Exfiltrator module can exfiltrate multiple files from a compromised host as an HTTP response over C2.[99]

 S0434

 Imminent Monitor

Imminent Monitor has uploaded a file containing debugger logs, network information and system information to the C2.[100]

 S0604

 Industroyer

Industroyer sends information about hardware profiles and previously-received commands back to the C2 server in a POST-request.[101]

 S1245

 InvisibleFerret

InvisibleFerret has used HTTP communications to the "/Uploads" URI for file exfiltration.[102]

 S1132

 IPsec Helper

IPsec Helper exfiltrates specific files through its command and control framework.[103]

 G0004

 Ke3chang

Ke3chang transferred compressed and encrypted RAR files containing exfiltration through the established backdoor command and control channel during operations.[104]

 S0487

 Kessel

Kessel has exfiltrated information gathered from the infected system to the C2 server.[105]

 S1020

 Kevin

Kevin can send data from the victim host through a DNS C2 channel.[106]

 S0526

 KGH_SPY

KGH_SPY can exfiltrate collected information from the host to the C2 server.[107]

 G0094

 Kimsuky

Kimsuky has exfiltrated data over its C2 channel.[108][109]

 S0356

 KONNI

KONNI has sent data and files to its C2 server.[110][111][112]

 S1075

 KOPILUWAK

KOPILUWAK has exfiltrated collected data to its C2 via POST requests.[113]

 S9035

 LAMEHUG

LAMEHUG can exfiltrate collected system information and documents to C2.[114][115]

 S1160

 Latrodectus

Latrodectus can exfiltrate encrypted system information to the C2 server.[116][117]

 G0032

 Lazarus Group

Lazarus Group has exfiltrated data and files over a C2 channel through its various tools and malware.[118][119][120]

 G0065

 Leviathan

Leviathan has exfiltrated data over its C2 channel.[121]

 C0049

 Leviathan Australian Intrusions

Leviathan exfiltrated collected data over existing command and control channels during Leviathan Australian Intrusions.[122]

 S0395

 LightNeuron

LightNeuron exfiltrates data over its email C2 channel.[123]

 S1185

 LightSpy

To exfiltrate data, LightSpy configures each module to send an obfuscated JSON blob to hardcoded URL endpoints or paths aligned to the module name.[124]

 S1186

 Line Dancer

Line Dancer exfiltrates collected data via command and control channels.[12]

 S1188

 Line Runner

Line Runner utilizes HTTP to retrieve and exfiltrate information staged using Line Dancer.[12]

 S0680

 LitePower

LitePower can send collected data, including screenshots, over its C2 channel.[125]

 S9020

 LODEINFO

LODEINFO can exfiltrate collected credentials and browser cookies to the C2 server.[126]

 S0447

 Lokibot

Lokibot has the ability to initiate contact with command and control (C2) to exfiltrate stolen data.[127]

 G1014

 LuminousMoth

LuminousMoth has used malware that exfiltrates stolen data to its C2 server.[128]

 S1213

 Lumma Stealer

Lumma Stealer has exfiltrated collected data over existing HTTP and HTTPS C2 channels.[129][130]

 S1142

 LunarMail

LunarMail can use email image attachments with embedded data for receiving C2 commands and data exfiltration.[131]

 S0409

 Machete

Machete's collected data is exfiltrated over the same channel used for C2.[132]

 S1016

 MacMa

MacMa exfiltrates data from a supplied path over its C2 channel.[133]

 S1060

 Mafalda

Mafalda can send network system data and files to its C2 server.[134]

 S1182

 MagicRAT

MagicRAT exfiltrates data via HTTP over existing command and control channels.[135]

 S1169

 Mango

Mango can use its HTTP C2 channel for exfiltration.[136]

 S1156

 Manjusaka

Manjusaka data exfiltration takes place over HTTP channels.[137]

 S0652

 MarkiRAT

MarkiRAT can exfiltrate locally stored data via its C2.[138]

 S0459

 MechaFlounder

MechaFlounder has the ability to send the compromised user's account name and hostname within a URL to C2.[139]

 S1059

 metaMain

metaMain can upload collected files and data to its C2 server.[140]

 S0455

 Metamorfo

Metamorfo can send the data it collects to the C2 server.[141]

 S9043

 Mini Shai-Hulud

Mini Shai-Hulud has exfiltrated encrypted archives over C2 domains.[142][143][144]

 S9059

 MiniBike

MiniBike has uploaded files over the C2.[145]

 S9062

 MiniBrowse

MiniBrowse has the ability to upload stolen data over C2 communications.[146]

 S9052

 MiniFast

MiniFast has the ability to upload files over C2 communications.[147]

 S0084

 Mis-Type

Mis-Type has transmitted collected files and data to its C2 server.[148]

 S0083

 Misdat

Misdat has uploaded files and data to its C2 servers.[148]

 S1122

 Mispadu

Mispadu can sends the collected financial data to the C2 server.[149][150]

 S0079

 MobileOrder

MobileOrder exfiltrates data to its C2 server over the same protocol as C2 communications.[41]

 S1026

 Mongall

Mongall can upload files and information from a compromised host to its C2 server.[151]

 S9032

 MuddyViper

MuddyViper has uploaded files to the C2 server. Additionally, MuddyViper has the ability to upload the specified file in chunks with sleep time between each chunk.[152]

 G0069

 MuddyWater

MuddyWater has used C2 infrastructure to receive exfiltrated data.[153]

 G0129

 Mustang Panda

Mustang Panda has exfiltrated stolen data and files to its C2 server.[154][155][156]

 S0034

 NETEAGLE

NETEAGLE is capable of reading files over the C2 channel.[18]

 S1090

 NightClub

NightClub can use SMTP and DNS for file exfiltration and C2.[157]

 S0385

 njRAT

njRAT has used C2 infrastructure to receive stolen information from the infected machine including screenshots and other system information.[158][159]

 S0340

 Octopus

Octopus has uploaded stolen files and data from a victim's machine over its C2 channel.[160]

 S1170

 ODAgent

ODAgent can use an attacker-controlled OneDrive account to receive C2 commands and to exfiltrate files.[161]

 S1172

 OilBooster

OilBooster can use an actor-controlled OneDrive account for C2 communication and exfiltration.[161]

 S0439

 Okrum

Data exfiltration is done by Okrum using the already opened channel with the C2 server.[162]

 S0264

 OopsIE

OopsIE can upload files from the victim's machine to its C2 server.[163]

 C0022

 Operation Dream Job

During Operation Dream Job, Lazarus Group exfiltrated data from a compromised host to actor-controlled C2 servers.[164]

 C0006

 Operation Honeybee

During Operation Honeybee, the threat actors uploaded stolen files to their C2 servers.[165]

 C0014

 Operation Wocao

During Operation Wocao, threat actors used the XServer backdoor to exfiltrate data.[166]

 S1017

 OutSteel

OutSteel can upload files from a compromised host over its C2 channel.[167]

 S1050

 PcShare

PcShare can upload files and information from a compromised host to its C2 servers.[82]

 S0587

 Penquin

Penquin can execute the command code do_upload to send files to C2.[168]

 S9014

 PHASEJAM

PHASEJAM has the ability to exfiltrate data from the victim appliance.[169]

 S1145

 Pikabot

During the initial Pikabot command and control check-in, Pikabot will transmit collected system information encrypted using RC4.[170]

 S1031

 PingPull

PingPull has the ability to exfiltrate stolen victim data through its C2 channel.[171]

 S0013

 PlugX

PlugX has exfiltrated stolen data and files to its C2 server.[172][156]

 S0428

 PoetRAT

PoetRAT has exfiltrated data over the C2 channel.[173]

 S9066

 POLLBLEND

POLLBLEND has exfiltrated the victim device’s username and computer name within the JSON body through HTTP POST requests to the URI pathway /register/.[65]

 S1173

 PowerExchange

PowerExchange can exfiltrate files via its email C2 channel.[174]

 S0441

 PowerShower

PowerShower has used a PowerShell document stealer module to pack and exfiltrate .txt, .pdf, .xls or .doc files smaller than 5MB that were modified during the past two days.[175]

 S0238

 Proxysvc

Proxysvc performs data exfiltration over the control server channel using a custom protocol.[176]

 S0078

 Psylo

Psylo exfiltrates data to its C2 server over the same protocol as C2 communications.[41]

 S0147

 Pteranodon

Pteranodon exfiltrates screenshot files to its C2 server.[84]

 S0192

 Pupy

Pupy can send screenshots files, keylogger data, files, and recorded audio back to the C2 server.[177]

 S0650

 QakBot

QakBot can send stolen information to C2 nodes including passwords, accounts, and emails.[178]

 S1148

 Raccoon Stealer

Raccoon Stealer uses existing HTTP-based command and control channels for exfiltration.[179][180][181]

 S0495

 RDAT

RDAT can exfiltrate data gathered from the infected system via the established Exchange Web Services API C2 channel.[182]

 S1240

 RedLine Stealer

RedLine Stealer has sent victim data to its C2 server or RedLine panel server.[183]

 C0056

 RedPenguin

During RedPenguin, UNC3886 uploaded specified files from compromised devices to a remote server. [184]

 S0375

 Remexi

Remexi performs exfiltration over BITSAdmin, which is also used for the C2 channel.[185]

 S0496

 REvil

REvil can exfiltrate host and malware information to C2 servers.[186]

 S0448

 Rising Sun

Rising Sun can send data gathered from the infected machine via HTTP POST request to the C2.[187]

 S0240

 ROKRAT

ROKRAT can send collected files back over same C2 channel.[188]

 S1078

 RotaJakiro

RotaJakiro sends device and other collected data back to the C2 using the established C2 channels over TCP. [189]

 S0085

 S-Type

S-Type has uploaded data and files from a compromised host to its C2 servers.[148]

 S1210

 Sagerunex

Sagerunex encrypts collected system data then exfiltrates via existing command and control channels.[190]

 G0034

 Sandworm Team

Sandworm Team has sent system information to its C2 server using HTTP.[191]

 G1015

 Scattered Spider

Scattered Spider has exfiltrated data from compromised VMware vCenter servers through an established C2 channel using the Teleport remote access tool.[192]

 S0461

 SDBbot

SDBbot has sent collected data from a compromised host to its C2 servers.[80]

 S9008

 Shai-Hulud

Shai-Hulud has used POST to exfiltrate secrets from the victim environment to an attacker-controlled URL.[193][194][195]

 C0058

 SharePoint ToolShell Exploitation

During SharePoint ToolShell Exploitation, threat actors exfiltrated stolen credentials and internal data over HTTPS to C2 infrastructure.[196]

 S1019

 Shark

Shark has the ability to upload files from the compromised host over a DNS or HTTP C2 channel.[197]

 S1089

 SharpDisco

SharpDisco can load a plugin to exfiltrate stolen files to SMB shares also used in C2.[157]

 S0445

 ShimRatReporter

ShimRatReporter sent generated reports to the C2 via HTTP POST requests.[198]

 S1178

 ShrinkLocker

ShrinkLocker will exfiltrate victim system information along with the encryption key via an HTTP POST.[199][200]

 S0610

 SideTwist

SideTwist has exfiltrated data over its C2 channel.[201]

 S0692

 SILENTTRINITY

SILENTTRINITY can transfer files from an infected host to the C2 server.[202]

 S0633

 Sliver

Sliver can exfiltrate files from the victim using the download command.[203]

 S0533

 SLOTHFULMEDIA

SLOTHFULMEDIA has sent system information to a C2 server via HTTP and HTTPS POST requests.[204]

 S0649

 SMOKEDHAM

SMOKEDHAM has exfiltrated data to its C2 server.[205]

 S1166

 Solar

Solar can send staged files to C2 for exfiltration.[136]

 S0615

 SombRAT

SombRAT has uploaded collected data and files from a compromised host to its C2 server.[206]

 S0543

 Spark

Spark has exfiltrated data over the C2 channel.[207]

 S1030

 Squirrelwaffle

Squirrelwaffle has exfiltrated victim data using HTTP POST requests to its C2 servers.[208]

 S1037

 STARWHALE

STARWHALE can exfiltrate collected data to its C2 servers.[209]

 G0038

 Stealth Falcon

After data is collected by Stealth Falcon malware, it is exfiltrated over the existing C2 channel.[210]

 S1183

 StrelaStealer

StrelaStealer exfiltrates collected email credentials via HTTP POST to command and control servers.[211][212][213][214]

 S1034

 StrifeWater

StrifeWater can send data and files from a compromised host to its C2 server.[215]

 S0491

 StrongPity

StrongPity can exfiltrate collected documents through C2 channels.[216][217]

 S0603

 Stuxnet

Stuxnet sends compromised victim information via HTTP.[218]

 S1042

 SUGARDUMP

SUGARDUMP has sent stolen credentials and other data to its C2 server.[219]

 S1064

 SVCReady

SVCReady can send collected data in JSON format to its C2 server.[220]

 S0663

 SysUpdate

SysUpdate has exfiltrated data over its C2 channel.[221]

 S0467

 TajMahal

TajMahal has the ability to send collected files over its C2.[222]

 S9041

 TeamPCP Cloud Stealer

TeamPCP Cloud Stealer has exfiltrated collected data to typosquat C2 domains including scan.aquasecurtiy[.]org.[223][224][225][226]

 S0595

 ThiefQuest

ThiefQuest exfiltrates targeted file extensions in the /Users/ folder to the command and control server via unencrypted HTTP. Network packets contain a string with two pieces of information: a file path and the contents of the file in a base64 encoded string.[227][228]

 S0671

 Tomiris

Tomiris can upload files matching a hardcoded set of extensions, such as .doc, .docx, .pdf, and .rar, to its C2 server.[229]

 S0678

 Torisma

Torisma can send victim data to an actor-controlled C2 server.[230]

 S1201

 TRANSLATEXT

TRANSLATEXT has exfiltrated collected credentials to the C2 server.[231]

 S0266

 TrickBot

TrickBot can send information about the compromised host and upload data to a hardcoded C2 server.[232][233]

 S1196

 Troll Stealer

Troll Stealer exfiltrates collected information to its command and control infrastructure.[234]

 S9067

 TWOSTROKE

TWOSTROKE can exfiltrate data over C2.[65]

 S0386

 Ursnif

Ursnif has used HTTP POSTs to exfil gathered information.[235][236][237]

 S0476

 Valak

Valak has the ability to exfiltrate data over the C2 channel.[238][239][240]

 S9050

 Vidar

Vidar has exfiltrated sensitive data, such as credentials and cryptocurrency wallets, over the C2 server at 136.243.203[.]109.[241] Vidar has exfiltrated collected data through its C2 channel.[242]

 G1055

 VOID MANTICORE

VOID MANTICORE malware has exfiltrated collected data via Telegram bot C2 channels using encrypted communications.[243]

 S0670

 WarzoneRAT

WarzoneRAT can send collected victim data to its C2 server.[244]

 G1035

 Winter Vivern

Winter Vivern delivered a PowerShell script capable of recursively scanning victim machines looking for various file types before exfiltrating identified files via HTTP.[245]

 G0090

 WIRTE

WIRTE has exfiltrated collected victim data to C2 infrastructure.[14]

 G0102

 Wizard Spider

Wizard Spider has exfiltrated domain credentials and network enumeration information over command and control (C2) channels.[246][247]

 S1065

 Woody RAT

Woody RAT can exfiltrate files from an infected machine to its C2 server.[248]

 S0658

 XCSSET

XCSSET retrieves files that match the pattern defined in the INAME_QUERY variable within the user's home directory, such as *test.txt, and are below a specific size limit. It then archives the files and exfiltrates the data over its C2 channel.[249][250]

 S1248

 XORIndex Loader

XORIndex Loader has exfiltrated victim data using HTTPS POST requests to its C2 servers.[23]

 S0251

 Zebrocy

Zebrocy has exfiltrated data to the designated C2 server using HTTP POST requests.[251][252]

 G0128

 ZIRCONIUM

ZIRCONIUM has exfiltrated files via the Dropbox API C2.[253]

 S0086

 ZLib

ZLib has sent data and files from a compromised host to its C2 servers.[148]

## T1041 Exfiltration Over C2 Channel / Mitigations

ID
 Mitigation
 Description

 M1057

 Data Loss Prevention

Data loss prevention can detect and block sensitive data being sent over unencrypted protocols.

 M1031

 Network Intrusion Prevention

Network intrusion detection and prevention systems that use network signatures to identify traffic for specific adversary malware can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific obfuscation technique used by a particular adversary or tool, and will likely be different across various malware families and versions. Adversaries will likely change tool command and control signatures over time or construct protocols in such a way to avoid detection by common defensive tools. [254]

## T1041 Exfiltration Over C2 Channel / Detection Strategy

ID
 Name
 Analytic ID
 Analytic Description

 DET0348

 Detection Strategy for Exfiltration Over C2 Channel

 AN0988

Identifies suspicious outbound traffic volume mismatches from processes that typically do not generate network activity, particularly over C2 protocols like HTTPS, DNS, or custom TCP/UDP ports, following file or data access.

 AN0989

Monitors for processes reading sensitive files then immediately initiating unusual outbound connections or bulk transfer sessions over persistent sockets, particularly with encrypted or binary payloads.

 AN0990

Detects unauthorized applications or scripts accessing sensitive data followed by establishing encrypted outbound communication to rare external destinations or with abnormal byte ratios.

 AN0991

Detects VMs sending outbound traffic through non-standard services or to unknown destinations. Exfiltration over reverse shells tunneled via VMkernel or custom payloads routed via hostd/vpxa.

## T1041 Exfiltration Over C2 Channel / References

-

 Karen Patel, CEO. (2025, October 26). INTRODUCTION TO C2 FRAMEWORKS: HOW ATTACKERS OPERATE. Retrieved September 2, 2026.

-

 ESET. (2016, October). En Route with Sednit - Part 2: Observing the Comings and Goings. Retrieved November 21, 2016.

-

 Or Chechik, Tom Fakterman, Daniel Frank & Assaf Dahan. (2023, November 6). Agonizing Serpens (Aka Agrius) Targeting the Israeli Higher Education and Tech Sectors. Retrieved May 22, 2024.

-

 Kasuya, M. (2020, January 8). Threat Spotlight: Amadey Bot Targets Non-Russian Users. Retrieved July 14, 2022.

-

 Cybersecurity and Infrastructure Security Agency. (2021, February 21). AppleJeus: Analysis of North Korea’s Cryptocurrency Malware. Retrieved March 1, 2021.

-

 Jazi, H. (2021, June 1). Kimsuky APT continues to target South Korean government using AppleSeed backdoor. Retrieved June 10, 2021.

-

 Chen, X., Scott, M., Caselden, D.. (2014, April 26). New Zero-Day Exploit targeting Internet Explorer Versions 9 through 11 Identified in Targeted Attacks. Retrieved January 14, 2016.

-

 Dumont, R. (2019, March 20). Fake or Fake: Keeping up with OceanLotus decoys. Retrieved April 1, 2019.

-

 Microsoft Threat Intelligence. (2026, April 16). Dissecting Sapphire Sleet’s macOS intrusion from lure to compromise. Retrieved September 30, 2026.

-

 Microsoft Threat Intelligence. (2026, June 17). From package to postinstall payload: Inside the Mastra npm supply chain compromise by Sapphire Sleet. Retrieved September 30, 2026.

-

 FBI. (2020, September 17). Indicators of Compromise Associated with Rana Intelligence Computing, also known as Advanced Persistent Threat 39, Chafer, Cadelspy, Remexi, and ITG07. Retrieved December 10, 2020.

-

 Cisco Talos. (2024, April 24). ArcaneDoor - New espionage-focused campaign found targeting perimeter network devices. Retrieved January 6, 2025.

-

 Canadian Centre for Cyber Security. (2024, April 24). Cyber Activity Impacting CISCO ASA VPNs. Retrieved January 6, 2025.

-

 Unit 42. (2025, December 11). Hamas-Affiliated Ashen Lepus Targets Middle Eastern Diplomatic Entities With New AshTag Malware Suite. Retrieved April 20, 2026.

-

 Salem, E. (2019, February 13). ASTAROTH MALWARE USES LEGITIMATE OS AND ANTIVIRUS PROCESSES TO STEAL PASSWORDS AND PERSONAL DATA. Retrieved April 17, 2019.

-

 Hromcova, Z. (2019, October). AT COMMANDS, TOR-BASED COMMUNICATIONS: MEET ATTOR, A FANTASY CREATURE AND ALSO A SPY PLATFORM. Retrieved May 6, 2020.

-

 Threat Intelligence Team. (2021, December 2). SideCopy APT: Connecting lures victims, payloads to infrastructure. Retrieved June 13, 2022.

-

 FireEye Labs. (2015, April). APT30 AND THE MECHANICS OF A LONG-RUNNING CYBER ESPIONAGE OPERATION. Retrieved November 17, 2024.

-

 Savelesky, K., et al. (2019, July 23). ABADBABE 8BADFOOD: Discovering BADHATCH and a Detailed Look at FIN8's Tooling. Retrieved September 8, 2021.

-

 Vrabie, V., et al. (2021, March 10). FIN8 Returns with Improved BADHATCH Toolkit. Retrieved September 8, 2021.

-

 Check Point. (2020, November 26). Bandook: Signed & Delivered. Retrieved May 31, 2021.

-

 Sherstobitoff, R. (2018, March 08). Hidden Cobra Targets Turkish Financial Sector With New Bankshot Implant. Retrieved May 18, 2018.

-

 Kirill Boychenko. (2025, July 14). Contagious Interview Campaign Escalates With 67 Malicious npm Packages and New Malware Loader. Retrieved October 19, 2025.

-

 Unit 42. (2023, November 21). Hacking Employers and Seeking Employment: Two Job-Related Campaigns Bear Hallmarks of North Korean Threat Actors. Retrieved October 17, 2025.

-

 Unit42. (2024, October 9). Contagious Interview: DPRK Threat Actors Lure Tech Industry Job Seekers to Install New Variants of BeaverTail and InvisibleFerret Malware. Retrieved October 17, 2025.

-

 Mercer, W., et al. (2020, March 5). Bisonal: 10 years of play. Retrieved January 26, 2022.

-

 Microsoft Incident Response. (2023, July 6). The five-day job: A BlackByte ransomware intrusion case study. Retrieved December 16, 2024.

-

 NHS Digital . (2020, August 20). BLINDINGCAN Remote Access Trojan. Retrieved August 20, 2020.

-

 US-CERT. (2020, August 19). MAR-10295134-1.v1 – North Korean Remote Access Trojan: BLINDINGCAN. Retrieved August 19, 2020.

-

 Cash, D., Grunzweig, J., Meltzer, M., Adair, S., Lancaster, T. (2021, August 17). North Korean APT InkySquid Infects Victims Using Browser Exploits. Retrieved September 30, 2021.

-

 CheckPoint Research. (2021, July 1). IndigoZebra APT continues to attack Central Asia with evolving tools. Retrieved September 24, 2021.

-

 CrowdStrike. (2025, December 4). Unveiling WARP PANDA: A New Sophisticated China-Nexus Adversary. Retrieved April 16, 2026.

-

 DHS/CISA. (2026, February 11). AR25-338A: BRICKSTORM Backdoor. Retrieved April 16, 2026.

-

 Huseyin Can Yuceel. (2025, October 1). BRICKSTORM Malware: UNC5221 Targets Tech and Legal Sectors in the United States. Retrieved April 16, 2026.

-

 Matt Lin, Austin Larsen, John Wolfram, Ashley Pearson, Josh Murchie, Lukasz Lamparski, Joseph Pisano, Ryan Hall, Ron Craft, Shawn Crew, Billy Wong, Tyler McLellan. (2024, April 4). Cutting Edge, Part 4: Ivanti Connect Secure VPN Post-Exploitation Lateral Movement Case Studies. Retrieved April 16, 2026.

-

 NVISO Incident Response. (2025, April 1). BRICKSTORM Backdoor Analysis: A Persistent Espionage Threat to European Industries. Retrieved April 16, 2026.

-

 Resecurity Threat Intelligence & Incident Analysis. (2025, October 22). F5 BIG-IP Source Code Leak Tied to State-Linked Campaigns Using BRICKSTORM Backdoor. Retrieved April 16, 2026.

-

 Sarah Yoder, John Wolfram, Ashley Pearson, Doug Bienstock, Josh Madeley, Josh Murchie, Brad Slaybaugh, Matt Lin, Geoff Carstairs, Austin Larsen. (2025, September 24). Another BRICKSTORM: Stealthy Backdoor Enabling Espionage into Tech and Legal Sectors. Retrieved April 16, 2026.

-

 Stolyarov, V. (2022, March 17). Exposing initial access broker with ties to Conti. Retrieved August 18, 2022.

-

 Rufus Brown, Van Ta, Douglas Bienstock, Geoff Ackerman, John Wolfram. (2022, March 8). Does This Look Infected? A Summary of APT41 Targeting U.S. State Governments. Retrieved July 8, 2022.

-

 Falcone, R. and Miller-Osborn, J.. (2016, January 24). Scarlet Mimic: Years-Long Espionage Campaign Targets Minority Activists. Retrieved February 10, 2016.

-

 Falcone, R., Lee, B. (2018, November 20). Sofacy Continues Global Attacks and Wheels Out New ‘Cannon’ Trojan. Retrieved November 26, 2018.

-

 Giuliani, M., Allievi, A. (2011, February 28). Carberp - a modular information stealing trojan. Retrieved September 12, 2024.

-

 Trusteer Fraud Prevention Center. (2010, October 7). Carberp Under the Hood of Carberp: Malware & Configuration Analysis. Retrieved July 15, 2020.

-

 ClearSky Cyber Security. (2021, January). “Lebanese Cedar” APT Global Lebanese Espionage Campaign Leveraging Web Servers. Retrieved February 10, 2021.

-

 Check Point. (2022, January 11). APT35 exploits Log4j vulnerability to distribute new modular PowerShell toolkit. Retrieved January 24, 2022.

-

 Jansen, W . (2021, January 12). Abusing cloud services to fly under the radar. Retrieved September 12, 2024.

-

 Jenkins, L. at al. (2022, August 4). ROADSWEEP Ransomware - Likely Iranian Threat Actor Conducts Politically Motivated Disruptive Activity Against Albanian Government Organizations. Retrieved August 6, 2024.

-

 Dupuy, T. and Faou, M. (2021, June). Gelsemium. Retrieved November 30, 2021.

-

 Lunghi, D. (2021, August 17). Confucius Uses Pegasus Spyware-related Lures to Target Pakistani Military. Retrieved December 26, 2021.

-

 Aleksandar Milenkoski, Sreekar Madabushi, Kenneth Kinion. (2025, September 4). Contagious Interview | North Korean Threat Actors Reveal Plans and Ops by Abusing Cyber Intel Platforms. Retrieved October 20, 2025.

-

 eSentire Threat Response Unit (TRU). (2024, November 14). Bored BeaverTail & InvisibleFerret Yacht Club – A Lazarus Lure Pt.2. Retrieved October 17, 2025.

-

 Insikt Group. (2025, February 13). Inside the Scam: North Korea’s IT Worker Threat. Retrieved October 17, 2025.

-

 Kirill Boychenko. (2025, April 4). Lazarus Expands Malicious npm Campaign: 11 New Packages Add Malware Loaders and Bitbucket Payloads. Retrieved October 20, 2025.

-

 Kirill Boychenko. (2025, June 25). Another Wave: North Korean Contagious Interview Campaign Drops 35 New Malicious npm Packages. Retrieved October 19, 2025.

-

 Matej Havranek. (2025, February 20). DeceptiveDevelopment targets freelance developers. Retrieved October 17, 2025.

-

 Ryan Sherstobitoff. (2024, October 29). Inside a North Korean Phishing Operation Targeting DevOps Employees. Retrieved October 20, 2025.

-

 Microsoft. (2022, June 2). Exposing POLONIUM activity and infrastructure targeting Israeli organizations. Retrieved July 1, 2022.

-

 N. Baisini. (2022, July 13). Transparent Tribe begins targeting education sector in latest campaign. Retrieved September 22, 2022.

-

 Faou, M. (2020, December 2). Turla Crutch: Keeping the “back door” open. Retrieved December 4, 2020.

-

 Kohler, A. and Lopez, C. (2024, April 30). Malware: Cuckoo Behaves Like Cross Between Infostealer and Spyware. Retrieved August 20, 2024.

-

 PwC Threat Intelligence. (2023, October 25). Yellow Liderc ships its scripts and delivers IMAPLoader malware. Retrieved August 14, 2024.

-

 NCSC. (2022, February 23). Cyclops Blink Malware Analysis Report. Retrieved March 3, 2022.

-

 Adi Zeligson & Rotem Kerner. (2018, November 13). Enter The DarkGate - New Cryptocurrency Mining and Ransomware Campaign. Retrieved February 9, 2024.

-

 El-Banna, M., et al. (2025, November 17). Frontline Intelligence: Analysis of UNC1549 TTPs, Custom Tools, and Malware Targeting the Aerospace and Defense Ecosystem. Retrieved September 28, 2026.

-

 Shivtarkar, N. and Kumar, A. (2022, June 9). Lyceum .NET DNS Backdoor. Retrieved June 23, 2022.

-

 Fishbein, N., Kajiloti, M.. (2020, July 28). Watch Your Containers: Doki Infecting Docker Servers in the Cloud. Retrieved March 30, 2021.

-

 NSA/FBI. (2020, August). Russian GRU 85th GTsSS Deploys Previously Undisclosed Drovorub Malware. Retrieved August 25, 2020.

-

 Mike Stokkel et al. (2024, July 18). APT41 Has Arisen From the DUST. Retrieved September 16, 2024.

-

 GReAT. (2019, April 10). Gaza Cybergang Group1, operation SneakyPastes. Retrieved May 13, 2020.

-

 hasherezade. (2015, November 4). A Technical Look At Dyreza. Retrieved June 15, 2020.

-

 Bilodeau, O., Bureau, M., Calvet, J., Dorais-Joncas, A., Léveillé, M., Vanheuverzwijn, B. (2014, March 18). Operation Windigo – the vivisection of a large Linux server‑side credential‑stealing malware campaign. Retrieved February 10, 2021.

-

 Marc-Etienne M.Léveillé. (2024, May 1). Ebury is alive but unseen. Retrieved May 21, 2024.

-

 Trend Micro. (2019, January 16). Exploring Emotet's Activities . Retrieved March 25, 2019.

-

 Binary Defense. (n.d.). Emotet Evolves With new Wi-Fi Spreader. Retrieved September 8, 2023.

-

 Schroeder, W., Warner, J., Nelson, M. (n.d.). Github PowerShellEmpire. Retrieved April 28, 2016.

-

 Adamitis, D. et al. (2019, June 4). It's alive: Threat actors cobble together open-source pieces into monstrous Frankenstein campaign. Retrieved May 11, 2020.

-

 Adamitis, D. (2020, May 6). Phantom in the Command Shell. Retrieved November 17, 2024.

-

 Hada, H. (2021, December 28). Flagpro The new malware used by BlackTech. Retrieved March 25, 2022.

-

 Financial Security Institute. (2020, February 28). Profiling of TA505 Threat Group That Continues to Attack the Financial Sector. Retrieved July 14, 2022.

-

 Ramin Nafisi. (2021, September 27). FoggyWeb: Targeted NOBELIUM malware leads to persistent backdoor. Retrieved October 4, 2021.

-

 Vrabie, V. (2020, November). Dissecting a Chinese APT Targeting South Eastern Asian Government Institutions. Retrieved September 19, 2022.

-

 Cybereason Nocturnus. (2019, June 25). Operation Soft Cell: A Worldwide Campaign Against Telecommunications Providers. Retrieved July 18, 2019.

-

 Kasza, A. and Reichel, D. (2017, February 27). The Gamaredon Group Toolset Evolution. Retrieved March 1, 2017.

-

 Rusnák, Z. (2024, September 26). Cyberespionage the Gamaredon way: Analysis of toolset used to spy on Ukraine in 2022 and 2023. Retrieved October 30, 2024.

-

 Threat Hunter Team, Symantec and Carbon Black. (2025, April 10). Shuckworm Targets Foreign Military Mission Based in Ukraine. Retrieved July 23, 2025.

-

 Trustwave SpiderLabs. (2020, June 25). The Golden Tax Department and Emergence of GoldenSpy Malware. Retrieved July 23, 2020.

-

 Nafisi, R., Lelli, A. (2021, March 4). GoldMax, GoldFinder, and Sibot: Analyzing NOBELIUM’s layered persistence. Retrieved March 8, 2021.

-

 Smith, L., Leathery, J., Read, B. (2021, March 4). New SUNSHUTTLE Second-Stage Backdoor Uncovered Targeting U.S.-Based Entity; Possible Connection to UNC2452. Retrieved March 12, 2021.

-

 Dahan, A. (2017). Operation Cobalt Kitty. Retrieved December 27, 2018.

-

 ESET. (2020, April 28). Grandoreiro: How engorged can an EXE get?. Retrieved November 13, 2020.

-

 Priego, A. (2021, July). THE BROTHERS GRIM: THE REVERSING TALE OF GRIMAGENT MALWARE USED BY RYUK. Retrieved September 19, 2024.

-

 Patil, S. and Williams, M.. (2019, June 5). Government Sector in Central Asia Targeted With New HAWKBALL Backdoor Delivered via Microsoft Office Vulnerabilities. Retrieved June 20, 2019.

-

 Singh, S. Singh, A. (2020, June 11). The Return on the Higaisa APT. Retrieved March 2, 2021.

-

 CISA. (2022, September 23). AA22-264A Iranian State Actors Conduct Cyber Operations Against the Government of Albania. Retrieved August 6, 2024.

-

 US-CERT. (2019, April 10). MAR-10135536-8 – North Korean Trojan: HOPLIGHT. Retrieved April 19, 2019.

-

 Knight, S.. (2020, April 16). VMware Carbon Black TAU Threat Analysis: The Evolution of Lazarus. Retrieved May 1, 2020.

-

 Alexndru-Cristian Bardas. (2025, October 30). DPRK’s Playbook: Kimsuky’s HttpTroy and Lazarus’s New BLINDINGCAN Variant. Retrieved April 8, 2026.

-

 CrowdStrike. (2022, May). ICEAPPLE: A NOVEL INTERNET INFORMATION SERVICES (IIS) POST-EXPLOITATION FRAMEWORK. Retrieved June 27, 2022.

-

 QiAnXin Threat Intelligence Center. (2019, February 18). APT-C-36: Continuous Attacks Targeting Colombian Government Institutions and Corporations. Retrieved May 5, 2020.

-

 Anton Cherepanov. (2017, June 12). Win32/Industroyer: A new threat for industrial controls systems. Retrieved December 18, 2020.

-

 Seongsu Park. (2024, November 4). From Pyongyang to Your Payroll: The Rise of North Korean Remote Workers in the West. Retrieved October 17, 2025.

-

 Amitai Ben & Shushan Ehrlich. (2021, May). From Wiper to Ransomware: The Evolution of Agrius. Retrieved May 21, 2024.

-

 Villeneuve, N., Bennett, J. T., Moran, N., Haq, T., Scott, M., & Geers, K. (2014). OPERATION “KE3CHANG”: Targeted Attacks Against Ministries of Foreign Affairs. Retrieved November 12, 2014.

-

 Dumont, R., M.Léveillé, M., Porcher, H. (2018, December 1). THE DARK SIDE OF THE FORSSHE A landscape of OpenSSH backdoors. Retrieved July 16, 2020.

-

 Kayal, A. et al. (2021, October). LYCEUM REBORN: COUNTERINTELLIGENCE IN THE MIDDLE EAST. Retrieved June 14, 2022.

-

 Dahan, A. et al. (2020, November 2). Back to the Future: Inside the Kimsuky KGH Spyware Suite. Retrieved November 6, 2020.

-

 Tarakanov , D.. (2013, September 11). The “Kimsuky” Operation: A North Korean APT?. Retrieved August 13, 2019.

-

 An, J and Malhotra, A. (2021, November 10). North Korean attackers use malicious blogs to deliver malware to high-profile South Korean targets. Retrieved December 29, 2021.

-

 Rascagneres, P. (2017, May 03). KONNI: A Malware Under The Radar For Years. Retrieved November 5, 2018.

-

 Threat Intelligence Team. (2021, August 23). New variant of Konni malware used in campaign targetting Russia. Retrieved January 5, 2022.

-

 Santos, R. (2022, January 26). KONNI evolves into stealthier RAT. Retrieved April 13, 2022.

-

 Hawley, S. et al. (2023, February 2). Turla: A Galaxy of Opportunity. Retrieved May 15, 2023.

-

 Conteras, T., Splunk Research Team. (2025, September 25). From Prompt to Payload: LAMEHUG’s LLM-Driven Cyber Intrusion. Retrieved April 21, 2026.

-

 Google Threat Intelligence Group. (2025, November 5). GTIG AI Threat Tracker: Advances in Threat Actor Usage of AI Tools. Retrieved March 31, 2026.

-

 Proofpoint Threat Research and Team Cymru S2 Threat Research. (2024, April 4). Latrodectus: This Spider Bytes Like Ice . Retrieved May 31, 2024.

-

 Batista, J. (2024, June 17). Latrodectus, are you coming back?. Retrieved September 13, 2024.

-

 Novetta Threat Research Group. (2016, February 24). Operation Blockbuster: Unraveling the Long Thread of the Sony Attack. Retrieved February 25, 2016.

-

 Novetta Threat Research Group. (2016, February 24). Operation Blockbuster: Loaders, Installers and Uninstallers Report. Retrieved November 17, 2024.

-

 Sherstobitoff, R. (2018, February 12). Lazarus Resurfaces, Targets Global Banks and Bitcoin Users. Retrieved February 19, 2018.

-

 CISA. (2021, July 19). (AA21-200A) Joint Cybersecurity Advisory – Tactics, Techniques, and Procedures of Indicted APT40 Actors Associated with China’s MSS Hainan State Security Department. Retrieved August 12, 2021.

-

 CISA et al. (2024, July 8). People’s Republic of China (PRC) Ministry of State Security APT40 Tradecraft in Action. Retrieved February 3, 2025.

-

 Faou, M. (2019, May). Turla LightNeuron: One email away from remote code execution. Retrieved June 24, 2019.

-

 Stuart Ashenbrenner, Alden Schmidt. (2024, April 25). LightSpy Malware Variant Targeting macOS. Retrieved January 3, 2025.

-

 Yamout, M. (2021, November 29). WIRTE’s campaign in the Middle East ‘living off the land’ since at least 2019. Retrieved February 1, 2022.

-

 Breitenbacher, D. (2022, December 14). Unmasking MirrorFace: Operation LiberalFace targeting Japanese political entities. Retrieved April 17, 2026.

-

 Kazem, M. (2019, November 25). Trojan:W32/Lokibot. Retrieved May 15, 2020.

-

 Lechtik, M, and etl. (2021, July 14). LuminousMoth APT: Sweeping attacks for the chosen few. Retrieved October 20, 2022.

-

 Vishwajeet Kumar, Qualys. (2024, October 20). Unmasking Lumma Stealer: Analyzing Deceptive Tactics with Fake CAPTCHA. Retrieved March 22, 2025.

-

 Cara Lin, Fortinet. (2024, January 8). Deceptive Cracked Software Spreads Lumma Variant on YouTube. Retrieved March 22, 2025.

-

 Jurčacko, F. (2024, May 15). To the Moon and back(doors): Lunar landing in diplomatic missions. Retrieved June 26, 2024.

-

 ESET. (2019, July). MACHETE JUST GOT SHARPER Venezuelan government institutions under attack. Retrieved September 13, 2019.

-

 M.Léveillé, M., Cherepanov, A.. (2022, January 25). Watering hole deploys new macOS malware, DazzleSpy, in Asia. Retrieved May 6, 2022.

-

 Ehrlich, A., et al. (2022, September). THE MYSTERY OF METADOR | AN UNATTRIBUTED THREAT HIDING IN TELCOS, ISPS, AND UNIVERSITIES. Retrieved January 23, 2023.

-

 Asheer Malhotra, Vitor Ventura & Jungsoo An, Cisco Talos. (2022, September 7). MagicRAT: Lazarus’ latest gateway into victim networks. Retrieved December 30, 2024.

-

 Hromcova, Z. and Burgher, A. (2023, September 21). OilRig’s Outer Space and Juicy Mix: Same ol’ rig, new drill pipes. Retrieved November 21, 2024.

-

 Asheer Malhotra & Vitor Ventura. (2022, August 2). Manjusaka: A Chinese sibling of Sliver and Cobalt Strike. Retrieved September 4, 2024.

-

 GReAT. (2021, June 16). Ferocious Kitten: 6 Years of Covert Surveillance in Iran. Retrieved September 22, 2021.

-

 Falcone, R. (2019, March 4). New Python-Based Payload MechaFlounder Used by Chafer. Retrieved May 27, 2020.

-

 SentinelLabs. (2022, September 22). Metador Technical Appendix. Retrieved April 4, 2023.

-

 ESET Research. (2019, October 3). Casbaneiro: peculiarities of this banking Trojan that affects Brazil and Mexico. Retrieved September 23, 2021.

-

 Santos, J. and Navato, J.R. (2026, May 13). Analyzing TeamPCP’s Supply Chain Attacks: Checkmarx KICS and elementary-data in CI/CD Credential Theft. Retrieved July 16, 2026.

-

 Hunt.io. (2026, May 14). How TeamPCP's Python Toolkit Survives a C2 Takedown: FIRESCALE, GitHub, and the Victim's Own Account. Retrieved July 16, 2026.

-

 Webb, M. (2026, May 20). TeamPCP Wave Four: GitHub Breach via Poisoned VS Code Extension, durabletask PyPI Worm, and ~4,000 Internal Repositories Exfiltrated. Retrieved July 16, 2026.

-

 Rozmann, O., et al. (2024, February 27). When Cats Fly: Suspected Iranian Threat Actor UNC1549 Targets Israeli and Middle East Aerospace and Defense Sectors. Retrieved September 28, 2026.

-

 Check Point. (2025, September 22). Nimbus Manticore Deploys New Malware Targeting Europe. Retrieved September 24, 2026.

-

 Check Point. (2026, May 22). Fast and Furious – Nimbus Manticore Operations During the Iranian Conflict. Retrieved September 23, 2026.

-

 Gross, J. (2016, February 23). Operation Dust Storm. Retrieved December 22, 2021.

-

 ESET Security. (2019, November 19). Mispadu: Advertisement for a discounted Unhappy Meal. Retrieved March 13, 2024.

-

 SCILabs. (2021, December 23). Cyber Threat Profile Malteiro. Retrieved March 13, 2024.

-

 Chen, Joey. (2022, June 9). Aoqin Dragon | Newly-Discovered Chinese-linked APT Has Been Quietly Spying On Organizations For 10 Years. Retrieved July 14, 2022.

-

 ESET Research. (2025, December 2). MuddyWater: Snakes by the riverbank. Retrieved February 17, 2026.

-

 Reaqta. (2017, November 22). A dive into MuddyWater APT targeting Middle-East. Retrieved May 18, 2020.

-

 Asheer Malhotra, Jungsoo An, Kendall Mc. (2022, May 5). Mustang Panda deploys a new wave of malware targeting Europe. Retrieved August 4, 2025.

-

 EclecticIQ Threat Research Team. (2023, February 2). Mustang Panda APT Group Uses European Commission-Themed Lure to Deliver PlugX Malware. Retrieved September 9, 2025.

-

 Secureworks Counter Threat Unit Research Team. (2022, April 27). BRONZE PRESIDENT Targets Russian Speakers with Updated PlugX. Retrieved September 9, 2025.

-

 Faou, M. (2023, August 10). MoustachedBouncer: Espionage against foreign diplomats in Belarus. Retrieved September 25, 2023.

-

 Pascual, C. (2018, November 27). AutoIt-Compiled Worm Affecting Removable Media Delivers Fileless Version of BLADABINDI/njRAT Backdoor. Retrieved June 4, 2019.

-

 Global Research & Analysis Team, Kaspersky. (2024, August 19). BlindEagle flying high in Latin America. Retrieved April 16, 2026.

-

 Kaspersky Lab's Global Research & Analysis Team. (2018, October 15). Octopus-infested seas of Central Asia. Retrieved November 14, 2018.

-

 Hromcova, Z. and Burgher, A. (2023, December 14). OilRig’s persistent attacks using cloud service-powered downloaders. Retrieved November 26, 2024.

-

 Hromcova, Z. (2019, July). OKRUM AND KETRICAN: AN OVERVIEW OF RECENT KE3CHANG GROUP ACTIVITY. Retrieved May 6, 2020.

-

 Lee, B., Falcone, R. (2018, February 23). OopsIE! OilRig Uses ThreeDollars to Deliver New Trojan. Retrieved July 16, 2018.

-

 ClearSky Research Team. (2020, August 13). Operation 'Dream Job' Widespread North Korean Espionage Campaign. Retrieved December 20, 2021.

-

 Sherstobitoff, R. (2018, March 02). McAfee Uncovers Operation Honeybee, a Malicious Document Campaign Targeting Humanitarian Aid Groups. Retrieved May 16, 2018.

-

 Dantzig, M. v., Schamper, E. (2019, December 19). Operation Wocao: Shining a light on one of China’s hidden hacking groups. Retrieved October 8, 2020.

-

 Unit 42. (2022, February 25). Spear Phishing Attacks Target Organizations in Ukraine, Payloads Include the Document Stealer OutSteel and the Downloader SaintBot. Retrieved June 9, 2022.

-

 Leonardo. (2020, May 29). MALWARE TECHNICAL INSIGHT TURLA “Penquin_x64”. Retrieved March 11, 2021.

-

 John Wolfram, Josh Murchie, Matt Lin, Daniel Ainsworth, Robert Wallace, Dimiter Andonov, Dhanesh Kizhakkinan, Jacob Thompson. (2025, January 8). Ivanti Connect Secure VPN Targeted in New Zero-Day Exploitation. Retrieved April 14, 2026.

-

 Daniel Stepanic & Salim Bitam. (2024, February 23). PIKABOT, I choose you!. Retrieved July 12, 2024.

-

 Unit 42. (2022, June 13). GALLIUM Expands Targeting Across Telecommunications, Government and Finance Sectors With New PingPull Tool. Retrieved August 7, 2022.

-

 DOJ. (2024, December 20). Mag. No. 24-mj-1387 AFFIDAVIT IN SUPPORT OF AN APPLICATION FOR A NINTH SEARCH AND SEIZURE WARRANT- IN THE MATTER OF THE SEARCH AND SEIZURE OF COMPUTERS IN THE UNITED STATES INFECTED WITH PLUGX MALWARE . Retrieved September 9, 2025.

-

 Mercer, W. Rascagneres, P. Ventura, V. (2020, October 6). PoetRAT: Malware targeting public and private sector in Azerbaijan evolves . Retrieved April 9, 2021.

-

 Symantec Threat Hunter Team. (2023, October 19). Crambus: New Campaign Targets Middle Eastern Government. Retrieved November 27, 2024.

-

 GReAT. (2019, August 12). Recent Cloud Atlas activity. Retrieved May 8, 2020.

-

 Sherstobitoff, R., Malhotra, A. (2018, April 24). Analyzing Operation GhostSecret: Attack Seeks to Steal Data Worldwide. Retrieved May 16, 2018.

-

 Nicolas Verdier. (n.d.). Retrieved January 29, 2018.

-

 Kuzmenko, A. et al. (2021, September 2). QakBot technical analysis. Retrieved September 27, 2021.

-

 S2W TALON. (2022, June 16). Raccoon Stealer is Back with a New Version. Retrieved August 1, 2024.

-

 Quentin Bourgue, Pierre le Bourhis, & Sekoia TDR. (2022, June 28). Raccoon Stealer v2 - Part 1: The return of the dead. Retrieved August 1, 2024.

-

 Pierre Le Bourhis, Quentin Bourgue, & Sekoia TDR. (2022, June 29). Raccoon Stealer v2 - Part 2: In-depth analysis. Retrieved August 1, 2024.

-

 Falcone, R. (2020, July 22). OilRig Targets Middle Eastern Telecommunications Organization and Adds Novel C2 Channel with Steganography to Its Inventory. Retrieved July 28, 2020.

-

 Proofpoint Threat Insight Team, Jeremy H, Axel F. (2020, March 16). New Redline Password Stealer Malware. Retrieved September 17, 2025.

-

 Lamparski, L. et al. (2025, March 11). Ghost in the Router: China-Nexus Espionage Actor UNC3886 Targets Juniper Routers. Retrieved June 24, 2025.

-

 Legezo, D. (2019, January 30). Chafer used Remexi malware to spy on Iran-based foreign diplomatic entities. Retrieved April 17, 2019.

-

 Counter Threat Unit Research Team. (2019, September 24). REvil/Sodinokibi Ransomware. Retrieved August 4, 2020.

-

 Sherstobitoff, R., Malhotra, A., et. al.. (2018, December 18). Operation Sharpshooter Campaign Targets Global Defense, Critical Infrastructure. Retrieved May 14, 2020.

-

 Mercer, W., Rascagneres, P. (2017, April 03). Introducing ROKRAT. Retrieved May 21, 2018.

-

 Alex Turing, Hui Wang. (2021, April 28). RotaJakiro: A long live secret backdoor with 0 VT detection. Retrieved June 14, 2023.

-

 Joey Chen, Cisco Talos. (2025, February 27). Lotus Blossom espionage group targets multiple industries with different versions of Sagerunex and hacking tools. Retrieved March 15, 2025.

-

 Cherepanov, A.. (2016, December 13). The rise of TeleBots: Analyzing disruptive KillDisk attacks. Retrieved June 10, 2020.

-

 Mandiant Incident Response. (2025, July 23). From Help Desk to Hypervisor: Defending Your VMware vSphere Estate from UNC3944. Retrieved October 13, 2025.

-

 Charlie Eriksen. (2025, September 16). S1ngularity/nx attackers strike again. Retrieved April 9, 2026.

-

 Justin Moore. (2025, November 25). "Shai-Hulud" Worm Compromises npm Ecosystem in Supply Chain Attack (Updated November 26). Retrieved April 9, 2026.

-

 Merav Bar, Rami McCarthy, Barak Sharoni. (2025, September 16). Shai-Hulud: Ongoing Package Supply Chain Worm Delivering Data-Stealing Malware. Retrieved April 9, 2026.

-

 Microsoft Threat Intelligence. (2025, July 22). Disrupting active exploitation of on-premises SharePoint vulnerabilities. Retrieved October 15, 2025.

-

 ClearSky Cyber Security . (2021, August). New Iranian Espionage Campaign By “Siamesekitten” - Lyceum. Retrieved June 6, 2022.

-

 Yonathan Klijnsma. (2016, May 17). Mofang: A politically motivated information stealing adversary. Retrieved May 12, 2020.

-

 Cristian Souza, Eduardo Ovalle, Ashley Muñoz, & Christopher Zachor. (2024, May 23). ShrinkLocker: Turning BitLocker into ransomware. Retrieved December 7, 2024.

-

 Splunk Threat Research Team , Teoderick Contreras. (2024, September 5). ShrinkLocker Malware: Abusing BitLocker to Lock Your Data. Retrieved December 7, 2024.

-

 Check Point. (2021, April 8). Iran’s APT34 Returns with an Updated Arsenal. Retrieved May 5, 2021.

-

 Salvati, M. (2019, August 6). SILENTTRINITY Modules. Retrieved March 24, 2022.

-

 BishopFox. (n.d.). Sliver Download. Retrieved September 16, 2021.

-

 DHS/CISA, Cyber National Mission Force. (2020, October 1). Malware Analysis Report (MAR) MAR-10303705-1.v1 – Remote Access Trojan: SLOTHFULMEDIA. Retrieved October 2, 2020.

-

 FireEye. (2021, June 16). Smoking Out a DARKSIDE Affiliate’s Supply Chain Software Compromise. Retrieved September 22, 2021.

-

 The BlackBerry Research and Intelligence Team. (2020, November 12). The CostaRicto Campaign: Cyber-Espionage Outsourced. Retrieved May 24, 2021.

-

 Falcone, R., et al. (2020, March 3). Molerats Delivers Spark Backdoor to Government and Telecommunications Organizations. Retrieved December 14, 2020.

-

 Kumar, A., Stone-Gross, Brett. (2021, September 28). Squirrelwaffle: New Loader Delivering Cobalt Strike. Retrieved August 9, 2022.

-

 FBI, CISA, CNMF, NCSC-UK. (2022, February 24). Iranian Government-Sponsored Actors Conduct Cyber Operations Against Global Government and Commercial Networks. Retrieved September 27, 2022.

-

 Marczak, B. and Scott-Railton, J.. (2016, May 29). Keep Calm and (Don’t) Enable Macros: A New Threat Actor Targets UAE Dissidents. Retrieved June 8, 2016.

-

 DCSO CyTec Blog. (2022, November 8). #ShortAndMalicious: StrelaStealer aims for mail credentials. Retrieved December 31, 2024.

-

 Benjamin Chang, Goutam Tripathy, Pranay Kumar Chhaparwal, Anmol Maurya & Vishwa Thothathri, Palo Alto Networks. (2024, March 22). Large-Scale StrelaStealer Campaign in Early 2024. Retrieved December 31, 2024.

-

 Fortgale. (2023, September 18). StrelaStealer Malware Analysis. Retrieved December 31, 2024.

-

 Golo Mühr, Joe Fasulo & Charlotte Hammond, IBM X-Force. (2024, November 12). Strela Stealer: Today’s invoice is tomorrow’s phish. Retrieved December 31, 2024.

-

 Cybereason Nocturnus. (2022, February 1). StrifeWater RAT: Iranian APT Moses Staff Adds New Trojan to Ransomware Operations. Retrieved August 15, 2022.

-

 Mercer, W. et al. (2020, June 29). PROMETHIUM extends global reach with StrongPity3 APT. Retrieved July 20, 2020.

-

 Tudorica, R. et al. (2020, June 30). StrongPity APT - Revealing Trojanized Tools, Working Hours and Infrastructure. Retrieved July 20, 2020.

-

 Nicolas Falliere, Liam O Murchu, Eric Chien 2011, February W32.Stuxnet Dossier (Version 1.4) Retrieved November 17, 2024.

-

 Mandiant Israel Research Team. (2022, August 17). Suspected Iranian Actor Targeting Israeli Shipping, Healthcare, Government and Energy Sectors. Retrieved September 21, 2022.

-

 Schlapfer, Patrick. (2022, June 6). A New Loader Gets Ready. Retrieved December 13, 2022.

-

 Daniel Lunghi. (2023, March 1). Iron Tiger’s SysUpdate Reappears, Adds Linux Targeting. Retrieved March 20, 2023.

-

 GReAT. (2019, April 10). Project TajMahal – a sophisticated new APT framework. Retrieved October 14, 2019.

-

 McCarthy, R. (2026, March 20). Trivy Compromised: Everything You Need to Know about the Latest Supply Chain Attack. Retrieved July 1, 2026.

-

 Aqua Team. (2026, April 1). Update: Ongoing Investigation and Continued Remediation. Retrieved July 1, 2026.

-

 Sysdig Threat Research Team. (2026, March 23). TeamPCP expands: Supply chain compromise spreads from Trivy to Checkmarx GitHub Actions. Retrieved July 1, 2026.

-

 McCarthy, R., Haughom, J., Read, B. (2026, March 23). KICS GitHub Action Compromised: TeamPCP Strikes Again in Supply Chain Attack. Retrieved July 1, 2026.

-

 Patrick Wardle. (2020, July 3). OSX.EvilQuest Uncovered part ii: insidious capabilities. Retrieved March 21, 2021.

-

 Thomas Reed. (2020, July 7). Mac ThiefQuest malware may not be ransomware after all. Retrieved March 22, 2021.

-

 Kwiatkoswki, I. and Delcher, P. (2021, September 29). DarkHalo After SolarWinds: the Tomiris connection. Retrieved December 27, 2021.

-

 Beek, C. (2020, November 5). Operation North Star: Behind The Scenes. Retrieved December 20, 2021.

-

 Park, S. (2024, June 27). Kimsuky deploys TRANSLATEXT to target South Korean academia. Retrieved October 14, 2024.

-

 Dahan, A. et al. (2019, December 11). DROPPING ANCHOR: FROM A TRICKBOT INFECTION TO THE DISCOVERY OF THE ANCHOR MALWARE. Retrieved September 10, 2020.

-

 Radu Tudorica. (2021, July 12). A Fresh Look at Trickbot’s Ever-Improving VNC Module. Retrieved September 28, 2021.

-

 Jiho Kim & Sebin Lee, S2W. (2024, February 7). Kimsuky disguised as a Korean company signed with a valid certificate to distribute Troll Stealer (English ver.). Retrieved January 17, 2025.

-

 Caragay, R. (2015, March 26). URSNIF: The Multifaceted Malware. Retrieved June 5, 2019.

-

 Vaish, A. & Nemes, S. (2017, November 28). Newly Observed Ursnif Variant Employs Malicious TLS Callback Technique to Achieve Process Injection. Retrieved June 5, 2019.

-

 Proofpoint Staff. (2016, August 25). Nightmare on Tor Street: Ursnif variant Dreambot adds Tor functionality. Retrieved June 5, 2019.

-

 Salem, E. et al. (2020, May 28). VALAK: MORE THAN MEETS THE EYE . Retrieved June 19, 2020.

-

 Duncan, B. (2020, July 24). Evolution of Valak, from Its Beginnings to Mass Distribution. Retrieved August 31, 2020.

-

 Reaves, J. and Platt, J. (2020, June). Valak Malware and the Connection to Gozi Loader ConfCrew. Retrieved August 31, 2020.

-

 Nannaka, B., Chhaparwal, P. (2026, July 7). Vidar Stealer Unmasked: Code Signing Abuse, Go Loaders and File Inflation. Retrieved July 8, 2026.

-

 CYFIRMA. (2024, June 3). Vidar Stealer: An In-depth Analysis of an Information-Stealing Malware. Retrieved August 13, 2026.

-

 DomainTools Investigations. (2026, April 6). Handala: MOIS Linked Cyber Influence Ecosystem Threat Intelligence Assessment. Retrieved April 20, 2026.

-

 Harakhavik, Y. (2020, February 3). Warzone: Behind the enemy lines. Retrieved December 17, 2021.

-

 CERT-UA. (2023, February 1). UAC-0114 aka Winter Vivern to target Ukrainian and Polish GOV entities (CERT-UA#5909). Retrieved July 29, 2024.

-

 John, E. and Carvey, H. (2019, May 30). Unraveling the Spiderweb: Timelining ATT&CK Artifacts Used by GRIM SPIDER. Retrieved May 12, 2020.

-

 Shilko, J., et al. (2021, October 7). FIN12: The Prolific Ransomware Intrusion Threat Actor That Has Aggressively Pursued Healthcare Targets. Retrieved June 15, 2023.

-

 MalwareBytes Threat Intelligence Team. (2022, August 3). Woody RAT: A new feature-rich malware spotted in the wild. Retrieved December 6, 2022.

-

 Mac Threat Response, Mobile Research Team. (2020, August 13). The XCSSET Malware: Inserts Malicious Code Into Xcode Projects, Performs UXSS Backdoor Planting in Safari, and Leverages Two Zero-day Exploits. Retrieved October 5, 2021.

-

 Microsoft Threat Intelligence. (2025, March 11). New XCSSET malware adds new obfuscation, persistence techniques to infect Xcode projects. Retrieved April 2, 2025.

-

 Accenture Security. (2018, November 29). SNAKEMACKEREL. Retrieved April 15, 2019.

-

 CISA. (2020, October 29). Malware Analysis Report (AR20-303B). Retrieved December 9, 2020.

-

 Singh, S. and Antil, S. (2020, October 27). APT-31 Leverages COVID-19 Vaccine Theme and Abuses Legitimate Online Services. Retrieved March 24, 2021.

-

 Gardiner, J., Cova, M., Nagaraja, S. (2014, February). Command & Control Understanding, Denying and Detecting. Retrieved September 3, 2026.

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

## T1048 Exfiltration Over Alternative Protocol / Overview

Exfiltration Over Alternative Protocol, Technique T1048 - Enterprise | MITRE ATT&CK®

- Home

- Techniques

- Enterprise

- Exfiltration Over Alternative Protocol

Exfiltration Over Alternative Protocol

 Sub-techniques (3)

 ID
 Name

 T1048.001

 Exfiltration Over Symmetric Encrypted Non-C2 Protocol

 T1048.002

 Exfiltration Over Asymmetric Encrypted Non-C2 Protocol

 T1048.003

 Exfiltration Over Unencrypted Non-C2 Protocol

Adversaries may steal data by exfiltrating it over a different protocol than that of the existing command and control channel. The data may also be sent to an alternate network location from the main command and control server.

Alternate protocols include FTP, SMTP, HTTP/S, DNS, SMB, or any other network protocol not being used as the main command and control channel. Adversaries may also opt to encrypt and/or obfuscate these alternate channels.

Exfiltration Over Alternative Protocol can be done using various common operating system utilities such as Net/SMB or FTP.[1] On macOS and Linux curl may be used to invoke protocols such as HTTP/S or FTP/S to exfiltrate data from a system.[2]

Many IaaS and SaaS platforms (such as Microsoft Exchange, Microsoft SharePoint, GitHub, and AWS S3) support the direct download of files, emails, source code, and other sensitive information via the web console or Cloud API.

 ID: T1048

 Sub-techniques:
 T1048.001, T1048.002, T1048.003

 ⓘ

 Tactic:
 Exfiltration

 ⓘ

 Platforms: ESXi, IaaS, Linux, Network Devices, Office Suite, SaaS, Windows, macOS

 Contributors: Alfredo Abarca; William Cain

 Version: 1.6

 Created: 31 May 2017

 Last Modified: 03 September 2026

 Version Permalink

 Live Version

## T1048 Exfiltration Over Alternative Protocol / Procedure Examples

ID
 Name
 Description

 S0677

 AADInternals

AADInternals can directly download cloud user data such as OneDrive files.[3]

 S0482

 Bundlore

Bundlore uses the curl -s -L -o command to exfiltrate archived data to a URL.[2]

 S0631

 Chaes

Chaes has exfiltrated its collected data from the infected machine to the C2, sometimes using the MIME protocol.[4]

 S0503

 FrameworkPOS

FrameworkPOS can use DNS tunneling for exfiltration of credit card data.[5]

 S0203

 Hydraq

Hydraq connects to a predefined domain on port 443 to exfil gathered information.[6]

 S0641

 Kobalos

Kobalos can exfiltrate credentials over the network via UDP.[7]

 G1040

 Play

Play has used WinSCP to exfiltrate data to actor-controlled accounts.[8][9]

 S0428

 PoetRAT

PoetRAT has used a .NET tool named dog.exe to exiltrate information over an e-mail account.[10]

 G0139

 TeamTNT

TeamTNT has sent locally staged files with collected credentials to C2 servers using cURL.[11]

## T1048 Exfiltration Over Alternative Protocol / Mitigations

ID
 Mitigation
 Description

 M1057

 Data Loss Prevention

Data loss prevention can detect and block sensitive data being uploaded via web browsers.

 M1037

 Filter Network Traffic

Enforce proxies and use dedicated servers for services such as DNS and only allow those systems to communicate over respective ports/protocols, instead of all systems within a network. Cloud service providers support IP-based restrictions when accessing cloud resources. Consider using IP allowlisting along with user account management to ensure that data access is restricted not only to valid users but only from expected IP ranges to mitigate the use of stolen credentials to access data.

 M1031

 Network Intrusion Prevention

Network intrusion detection and prevention systems that use network signatures to identify traffic for specific adversary command and control infrastructure and malware can be used to mitigate activity at the network level.

 M1030

 Network Segmentation

Follow best practices for network firewall configurations to allow only necessary ports and traffic to enter and exit the network.[12]

 M1022

 Restrict File and Directory Permissions

Use access control lists on cloud storage systems and objects.

 M1018

 User Account Management

Configure user permissions groups and roles for access to cloud storage.[13] Implement strict Identity and Access Management (IAM) controls to prevent access to storage solutions except for the applications, users, and services that require access.[14] Ensure that temporary access tokens are issued rather than permanent credentials, especially when access is being granted to entities outside of the internal security boundary.[15]

## T1048 Exfiltration Over Alternative Protocol / Detection Strategy

ID
 Name
 Analytic ID
 Analytic Description

 DET0131

 Behavioral Detection Strategy for Exfiltration Over Alternative Protocol

 AN0367

Detects unusual outbound file transfer behavior using protocols like FTP, SMB, SMTP, or DNS, involving non-standard processes, off-hour activity, or uncommonly high volume.

 AN0368

Detects file exfiltration using tools like curl, scp, or custom binaries over protocols such as FTP, HTTP/S, or DNS tunneling, especially outside baseline user behavior.

 AN0369

Detects non-native file transfer via curl, Python scripts, or AppleScript using uncommon protocols like FTP, SMTP, or DNS exfiltration through mDNSResponder abuse.

 AN0370

Detects access to cloud APIs or CLI tools to move or sync files from sensitive buckets to external endpoints using protocols like HTTPS or S3 APIs.

 AN0371

Detects outbound traffic from hostd/vpxa or guest VM interfaces using unauthorized protocols such as FTP, HTTP POST bursts, or long-lived DNS tunnels.

## T1048 Exfiltration Over Alternative Protocol / References

-

 Grunzweig, J. and Falcone, R.. (2016, October 4). OilRig Malware Campaign Updates Toolset and Expands Targets. Retrieved May 3, 2017.

-

 Phil Stokes. (2021, February 16). 20 Common Tools & Techniques Used by macOS Threat Actors & Malware. Retrieved August 23, 2021.

-

 Dr. Nestori Syynimaa. (2018, October 25). AADInternals. Retrieved February 18, 2022.

-

 Salem, E. (2020, November 17). CHAES: Novel Malware Targeting Latin American E-Commerce. Retrieved June 30, 2021.

-

 Kremez, V. (2019, September 19). FIN6 “FrameworkPOS”: Point-of-Sale Malware Analysis & Internals. Retrieved September 8, 2020.

-

 Lelli, A. (2010, January 11). Trojan.Hydraq. Retrieved February 20, 2018.

-

 M.Leveille, M., Sanmillan, I. (2021, January). A WILD KOBALOS APPEARS Tricksy Linux malware goes after HPCs. Retrieved August 24, 2021.

-

 CISA. (2023, December 18). #StopRansomware: Play Ransomware AA23-352A. Retrieved September 24, 2024.

-

 Trend Micro Research. (2023, July 21). Ransomware Spotlight: Play. Retrieved September 24, 2024.

-

 Mercer, W, et al. (2020, April 16). PoetRAT: Python RAT uses COVID-19 lures to target Azerbaijan public and private sectors. Retrieved April 27, 2020.

-

 Darin Smith. (2022, April 21). TeamTNT targeting AWS, Alibaba. Retrieved August 4, 2022.

-

 Microsoft. (2004, February 6). Perimeter Firewall Design. Retrieved April 25, 2016.

-

 Amlekar, M., Brooks, C., Claman, L., et. al.. (2019, March 20). Azure Storage security guide. Retrieved October 4, 2019.

-

 Amazon. (2019, May 17). How can I secure the files in my Amazon S3 bucket?. Retrieved October 4, 2019.

-

 Amazon. (n.d.). Temporary Security Credentials. Retrieved October 18, 2019.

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

## T1071.004 DNS / Overview

Application Layer Protocol: DNS, Sub-technique T1071.004 - Enterprise | MITRE ATT&CK®

- Home

- Techniques

- Enterprise

- Application Layer Protocol

- DNS

Application Layer Protocol: DNS

 Other sub-techniques of Application Layer Protocol
 (5)

 ID
 Name

 T1071.001

 Web Protocols

 T1071.002

 File Transfer Protocols

 T1071.003

 Mail Protocols

 T1071.004

 DNS

 T1071.005

 Publish/Subscribe Protocols

Adversaries may communicate using the Domain Name System (DNS) application layer protocol to avoid detection/network filtering by blending in with existing traffic. Commands to the remote system, and often the results of those commands, will be embedded within the protocol traffic between the client and server.

The DNS protocol serves an administrative function in computer networking and thus may be very common in environments. DNS traffic may also be allowed even before network authentication is completed. DNS packets contain many fields and headers in which data can be concealed. Often known as DNS tunneling, adversaries may abuse DNS to communicate with systems under their control within a victim network while also mimicking normal, expected traffic.[1][2]

DNS beaconing may be used to send commands to remote systems via DNS queries. A DNS beacon is created by tunneling DNS traffic (i.e. Protocol Tunneling). The commands may be embedded into different DNS records, for example, TXT or A records.[3] DNS beacons may be difficult to detect because the beacons infrequently communicate with infected devices.[4] Infrequent communication conceals the malicious DNS traffic with normal DNS traffic.

 ID: T1071.004

 Sub-technique of:
 T1071

 ⓘ

 Tactic:
 Command and Control

 ⓘ

 Platforms: ESXi, Linux, Network Devices, Windows, macOS

 Contributors: Chris Heald; Jan Petrov, Citi

 Version: 1.4

 Created: 15 March 2020

 Last Modified: 03 September 2026

 Version Permalink

 Live Version

## T1071.004 DNS / Procedure Examples

ID
 Name
 Description

 S0504

 Anchor

Variants of Anchor can use DNS tunneling to communicate with C2.[5][6]

 G0026

 APT18

APT18 uses DNS for C2 communications.[7]

 G0087

 APT39

APT39 has used remote access tools that leverage DNS in communications with C2.[8]

 G0096

 APT41

APT41 used DNS for C2 communications.[9][10]

 S0360

 BONDUPDATER

BONDUPDATER can use DNS and TXT records within its DNS tunneling protocol for command and control.[11]

 S9015

 BRICKSTORM

BRICKSTORM has used DNS over HTTPS to resolve C2 infrastructure and obscure DNS traffic from inspection.[12][13][14][15][16]

 S1063

 Brute Ratel C4

Brute Ratel C4 can use DNS over HTTPS for C2.[17][18]

 G0114

 Chimera

Chimera has used Cobalt Strike to encapsulate C2 in DNS traffic.[19]

 G0080

 Cobalt Group

Cobalt Group has used DNS tunneling for C2.[20][21][22]

 S0154

 Cobalt Strike

Cobalt Strike can use a custom command and control protocol that can be encapsulated in DNS. All protocols use their standard assigned ports.[23][24][25]

 S0338

 Cobian RAT

Cobian RAT uses DNS for C2.[26]

 C0029

 Cutting Edge

During Cutting Edge, threat actors used DNS to tunnel IPv4 C2 traffic.[27]

 S1014

 DanBot

DanBot can use use IPv4 A records and IPv6 AAAA DNS records in C2 communications.[28]

 S1111

 DarkGate

DarkGate can cloak command and control traffic in DNS records from legitimate services to avoid reputation-based detection techniques. [29]

 S0354

 Denis

Denis has used DNS tunneling for C2 communications.[30][31][32]

 S1021

 DnsSystem

DnsSystem can direct queries to custom DNS servers and return C2 commands using TXT records.[33]

 S0377

 Ebury

Ebury has used DNS requests over UDP port 53 for C2.[34]

 G1003

 Ember Bear

Ember Bear has used DNS tunnelling tools, such as dnscat/2 and Iodine, for C2 purposes.[35]

 G0046

 FIN7

FIN7 has performed C2 using DNS via A, OPT, and TXT records.[36]

 S0666

 Gelsemium

Gelsemium has the ability to use DNS in communication with C2.[37]

 S0477

 Goopy

Goopy has the ability to communicate with its C2 over DNS.[32]

 S0690

 Green Lambert

Green Lambert can use DNS for C2 communications.[38][39]

 S0170

 Helminth

Helminth can use DNS for C2.[40]

 S1027

 Heyoka Backdoor

Heyoka Backdoor can use DNS tunneling for C2 communications.[41]

 S0070

 HTTPBrowser

HTTPBrowser has used DNS for command and control.[42][43]

 S0260

 InvisiMole

InvisiMole has used a custom implementation of DNS tunneling to embed C2 communications in DNS requests and replies.[44]

 G0004

 Ke3chang

Ke3chang malware RoyalDNS has used DNS for C2.[45]

 S1020

 Kevin

Variants of Kevin can communicate over DNS through queries to the server for constructed domain names with embedded information.[46]

 G0140

 LazyScripter

LazyScripter has leveraged dynamic DNS providers for C2 communications.[47]

 S0167

 Matryoshka

Matryoshka uses DNS for C2.[48][49]

 S1015

 Milan

Milan has the ability to use DNS for C2 communications.[50][46][51]

 S1047

 Mori

Mori can use DNS tunneling to communicate with C2.[52][53]

 S0699

 Mythic

Mythic supports DNS-based C2 profiles.[54]

 S0228

 NanHaiShu

NanHaiShu uses DNS for the C2 communications.[55]

 S1090

 NightClub

NightClub can use a DNS tunneling plugin to exfiltrate data by adding it to the subdomain portion of a DNS request.[56]

 G0049

 OilRig

OilRig has used DNS for C2 including the publicly available requestbin.net tunneling service.[57][58][59][60]

 S0124

 Pisloader

Pisloader uses DNS as its C2 protocol.[61]

 S0013

 PlugX

PlugX can be configured to use DNS for command and control.[42]

 S0145

 POWERSOURCE

POWERSOURCE uses DNS TXT records for C2.[62][63]

 S0184

 POWRUNER

POWRUNER can use DNS for C2 communications.[64][58]

 S0269

 QUADAGENT

QUADAGENT uses DNS for C2 communications.[65]

 S0495

 RDAT

RDAT has used DNS to communicate with the C2.[66]

 S0125

 Remsec

Remsec is capable of using DNS for C2.[67][68][69]

 S0596

 ShadowPad

ShadowPad has used DNS tunneling for C2 communications.[70]

 S1019

 Shark

Shark can use DNS in C2 communications.[50][51]

 S0633

 Sliver

Sliver can support C2 communications over DNS.[71][72][73][74][75]

 S0615

 SombRAT

SombRAT can communicate over DNS with the C2 server.[76][77]

 S0157

 SOUNDBITE

SOUNDBITE communicates via DNS for C2.[78]

 S0559

 SUNBURST

SUNBURST used DNS for C2 traffic designed to mimic normal SolarWinds API communications.[79]

 S9001

 SystemBC

SystemBC has used DNS servers to resolve .bit domains to C2 infrastructure.[80]

 S0663

 SysUpdate

SysUpdate has used DNS TXT requests as for its C2 communication.[81]

 S0146

 TEXTMATE

TEXTMATE uses DNS TXT records for C2.[62]

 G0081

 Tropic Trooper

Tropic Trooper's backdoor has communicated to the C2 over the DNS protocol.[82]

 S0022

 Uroburos

Uroburos has encoded outbound C2 communications in DNS requests consisting of character strings made to resemble standard domain names. The actual information transmitted by Uroburos is contained in the part of the character string prior to the first ‘.’ character.[83]

 S9050

 Vidar

Vidar has performed dynamic DNS resolution for gz[.]technicalprorj[.]xyz via 8.8.8[.]8.[84]

 S0514

 WellMess

WellMess has the ability to use DNS tunneling for C2 communications.[85][86]

## T1071.004 DNS / Mitigations

ID
 Mitigation
 Description

 M1037

 Filter Network Traffic

Consider filtering DNS requests to unknown, untrusted, or known bad domains and resources. Resolving DNS requests with on-premise/proxy servers may also disrupt adversary attempts to conceal data within DNS packets.

 M1031

 Network Intrusion Prevention

Network intrusion detection and prevention systems that use network signatures to identify traffic for specific adversary malware can be used to mitigate activity at the network level.

## T1071.004 DNS / Detection Strategy

ID
 Name
 Analytic ID
 Analytic Description

 DET0400

 Behavioral Detection of DNS Tunneling and Application Layer Abuse

 AN1121

Detects high-frequency or anomalous DNS queries initiated by non-browser, non-system processes (e.g., PowerShell, rundll32, python.exe) used to establish command and control via DNS tunneling.

 AN1122

Detects local daemons or scripts generating outbound DNS queries with long or frequent subdomains, indicative of DNS tunneling via tools like iodine, dnscat2, or dig from cronjobs or reverse shells.

 AN1123

Detects scripting environments (AppleScript, osascript, curl) or non-native tools performing DNS queries with encoded subdomains, often used for data exfiltration or beaconing.

 AN1124

Detects clients issuing DNS queries with high volume, long subdomain lengths, encoded payload patterns, or to known malicious infrastructure; indicative of DNS-based C2 channels.

 AN1125

Detects unusual outbound DNS traffic from ESXi hosts, often from shell scripts, custom daemons, or malicious VIBs interacting with external DNS infrastructure outside the management plane.

## T1071.004 DNS / References

-

 Palo Alto Networks. (n.d.). What Is DNS Tunneling?. Retrieved March 15, 2020.

-

 Galobardes, R. (2018, October 30). Learn how easy is to bypass firewalls using DNS tunneling (and also how to block it). Retrieved March 15, 2020.

-

 Kyle Wilhoit, Robert Falcone. (2018, September 12). OilRig Uses Updated BONDUPDATER to Target Middle Eastern Government. Retrieved July 21, 2025.

-

 Vercara. (n.d.). Retrieved July 21, 2025.

-

 Dahan, A. et al. (2019, December 11). DROPPING ANCHOR: FROM A TRICKBOT INFECTION TO THE DISCOVERY OF THE ANCHOR MALWARE. Retrieved September 10, 2020.

-

 Grange, W. (2020, July 13). Anchor_dns malware goes cross platform. Retrieved September 10, 2020.

-

 Grunzweig, J., et al. (2016, May 24). New Wekby Attacks Use DNS Requests As Command and Control Mechanism. Retrieved November 15, 2018.

-

 Rusu, B. (2020, May 21). Iranian Chafer APT Targeted Air Transportation and Government in Kuwait and Saudi Arabia. Retrieved May 22, 2020.

-

 Fraser, N., et al. (2019, August 7). Double DragonAPT41, a dual espionage and cyber crime operation APT41. Retrieved September 23, 2019.

-

 Rostovcev, N. (2021, June 10). Big airline heist APT41 likely behind a third-party attack on Air India. Retrieved August 26, 2021.

-

 Wilhoit, K. and Falcone, R. (2018, September 12). OilRig Uses Updated BONDUPDATER to Target Middle Eastern Government. Retrieved February 18, 2019.

-

 CrowdStrike. (2025, December 4). Unveiling WARP PANDA: A New Sophisticated China-Nexus Adversary. Retrieved April 16, 2026.

-

 DHS/CISA. (2026, February 11). AR25-338A: BRICKSTORM Backdoor. Retrieved April 16, 2026.

-

 Huseyin Can Yuceel. (2025, October 1). BRICKSTORM Malware: UNC5221 Targets Tech and Legal Sectors in the United States. Retrieved April 16, 2026.

-

 Matt Lin, Austin Larsen, John Wolfram, Ashley Pearson, Josh Murchie, Lukasz Lamparski, Joseph Pisano, Ryan Hall, Ron Craft, Shawn Crew, Billy Wong, Tyler McLellan. (2024, April 4). Cutting Edge, Part 4: Ivanti Connect Secure VPN Post-Exploitation Lateral Movement Case Studies. Retrieved April 16, 2026.

-

 NVISO Incident Response. (2025, April 1). BRICKSTORM Backdoor Analysis: A Persistent Espionage Threat to European Industries. Retrieved April 16, 2026.

-

 Harbison, M. and Renals, P. (2022, July 5). When Pentest Tools Go Brutal: Red-Teaming Tool Being Abused by Malicious Actors. Retrieved February 1, 2023.

-

 Kenefick, I. et al. (2022, October 12). Black Basta Ransomware Gang Infiltrates Networks via QAKBOT, Brute Ratel, and Cobalt Strike. Retrieved February 6, 2023.

-

 Jansen, W . (2021, January 12). Abusing cloud services to fly under the radar. Retrieved September 12, 2024.

-

 Svajcer, V. (2018, July 31). Multiple Cobalt Personality Disorder. Retrieved September 5, 2018.

-

 Positive Technologies. (2016, December 16). Cobalt Snatch. Retrieved October 9, 2018.

-

 Matveeva, V. (2017, August 15). Secrets of Cobalt. Retrieved October 10, 2018.

-

 Strategic Cyber LLC. (2017, March 14). Cobalt Strike Manual. Retrieved May 24, 2017.

-

 Mavis, N. (2020, September 21). The Art and Science of Detecting Cobalt Strike. Retrieved September 12, 2024.

-

 Strategic Cyber LLC. (2020, November 5). Cobalt Strike: Advanced Threat Tactics for Penetration Testers. Retrieved April 13, 2021.

-

 Yadav, A., et al. (2017, August 31). Cobian RAT – A backdoored RAT. Retrieved November 13, 2018.

-

 Lin, M. et al. (2024, January 31). Cutting Edge, Part 2: Investigating Ivanti Connect Secure VPN Zero-Day Exploitation. Retrieved February 27, 2024.

-

 SecureWorks 2019, August 27 LYCEUM Takes Center Stage in Middle East Campaign Retrieved. 2019/11/19

-

 Adi Zeligson & Rotem Kerner. (2018, November 13). Enter The DarkGate - New Cryptocurrency Mining and Ransomware Campaign. Retrieved February 9, 2024.

-

 Dahan, A. (2017, May 24). OPERATION COBALT KITTY: A LARGE-SCALE APT IN ASIA CARRIED OUT BY THE OCEANLOTUS GROUP. Retrieved November 5, 2018.

-

 Shulmin, A., Yunakovsky, S. (2017, April 28). Use of DNS Tunneling for C&C Communications. Retrieved November 5, 2018.

-

 Dahan, A. (2017). Operation Cobalt Kitty. Retrieved December 27, 2018.

-

 Shivtarkar, N. and Kumar, A. (2022, June 9). Lyceum .NET DNS Backdoor. Retrieved June 23, 2022.

-

 M.Léveillé, M.. (2014, February 21). An In-depth Analysis of Linux/Ebury. Retrieved April 19, 2019.

-

 US Cybersecurity & Infrastructure Security Agency et al. (2024, September 5). Russian Military Cyber Actors Target U.S. and Global Critical Infrastructure. Retrieved September 6, 2024.

-

 Carr, N., et al. (2018, August 01). On the Hunt for FIN7: Pursuing an Enigmatic and Evasive Global Criminal Operation. Retrieved August 23, 2018.

-

 Dupuy, T. and Faou, M. (2021, June). Gelsemium. Retrieved November 30, 2021.

-

 Sandvik, Runa. (2021, October 1). Made In America: Green Lambert for OS X. Retrieved March 21, 2022.

-

 Sandvik, Runa. (2021, October 18). Green Lambert and ATT&CK. Retrieved November 17, 2024.

-

 Falcone, R. and Lee, B.. (2016, May 26). The OilRig Campaign: Attacks on Saudi Arabian Organizations Deliver Helminth Backdoor. Retrieved May 3, 2017.

-

 Chen, Joey. (2022, June 9). Aoqin Dragon | Newly-Discovered Chinese-linked APT Has Been Quietly Spying On Organizations For 10 Years. Retrieved July 14, 2022.

-

 Dell SecureWorks Counter Threat Unit Threat Intelligence. (2015, August 5). Threat Group-3390 Targets Organizations for Cyberespionage. Retrieved August 18, 2018.

-

 Shelmire, A.. (2015, July 6). Evasive Maneuvers. Retrieved January 22, 2016.

-

 Hromcova, Z. and Cherpanov, A. (2020, June). INVISIMOLE: THE HIDDEN PART OF THE STORY. Retrieved July 16, 2020.

-

 Smallridge, R. (2018, March 10). APT15 is alive and strong: An analysis of RoyalCli and RoyalDNS. Retrieved April 4, 2018.

-

 Kayal, A. et al. (2021, October). LYCEUM REBORN: COUNTERINTELLIGENCE IN THE MIDDLE EAST. Retrieved June 14, 2022.

-

 Jazi, H. (2021, February). LazyScripter: From Empire to double RAT. Retrieved November 17, 2024.

-

 ClearSky Cyber Security and Trend Micro. (2017, July). Operation Wilted Tulip: Exposing a cyber espionage apparatus. Retrieved August 21, 2017.

-

 Minerva Labs LTD and ClearSky Cyber Security. (2015, November 23). CopyKittens Attack Group. Retrieved November 17, 2024.

-

 ClearSky Cyber Security . (2021, August). New Iranian Espionage Campaign By “Siamesekitten” - Lyceum. Retrieved June 6, 2022.

-

 Accenture. (2021, November 9). Who are latest targets of cyber group Lyceum?. Retrieved June 16, 2022.

-

 FBI, CISA, CNMF, NCSC-UK. (2022, February 24). Iranian Government-Sponsored Actors Conduct Cyber Operations Against Global Government and Commercial Networks. Retrieved September 27, 2022.

-

 Cyber National Mission Force. (2022, January 12). Iranian intel cyber suite of malware uses open source tools. Retrieved September 30, 2022.

-

 Thomas, C. (n.d.). Mythc Documentation. Retrieved March 25, 2022.

-

 F-Secure Labs. (2016, July). NANHAISHU RATing the South China Sea. Retrieved July 6, 2018.

-

 Faou, M. (2023, August 10). MoustachedBouncer: Espionage against foreign diplomats in Belarus. Retrieved September 25, 2023.

-

 Unit42. (2016, May 1). Evasive Serpens Unit 42 Playbook Viewer. Retrieved February 6, 2023.

-

 Davis, S. and Caban, D. (2017, December 19). APT34 - New Targeted Attack in the Middle East. Retrieved December 20, 2017.

-

 Bromiley, M., et al.. (2019, July 18). Hard Pass: Declining APT34’s Invite to Join Their Professional Network. Retrieved August 26, 2019.

-

 Check Point. (2021, April 8). Iran’s APT34 Returns with an Updated Arsenal. Retrieved May 5, 2021.

-

 Grunzweig, J., et al. (2016, May 24). New Wekby Attacks Use DNS Requests As Command and Control Mechanism. Retrieved August 17, 2016.

-

 Miller, S., et al. (2017, March 7). FIN7 Spear Phishing Campaign Targets Personnel Involved in SEC Filings. Retrieved March 8, 2017.

-

 Brumaghin, E. and Grady, C.. (2017, March 2). Covert Channels and Poor Decisions: The Tale of DNSMessenger. Retrieved March 8, 2017.

-

 Sardiwal, M, et al. (2017, December 7). New Targeted Attack in the Middle East by APT34, a Suspected Iranian Threat Group, Using CVE-2017-11882 Exploit. Retrieved December 20, 2017.

-

 Lee, B., Falcone, R. (2018, July 25). OilRig Targets Technology Service Provider and Government Agency with QUADAGENT. Retrieved August 9, 2018.

-

 Falcone, R. (2020, July 22). OilRig Targets Middle Eastern Telecommunications Organization and Adds Novel C2 Channel with Steganography to Its Inventory. Retrieved July 28, 2020.

-

 Symantec Security Response. (2016, August 8). Backdoor.Remsec indicators of compromise. Retrieved August 17, 2016.

-

 Kaspersky Lab's Global Research & Analysis Team. (2016, August 9). The ProjectSauron APT. Retrieved August 17, 2016.

-

 Kaspersky Lab's Global Research & Analysis Team. (2016, August 9). The ProjectSauron APT. Technical Analysis. Retrieved August 17, 2016.

-

 Kaspersky Lab. (2017, August). ShadowPad: popular server management software hit in supply chain attack. Retrieved March 22, 2021.

-

 NCSC, CISA, FBI, NSA. (2021, May 7). Further TTPs associated with SVR cyber actors. Retrieved July 29, 2021.

-

 Kervella, R. (2019, August 4). Cross-platform General Purpose Implant Framework Written in Golang. Retrieved July 30, 2021.

-

 BishopFox. (n.d.). Sliver DNS C2 . Retrieved September 15, 2021.

-

 Cybereason Global SOC and Incident Response Team. (n.d.). Sliver C2 Leveraged by Many Threat Actors. Retrieved March 24, 2025.

-

 Microsoft Security Experts. (2022, August 24). Looking for the ‘Sliver’ lining: Hunting for emerging command-and-control frameworks. Retrieved March 24, 2025.

-

 The BlackBerry Research and Intelligence Team. (2020, November 12). The CostaRicto Campaign: Cyber-Espionage Outsourced. Retrieved May 24, 2021.

-

 McLellan, T. and Moore, J. et al. (2021, April 29). UNC2447 SOMBRAT and FIVEHANDS Ransomware: A Sophisticated Financial Threat. Retrieved June 2, 2021.

-

 Carr, N.. (2017, May 14). Cyber Espionage is Alive and Well: APT32 and the Threat to Global Corporations. Retrieved June 18, 2017.

-

 FireEye. (2020, December 13). Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims With SUNBURST Backdoor. Retrieved January 4, 2021.

-

 Harmon, K., et al. (2019, August 1). SystemBC is like Christmas in July for SOCKS5 Malware and Exploit Kits . Retrieved June 13, 2025.

-

 Daniel Lunghi. (2023, March 1). Iron Tiger’s SysUpdate Reappears, Adds Linux Targeting. Retrieved March 20, 2023.

-

 Chen, J.. (2020, May 12). Tropic Trooper’s Back: USBferry Attack Targets Air gapped Environments. Retrieved May 20, 2020.

-

 FBI et al. (2023, May 9). Hunting Russian Intelligence “Snake” Malware. Retrieved June 8, 2023.

-

 Joshi, M. (2026, May 7). Unmasking a Multi-Stage Loader: AutoIt Abuse Leading to Vidar Stealer Command-and-Control Communication. Retrieved May 8, 2026.

-

 PWC. (2020, July 16). How WellMess malware has been used to target COVID-19 vaccines. Retrieved September 24, 2020.

-

 National Cyber Security Centre. (2020, July 16). Advisory: APT29 targets COVID-19 vaccine development. Retrieved September 29, 2020.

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
