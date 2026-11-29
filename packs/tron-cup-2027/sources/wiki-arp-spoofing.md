# Wikipedia: ARP spoofing

- Source: https://en.wikipedia.org/wiki/ARP_spoofing
- Accessed: 2026-11-30
- Licence or terms: CC BY-SA 4.0


## Overview

ARP spoofing - Wikipedia

Jump to content

From Wikipedia, the free encyclopedia

Type of cyberattack

For broader coverage of this topic, see Cache poisoning.

A successful ARP spoofing (poisoning) attack allows an attacker to alter routing on a network, effectively allowing for a man-in-the-middle attack.

In computer networking, ARP spoofing (also ARP cache poisoning or ARP poison routing) is a technique by which an attacker sends (spoofed) Address Resolution Protocol (ARP) messages onto a local area network. Generally, the aim is to associate the attacker's MAC address with the IP address of another host, such as the default gateway, causing any traffic meant for that IP address to be sent to the attacker instead.

ARP spoofing may allow an attacker to intercept data frames on a network, modify the traffic, or stop all traffic. Often, the attack is used as an opening for other attacks, such as denial of service, man in the middle, or session hijacking attacks.[1]

The attack can only be used on networks that use ARP, and requires the attacker to have direct access to the local network segment to be attacked.[2]

## ARP vulnerabilities

[edit]

The Address Resolution Protocol (ARP) is a widely used communications protocol for resolving internet layer addresses into link layer addresses.

When an Internet Protocol (IP) datagram is sent from one host to another in a local area network, the destination IP address must be resolved to a MAC address for transmission via the data link layer. The first host sends a broadcast packet on the local network. This packet is known as an ARP request. The second host with the IP in the ARP request then responds with a broadcast ARP reply that contains the MAC address associated with its IP.[2]

ARP is a stateless protocol. Network hosts will automatically cache any ARP replies they receive, regardless of which or any network hosts requested them. Even ARP entries that have not yet expired in the cache will be overwritten when a new ARP reply packet is received. There is no method in the ARP protocol by which a host can authenticate the peer from which the packet originated. This behavior is the vulnerability that allows ARP spoofing to occur.[1][2][3]

## Attack anatomy

[edit]

The basic principle behind ARP spoofing is to exploit the lack of authentication in the ARP protocol by sending spoofed ARP messages onto the LAN. ARP spoofing attacks can be run from a compromised host on the LAN or from an attacker's machine that is connected directly to the target LAN.[4]

Generally, the goal of the attack is to associate the attacker's host MAC address with the IP address of a target host, so that any traffic meant for the target host will be sent to the attacker's host. The attacker may choose to inspect the packets (spying), while forwarding the traffic to the actual default destination to avoid discovery, modify the data before forwarding it (man-in-the-middle attack), or launch a denial-of-service attack by causing some or all of the packets on the network to be dropped.[clarification needed]

## Defenses

[edit]

## Static ARP entries

[edit]

The simplest form of certification is the use of static, read-only entries for critical services in the ARP cache of a host. Hosts don't need to transmit ARP requests where such entries exist.[5] While static entries provide some security against spoofing, they increase maintenance effort as address mappings for all systems in the network must be generated and distributed. Securing ARP in this manner for all participants does not scale on a large network since the mapping has to be set for each pair of machines resulting in n2-n ARP entries that have to be configured when n machines are present; On each machine there must be an ARP entry for every other machine on the network; n-1 ARP entries on each of the n machines.

## Detection and prevention software

[edit]

Software that detects ARP spoofing generally relies on some form of certification or cross-checking of ARP responses. Uncertified ARP responses are then blocked. These techniques may be integrated with the DHCP server so that both dynamic and static IP addresses are certified. This capability may be implemented in individual hosts or may be integrated into Ethernet switches or other network equipment. The existence of multiple IP addresses associated with a single MAC address may indicate an ARP spoof attack, although there are legitimate uses of such a configuration. In a more passive approach, a device listens for ARP replies on a network and sends a notification via email when an ARP entry changes.[6]

AntiARP[7] also provides Windows-based spoofing prevention at the kernel level. ArpStar is a Linux module for kernel 2.6 and Linksys routers that drops invalid packets that violate mapping.

Some virtualized environments, such as the Kernel-based Virtual Machine, provide security mechanisms to prevent MAC spoofing between guests running on the same host.[8]

Some Ethernet adapters provide MAC and VLAN anti-spoofing features.[9]

OpenBSD watches passively for hosts impersonating the local host and notifies in case of any attempt to overwrite a permanent entry.[10]

## OS security

[edit]

Operating systems react differently to ARP messages. Linux ignores unsolicited replies, but uses responses to requests from other machines to update its cache. Solaris accepts updates on entries only after a timeout. In Microsoft Windows, the behavior of the ARP cache can be configured through several registry entries.[11]

## Legitimate usage

[edit]

See also: Proxy ARP

The techniques that are used in ARP spoofing can also be used to implement redundancy of network services. For example, some software allows a backup server to issue a gratuitous ARP request in order to take over for a defective server and transparently offer redundancy.[12][13] Circle[14] and CUJO are two companies that have commercialized products centered around this strategy.

ARP spoofing is often used by developers to debug IP traffic between two hosts when a switch is in use: if host A and host B are communicating through an Ethernet switch, their traffic would normally be invisible to a third monitoring host M. The developer configures A to have M's MAC address for B, and B to have M's MAC address for A; and also configures M to forward packets. M can now monitor the traffic, exactly as in a man-in-the-middle attack.[citation needed ]

## Tools

[edit]

## Defense

[edit]

Name
OS
GUI
Free
Pro­tec­tion
Per in­ter­face
Active/passive
Notes

Agnitum Outpost Firewall
WindowsYesNoYesNopassive

AntiARP
WindowsYesNoYesNoactive + passive

Antidote[15]
LinuxNoYesNo?passiveLinux daemon, monitors mappings, unusually large number of ARP packets.

Arp_Antidote[16]
LinuxNoYesNo?passiveLinux Kernel Patch for 2.4.18 – 2.4.20, watches mappings, can define action to take when.

Arpalert
LinuxNoYesNoYespassivePredefined list of allowed MAC addresses, alert if MAC that is not in list.

ArpON
LinuxNoYesYesYesactive + passivePortable handler daemon for securing ARP against spoofing, cache poisoning or poison routing attacks in static, dynamic and hybrid networks.

ArpGuard
MacYesNoYesYesactive + passive

ArpStar
LinuxNoYesYes?passive

Arpwatch
LinuxNoYesNoYespassiveKeep mappings of IP-MAC pairs, report changes via Syslog, Email.

ArpwatchNG
LinuxNoYesNoNopassiveKeep mappings of IP-MAC pairs, report changes via Syslog, Email.

Colasoft Capsa
WindowsYesNoNoYesno detection, only analysis with manual inspection

cSploit[17]
Android (rooted only)YesYesNoYespassive

elmoCut[18]WindowsYesYesNo?passiveEyeCandy ARP spoofer for Windows

Prelude IDS
??????ArpSpoof plugin, basic checks on addresses.

Panda Security
Windows??Yes?ActivePerforms basic checks on addresses

remarp
LinuxNoYesNoNopassive

Snort
Windows/LinuxNoYesNoYespassiveSnort preprocessor Arpspoof, performs basic checks on addresses

Winarpwatch
WindowsNoYesNoNopassiveKeep mappings of IP-MAC pairs, report changes via Syslog, Email.

XArp[19]
Windows, LinuxYesYes (+pro version)Yes (Linux, pro)Yesactive + passiveAdvanced ARP spoofing detection, active probing and passive checks. Two user interfaces: normal view with predefined security levels, pro view with per-interface configuration of detection modules and active validation. Windows and Linux, GUI-based.

Seconfig XP
Windows 2000/XP/2003 onlyYesYesYesNoonly activates protection built-in some versions of Windows

zANTI
Android (rooted only)YesYesNo?passive

NetSec Framework
LinuxNoYesNoNoactive

anti-arpspoof[20]
WindowsYesYes???

DefendARP[21]
??????A host-based ARP table monitoring and defense tool designed for use when connecting to public wifi. DefendARP detects ARP poisoning attacks, corrects the poisoned entry, and identifies the MAC and IP address of the attacker.

NetCutDefender[22]
Windows?????GUI for Windows that can protect from ARP attacks

## Spoofing

[edit]

Some of the tools that can be used to carry out ARP spoofing attacks:

- dSniff

- Ettercap

- arping[23]

- Cain and Abel

## See also

[edit]

- DNS spoofing

- IP address spoofing

## References

[edit]

- 1 2 Ramachandran, Vivek & Nandi, Sukumar (2005). "Detecting ARP Spoofing: An Active Technique". In Jajodia, Suchil & Mazumdar, Chandan (eds.). Information systems security: first international conference, ICISS 2005, Kolkata, India, December 19–21, 2005: proceedings. Birkhauser. p. 239. ISBN 978-3-540-30706-8.

- 1 2 3 Lockhart, Andrew (2007). Network security hacks. O'Reilly. p. 184. ISBN 978-0-596-52763-1.

- ↑ Steve Gibson (2005-12-11). "ARP Cache Poisoning". GRC.

- ↑ Moon, Daesung; Lee, Jae Dong; Jeong, Young-Sik; Park, Jong Hyuk (2014-12-19). "RTNSS: a routing trace-based network security system for preventing ARP spoofing attacks". The Journal of Supercomputing. 72 (5): 1740–1756. doi:10.1007/s11227-014-1353-0. ISSN 0920-8542. S2CID 18861134. Archived from the original on 2021-01-23. Retrieved 2021-01-23.

- ↑ Lockhart, Andrew (2007). Network security hacks. O'Reilly. p. 186. ISBN 978-0-596-52763-1.

- ↑ "A Security Approach to Prevent ARP Poisoning and Defensive tools". ResearchGate. Archived from the original on 2019-05-03. Retrieved 2019-03-22.

- ↑ AntiARP Archived June 6, 2011, at the Wayback Machine

- ↑ "Daniel P. Berrangé » Blog Archive » Guest MAC spoofing denial of service and preventing it with libvirt and KVM". Archived from the original on 2019-08-09. Retrieved 2019-08-09.

- ↑ "Archived copy". Archived from the original on 2019-09-03. Retrieved 2019-08-09.{{cite web}}: CS1 maint: archived copy as title (link)

- ↑ "Arp(4) - OpenBSD manual pages". Archived from the original on 2019-08-09. Retrieved 2019-08-09.

- ↑ "Address Resolution Protocol". 18 July 2012. Archived from the original on 2021-01-23. Retrieved 2017-08-26.

- ↑ "OpenBSD manpage for CARP (4)". Archived from the original on 2018-02-05. Retrieved 2018-02-04., retrieved 2018-02-04

- ↑ Simon Horman. "Ultra Monkey: IP Address Takeover". Archived from the original on 2012-11-18. Retrieved 2013-01-04., retrieved 2013-01-04

- ↑ Barrett, Brian. "Circle with Disney Locks Down Kids Devices from Afar". Wired. Archived from the original on 2016-10-12. Retrieved 2016-10-12., retrieved 2016-10-12

- ↑ "Antidote". Archived from the original on 2012-03-13. Retrieved 2014-04-07.

- ↑ "Arp_Antidote". Archived from the original on 2012-01-14. Retrieved 2011-08-02.

- ↑ "cSploit". tux_mind. Archived from the original on 2019-03-12. Retrieved 2015-10-17.

- ↑ "elmoCut: EyeCandy ARP Spoofer (GitHub Home Page)". GitHub.

- ↑ "XArp". Archived from the original on 2020-06-16. Retrieved 2021-01-23.

- ↑ anti-arpspoof

- ↑ "Defense Scripts | ARP Poisoning". Archived from the original on 2013-01-22. Retrieved 2013-06-08.

- ↑ "Netcut defender | Arcai.com". Archived from the original on 2019-04-08. Retrieved 2018-02-07.

- ↑ "ARP Vulnerabilities: The Complete Documentation". L0T3K. Archived from the original on 2011-03-05. Retrieved 2011-05-03.

## External links

[edit]

- Stephanie Reigns (2014-10-07). "Clearing your ARP cache on Linux". Coders Eye. Archived from the original on 2019-04-08. Retrieved 2018-03-05.

Retrieved from "https://en.wikipedia.org/w/index.php?title=ARP_spoofing&oldid=1386518463"

Categories:

- Ethernet

- Types of cyberattacks

- Hacking (computer security)

Hidden categories:

- Articles with short description

- Short description is different from Wikidata

- Wikipedia articles needing clarification from March 2026

- Webarchive template wayback links

- CS1 maint: archived copy as title

- All articles with unsourced statements

- Articles with unsourced statements from September 2026

ARP spoofing

Add topic
