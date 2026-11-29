# Wikipedia: Denial-of-service attack

- Source: https://en.wikipedia.org/wiki/Denial-of-service_attack
- Accessed: 2026-11-30
- Licence or terms: CC BY-SA 4.0


## Overview

Denial-of-service attack - Wikipedia

Jump to content

From Wikipedia, the free encyclopedia

Type of cyber-attack

"DoS" and "DDoS" redirect here. For the non-profit whistleblower site, see Distributed Denial of Secrets. For other uses, see DOS (disambiguation).

Diagram of a DDoS attack. Note how multiple computers are attacking a single computer.

In computing, a denial-of-service attack (DoS attack /dɒs/ doss[1]) is a cyberattack in which the perpetrator seeks to make a machine or network resource unavailable to its intended users by temporarily or indefinitely disrupting services of a host connected to a network. Denial of service is typically accomplished by flooding the targeted machine or resource with superfluous requests in an attempt to overload systems and prevent some or all legitimate requests from being fulfilled.[2] The range of attacks varies widely, spanning from inundating a server with millions of requests to slow its performance or with a substantial amount of invalid data, to submitting requests with an illegitimate IP address[3], and launching "low and slow" attacks aimed at keeping connections open.[4]

In a distributed denial-of-service attack (DDoS attack /ˈdiː.dɒs/ DEE-doss[5]), the incoming traffic flooding the victim originates from many different sources. More sophisticated strategies are required to mitigate this type of attack; simply attempting to block a single source is insufficient.[6][7] A DDoS attack is analogous to a group of people crowding the entry door of a shop, making it hard for legitimate customers to enter, thus disrupting trade and losing the business money. Criminal perpetrators of DDoS attacks often target sites or services hosted on high-profile web servers such as banks or credit card payment gateways. Revenge and blackmail,[8][9][10] as well as hacktivism,[11] can motivate these attacks.

## History

[edit]

Panix, the third-oldest Internet service provider (ISP) in the world, was the target of what is thought to be the first DoS attack. On September 6, 1996, Panix was subject to a SYN flood attack, which brought down its services for several days while hardware vendors, notably Cisco, figured out a proper defense.[12] The release of sample code during the event led to the online attack of Sprint, EarthLink, E-Trade, and other major corporations in the year to follow.[13]

In February 2020, Amazon Web Services experienced an attack with a peak volume of 2.3 Tb/s.[14] In July 2021, Cloudflare boasted of protecting its client from a DDoS attack from a global Mirai botnet that was up to 17.2 million requests per second.[15] Russian DDoS prevention provider Yandex said it blocked an HTTP pipelining DDoS attack on September 5, 2021 that originated from unpatched Mikrotik networking gear.[16] In the first half of 2022, the Russian invasion of Ukraine significantly shaped the cyberthreat landscape, with an increase in cyberattacks attributed to both state-sponsored actors and global hacktivist activities. The most notable event was a DDoS attack in February, the largest Ukraine has encountered, disrupting government and financial sector services. This wave of cyber aggression extended to Western allies like the UK, the US, and Germany. Particularly, the UK's financial sector saw an increase in DDoS attacks from nation-state actors and hacktivists, aimed at undermining Ukraine's allies.[17]

In February 2023, Cloudflare faced a 71 million requests per second attack which they claimed was the largest HTTP DDoS attack at the time.[18] HTTP DDoS attacks are measured by HTTP requests per second instead of packets per second or bits per second. On July 10, 2023, the fanfiction platform Archive of Our Own (AO3) faced DDoS attacks, disrupting services. Anonymous Sudan, claiming the attack for religious and political reasons, was viewed skeptically by AO3 and experts. Flashpoint, a threat intelligence vendor, noted the group's past activities but doubted their stated motives. AO3, supported by the non-profit Organization for Transformative Works (OTW) and reliant on donations, is unlikely to meet the $30,000 Bitcoin ransom.[19][20]

In August 2023, the group of hacktivists NoName057 targeted several Italian financial institutions, through the execution of slow DoS attacks.[21] On 14 January 2024, they executed a DDoS attack on Swiss federal websites, prompted by President Zelensky's attendance at the Davos World Economic Forum. Switzerland's National Cyber Security Centre quickly mitigated the attack, ensuring core federal services remained secure, despite temporary accessibility issues on some websites.[22] In October 2023, exploitation of a new vulnerability in the HTTP/2 protocol resulted in the record for largest HTTP DDoS attack being broken twice, once with a 201 million requests per second attack observed by Cloudflare,[23] and again with a 398 million requests per second attack observed by Google.[24] In August 2024, Global Secure Layer observed and reported on a record-breaking packet DDoS at 3.15 billion packets per second, which targeted an undisclosed number of unofficial Minecraft game servers.[25]

In October 2024, the Internet Archive faced two severe DDoS attacks that brought the site completely offline, immediately following a previous attack that leaked records of over 31 million of the site's users.[26][27] The hacktivist group SN_Blackmeta claimed the DDoS attack as retribution for American involvement in the Gaza war, despite the Internet Archive being unaffiliated with the United States government; however, their link with the preceding data leak remains unclear.[28]

Cloudflare claims to have recorded and successfully autonomously blocked a 40-second DDoS attack on 23 September 2025, that reached a peak volume of 22.2 Tbit/s.[29] Cloudflare has stated that over 404,000 source IPs were used to target one IP address and that the source IPs were not spoofed.[30] According to Cloudflare, this came after several other large-scale DDoS attacks, each consecutively beating the previous record, including a 7.3 Tbit/s attack in May 2025 and an 11.5 Tbit/s attack on 1 September 2025.[31] The Aisuru/Kimwolf botnet later set a record of 29.7 Tbit/s before launching an attack that peaked at 31.4 Tbit/s. Cloudflare mitigated the latter attack on 19 December 2025 and in January 2026 described it as the largest attack ever disclosed publicly.[32]

## Types

[edit]

Denial-of-service attacks are characterized by an explicit attempt by attackers to prevent legitimate use of a service. There are two general forms of DoS attacks: those that crash services and those that flood services. The most serious attacks are distributed.[33]

## Distributed DoS

[edit]

A distributed denial-of-service (DDoS) attack occurs when multiple systems flood the bandwidth or resources of a targeted system, usually one or more web servers.[33] A DDoS attack uses more than one unique IP address or machine, often from thousands of hosts infected with malware.[34][35] A distributed denial of service attack typically involves more than around 3–5 nodes on different networks; fewer nodes may qualify as a DoS attack but is not a DDoS attack.[36][37]

Most of the time, attackers operate from an endpoint that is not their intended target, for example using another user's machine to attack a server. By using another unsuspecting endpoint, if it becomes compromised, they can then move onto another workstation within the enterprise network.[38] However, even faking lots of users and executing a DoS attack, a single attacker with few computers is still very limited in the amount of traffic they can generate.[39] If the attacks are from multiple sources, it can be difficult for the host to identify and stop them.[40]

The scale of DDoS attacks has continued to rise over recent years, by 2016 exceeding a terabit per second.[41][42] Some common examples of DDoS attacks are UDP flooding, SYN flooding and DNS amplification.[43][44]

Yo-yo attack
[edit]

A yo-yo attack is a specific type of DoS/DDoS aimed at cloud-hosted applications which use autoscaling.[45][46][47] During the attack, an attacker repeatedly changes between sending a lot of traffic (which causes a scale-up) and stopping the burst (causing a scale-down as a result).[48]

## Application layer attacks

[edit]

An application layer DDoS attack (sometimes referred to as layer 7 DDoS attack) is a form of DDoS attack where attackers target application-layer processes.[49][36] The attack over-exercises specific functions or features of a website with the intention to disable those functions or features. This application-layer attack is different from an entire network attack, and is often used against financial institutions to distract IT and security personnel from security breaches.[50] In 2013, application-layer DDoS attacks represented 20% of all DDoS attacks.[51] According to research by Akamai Technologies, there have been "51 percent more application layer attacks" from Q4 2013 to Q4 2014 and "16 percent more" from Q3 2014 to Q4 2014.[52] In November 2017; Junade Ali, an engineer at Cloudflare noted that whilst network-level attacks continue to be of high capacity, they were occurring less frequently. Ali further noted that although network-level attacks were becoming less frequent, data from Cloudflare demonstrated that application-layer attacks were still showing no sign of slowing down.[53]

Method of attack
[edit]

The simplest DoS attack relies primarily on brute force, flooding the target with an overwhelming flux of packets, oversaturating its connection bandwidth or depleting the target's system resources. Bandwidth-saturating floods rely on the attacker's ability to generate the overwhelming flux of packets. A common way of achieving this today is via distributed denial-of-service, employing a botnet. An application layer DDoS attack is done mainly for specific targeted purposes, including disrupting transactions and access to databases. It requires fewer resources than network layer attacks but often accompanies them.[54] An attack may be disguised to look like legitimate traffic, except it targets specific application packets or functions. The attack on the application layer can disrupt services such as the retrieval of information or search functions on a website.[51]

## Advanced persistent DoS

[edit]

An advanced persistent DoS (APDoS) is associated with an advanced persistent threat and requires specialized DDoS mitigation.[55] These attacks can persist for weeks; the longest continuous period noted so far lasted 38 days. This attack involved approximately 50+ petabits (50,000+ terabits) of malicious traffic.[56] Attackers in this scenario may tactically switch between several targets to create a diversion to evade defensive DDoS countermeasures but all the while eventually concentrating the main thrust of the attack onto a single victim. In this scenario, attackers with continuous access to several very powerful network resources are capable of sustaining a prolonged campaign generating enormous levels of unamplified DDoS traffic. APDoS attacks are characterized by:

- advanced reconnaissance (pre-attack OSINT and extensive decoyed scanning crafted to evade detection over long periods)

- tactical execution (attack with both primary and secondary victims but the focus is on primary)

- explicit motivation (a calculated end game/goal target)

- large computing capacity (access to substantial computer power and network bandwidth)

- simultaneous multi-threaded OSI layer attacks (sophisticated tools operating at layers 3 through 7)

- persistence over extended periods (combining all the above into a concerted, well-managed attack across a range of targets).[57]

## Denial-of-service as a service

[edit]

Main article: Stresser

Some vendors provide so-called booter or stresser services, which have simple web-based front ends, and accept payment over the web. Marketed and promoted as stress-testing tools, they can be used to perform unauthorized denial-of-service attacks, and allow technically unsophisticated attackers access to sophisticated attack tools.[58] Usually powered by a botnet, the traffic produced by a consumer stresser can range anywhere from 5-50 Gbit/s, which can, in most cases, deny the average home user internet access.[59]

## Markov-modulated denial-of-service attack

[edit]

A Markov-modulated denial-of-service attack occurs when the attacker disrupts control packets using a hidden Markov model. A setting in which Markov-model-based attacks are prevalent is online gaming as the disruption of the control packet undermines gameplay and system functionality.[60]

## Symptoms

[edit]

The United States Computer Emergency Readiness Team (US-CERT) has identified symptoms of a denial-of-service attack to include:[61]

- unusually slow network performance (opening files or accessing websites),

- unavailability of a particular website, or

- inability to access any website.

## Attack techniques

[edit]

This section needs more citations. Please help improve this section by adding citations to reliable sources. Unsourced material may be challenged and removed.

Find sources: "Denial-of-service attack" – news · newspapers · books · scholar · JSTOR (February 2024) (Learn how and when to remove this message)

## Attack tools

[edit]

In cases such as MyDoom and Slowloris, the tools are embedded in malware and launch their attacks without the knowledge of the system owner. Stacheldraht is a classic example of a DDoS tool. It uses a layered structure where the attacker uses a client program to connect to handlers which are compromised systems that issue commands to the zombie agents which in turn facilitate the DDoS attack. Agents are compromised via the handlers by the attacker using automated routines to exploit vulnerabilities in programs that accept remote connections running on the targeted remote hosts. Each handler can control up to a thousand agents.[62]

In other cases a machine may become part of a DDoS attack with the owner's consent, for example, in Operation Payback organized by the group Anonymous. The Low Orbit Ion Cannon has typically been used in this way. Along with High Orbit Ion Cannon a wide variety of DDoS tools are available today, including paid and free versions, with different features available. There is an underground market for these in hacker-related forums and IRC channels.

## Application-layer attacks

[edit]

Application-layer attacks employ DoS-causing exploits and can cause server-running software to fill the disk space or consume all available memory or CPU time. Attacks may use specific packet types or connection requests to saturate finite resources by, for example, occupying the maximum number of open connections or filling the victim's disk space with logs. An attacker with shell-level access to a victim's computer may slow it until it is unusable or crash it by using a fork bomb. Another kind of application-level DoS attack is XDoS (or XML DoS) which can be controlled by modern web application firewalls (WAFs). All attacks belonging to the category of timeout exploiting.[63]

Slow DoS attacks implement an application-layer attack. Examples of threats are Slowloris, establishing pending connections with the victim, or SlowDroid, an attack running on mobile devices. Another target of DDoS attacks may be to produce added costs for the application operator, when the latter uses resources based on cloud computing. In this case, normally application-used resources are tied to a needed quality of service (QoS) level (e.g. responses should be less than 200 ms) and this rule is usually linked to automated software (e.g. Amazon CloudWatch)[64] to raise more virtual resources from the provider to meet the defined QoS levels for the increased requests. The main incentive behind such attacks may be to drive the application owner to raise the elasticity levels to handle the increased application traffic, to cause financial losses, or force them to become less competitive. A banana attack is another particular type of DoS. It involves redirecting outgoing messages from the client back onto the client, preventing outside access, as well as flooding the client with the sent packets. A LAND attack is of this type.

## Degradation-of-service attacks

[edit]

Pulsing zombies are compromised computers that are directed to launch intermittent and short-lived flooding of victim websites with the intent of merely slowing it rather than crashing it. This type of attack, referred to as degradation-of-service, can be more difficult to detect and can disrupt and hamper connection to websites for prolonged periods of time, potentially causing more overall disruption than a denial-of-service attack.[65][66] Exposure of degradation-of-service attacks is complicated further by the matter of discerning whether the server is really being attacked or is experiencing higher than normal legitimate traffic loads.[67]

## Distributed DoS attack

[edit]

If an attacker mounts an attack from a single host, it would be classified as a DoS attack. Any attack against availability would be classed as a denial-of-service attack. On the other hand, if an attacker uses many systems to simultaneously launch attacks against a remote host, this would be classified as a DDoS attack. Malware can carry DDoS attack mechanisms; one of the better-known examples of this was MyDoom. Its DoS mechanism was triggered on a specific date and time. This type of DDoS involved hardcoding the target IP address before releasing the malware and no further interaction was necessary to launch the attack. A system may also be compromised with a trojan containing a zombie agent. Attackers can also break into systems using automated tools that exploit flaws in programs that listen for connections from remote hosts. This scenario primarily concerns systems acting as servers on the web. Stacheldraht is a classic example of a DDoS tool. It uses a layered structure where the attacker uses a client program to connect to handlers, which are compromised systems that issue commands to the zombie agents, which in turn facilitate the DDoS attack. Agents are compromised via the handlers by the attacker. Each handler can control up to a thousand agents.[62] In some cases a machine may become part of a DDoS attack with the owner's consent, for example, in Operation Payback, organized by the group Anonymous. These attacks can use different types of internet packets such as TCP, UDP, ICMP, etc.

These collections of compromised systems are known as botnets. DDoS tools like Stacheldraht still use classic DoS attack methods centered on IP spoofing and amplification like smurf attacks and fraggle attacks (types of bandwidth consumption attacks). SYN floods (a resource starvation attack) may also be used. Newer tools can use DNS servers for DoS purposes. Unlike MyDoom's DDoS mechanism, botnets can be turned against any IP address. Script kiddies use them to deny the availability of well known websites to legitimate users.[68] More sophisticated attackers use DDoS tools for the purposes of extortion – including against their business rivals.[69] It has been reported that there are new attacks from internet of things (IoT) devices that have been involved in denial of service attacks.[70] One such attack peaked at around 20,000 requests per second; it came from around 900 CCTV cameras.[71] UK's GCHQ has tools built for DDoS, named PREDATORS FACE and ROLLING THUNDER.[72]

Simple attacks such as SYN floods may appear with a wide range of source IP addresses, giving the appearance of a distributed DoS. These flood attacks do not require completion of the TCP three-way handshake and attempt to exhaust the destination SYN queue or the server bandwidth. Because the source IP addresses can be trivially spoofed, an attack could come from a limited set of sources, or may even originate from a single host. Stack enhancements such as SYN cookies may be effective mitigation against SYN queue flooding but do not address bandwidth exhaustion. In 2022, TCP attacks were the leading method in DDoS incidents, accounting for 63% of all DDoS activity. This includes tactics like TCP SYN, TCP ACK, and TCP floods. With TCP being the most widespread networking protocol, its attacks are expected to remain prevalent in the DDoS threat scene.[17]

## DDoS extortion

[edit]

In 2015, DDoS botnets such as DD4BC grew in prominence, taking aim at financial institutions.[73] Cyber-extortionists typically begin with a low-level attack and a warning that a larger attack will be carried out if a ransom is not paid in bitcoin.[74] Security experts recommend targeted websites to not pay the ransom. The attackers tend to get into an extended extortion scheme once they recognize that the target is ready to pay.[75]

## HTTP slow POST DoS attack

[edit]

First discovered in 2009, the HTTP slow POST attack sends a complete, legitimate HTTP POST header, which includes a Content-Length field to specify the size of the message body to follow. However, the attacker then proceeds to send the actual message body at an extremely slow rate (e.g. 1 byte/110 seconds). Due to the entire message being correct and complete, the target server will attempt to obey the Content-Length field in the header and wait for the entire body of the message to be transmitted, which can take a very long time. The attacker establishes hundreds or even thousands of such connections until all resources for incoming connections on the victim server are exhausted, making any further connections impossible until all data has been sent. It is notable that unlike many other DoS or DDoS attacks, which try to subdue the server by overloading its network or CPU, an HTTP slow POST attack targets the logical resources of the victim, which means the victim would still have enough network bandwidth and processing power to operate.[76] Combined with the fact that the Apache HTTP Server will, by default, accept requests up to 2GB in size, this attack can be particularly powerful. HTTP slow POST attacks are difficult to differentiate from legitimate connections and are therefore able to bypass some protection systems. OWASP, an open source web application security project, released a tool to test the security of servers against this type of attack.[77]

## Challenge Collapsar (CC) attack

[edit]

A Challenge Collapsar (CC) attack is an attack where standard HTTP requests are sent to a targeted web server frequently. The Uniform Resource Identifiers (URIs) in the requests require complicated time-consuming algorithms or database operations which may exhaust the resources of the targeted web server.[78][79][80] In 2004, a Chinese hacker nicknamed KiKi invented a hacking tool to send these kinds of requests to attack a NSFOCUS firewall named Collapsar, and thus the hacking tool was known as Challenge Collapsar, or CC for short. Consequently, this type of attack got the name CC attack.[81]

## Internet Control Message Protocol (ICMP) flood

[edit]

A smurf attack relies on misconfigured network devices that allow packets to be sent to all computer hosts on a particular network via the broadcast address of the network, rather than a specific machine. The attacker will send large numbers of IP packets with the source address faked to appear to be the address of the victim.[82] Most devices on a network will, by default, respond to this by sending a reply to the source IP address. If the number of machines on the network that receive and respond to these packets is very large, the victim's computer will be flooded with traffic. This overloads the victim's computer and can even make it unusable during such an attack.[83]

Ping flood is based on sending the victim an overwhelming number of ping packets, usually using the ping command from Unix-like hosts.[a] It is very simple to launch, the primary requirement being access to greater bandwidth than the victim. Ping of death is based on sending the victim a malformed ping packet, which will lead to a system crash on a vulnerable system. The BlackNurse attack is an example of an attack taking advantage of the required Destination Port Unreachable ICMP packets.

## Nuke

[edit]

A nuke is an old-fashioned denial-of-service attack against computer networks consisting of fragmented or otherwise invalid ICMP packets sent to the target, achieved by using a modified ping utility to repeatedly send this corrupt data, thus slowing down the affected computer until it comes to a complete stop. A specific example of a nuke attack that gained some prominence is the WinNuke, which exploited the vulnerability in the NetBIOS handler in Windows 95. A string of out-of-band data was sent to TCP port 139 of the victim's machine, causing it to lock up and display a Blue Screen of Death.[84]

## Peer-to-peer attacks

[edit]

See also: Direct Connect (protocol) § Direct Connect used for DDoS attacks

Attackers have found a way to exploit a number of bugs in peer-to-peer servers to initiate DDoS attacks. The most aggressive of these peer-to-peer-DDoS attacks exploits the DC++ file sharing network.[85] With peer-to-peer attacks there is no botnet and the attacker does not have to communicate with the clients it subverts. Instead, the attacker acts as a puppet master, instructing clients of large peer-to-peer file sharing hubs to disconnect from their peer-to-peer network and to connect to the victim's website instead.[85][86][87]

## Permanent denial-of-service attacks

[edit]

Permanent denial-of-service (PDoS), also known loosely as phlashing,[88] is an attack that damages a system so badly that it requires replacement or reinstallation of hardware.[89] Unlike the distributed denial-of-service attack, a PDoS attack exploits security flaws which allow remote administration on the management interfaces of the victim's hardware, such as routers, printers, or other networking hardware. The attacker uses these vulnerabilities to replace a device's firmware with a modified, corrupt, or defective firmware image—a process which when done legitimately is known as flashing. The intent is to brick the device, rendering it unusable for its original purpose until it can be repaired or replaced. The PDoS is a pure hardware-targeted attack that can be much faster and requires fewer resources than using a botnet in a DDoS attack. Because of these features, and the potential and high probability of security exploits on network-enabled embedded devices, this technique has come to the attention of numerous hacking communities. BrickerBot, a piece of malware that targeted IoT devices, used PDoS attacks to disable its targets.[90] PhlashDance is a tool created by Rich Smith (an employee of Hewlett-Packard's Systems Security Lab) used to detect and demonstrate PDoS vulnerabilities at the 2008 EUSecWest Applied Security Conference in London, UK.[91]

## Reflected attack

[edit]

A distributed denial-of-service attack may involve sending forged requests of some type to a very large number of computers that will reply to the requests. Using Internet Protocol address spoofing, the source address is set to that of the targeted victim, which means all the replies will go to (and flood) the target. This reflected attack form is sometimes called a distributed reflective denial-of-service (DRDoS) attack.[92] ICMP echo request attacks (Smurf attacks) can be considered one form of reflected attack, as the flooding hosts send Echo Requests to the broadcast addresses of mis-configured networks, thereby enticing hosts to send Echo Reply packets to the victim. Some early DDoS programs implemented a distributed form of this attack.

## Amplification

[edit]

Amplification attacks are used to magnify the bandwidth that is sent to a victim. Many services can be exploited to act as reflectors, some harder to block than others.[93] US-CERT have observed that different services may result in different amplification factors, as tabulated below:[94]

UDP-based amplification attacks

Protocol
Amplification factor
Notes

Mitel MiCollab
2,200,000,000[95]

Memcached
50,000
Fixed in version 1.5.6[96]

NTP
556.9
Fixed in version 4.2.7p26[97]

CHARGEN
358.8

DNS
up to 179[98]

QOTD
140.3

Quake Network Protocol
63.9
Fixed in version 71

BitTorrent
4.0 - 54.3[99]
Fixed in libuTP since 2015

CoAP
10 - 50

ARMS
33.5

SSDP
30.8

Kad
16.3

SNMPv2
6.3

Steam Protocol
5.5

NetBIOS
3.8

DNS amplification attacks involves an attacker sending a DNS name lookup request to one or more public DNS servers, spoofing the source IP address of the targeted victim. The attacker tries to request as much information as possible, thus amplifying the DNS response that is sent to the targeted victim. Since the size of the request is significantly smaller than the response, the attacker is easily able to increase the amount of traffic directed at the target.[100][101]

Simple Network Management Protocol (SNMP) and Network Time Protocol (NTP) can also be exploited as reflectors in an amplification attack. An example of an amplified DDoS attack through the NTP is through a command called monlist, which sends the details of the last 600 hosts that have requested the time from the NTP server back to the requester. A small request to this time server can be sent using a spoofed source IP address of some victim, which results in a response 556.9 times the size of the request being sent to the victim. This becomes amplified when using botnets that all send requests with the same spoofed IP source, which will result in a massive amount of data being sent back to the victim.[102] It is very difficult to defend against these types of attacks because the response data is coming from legitimate servers. These attack requests are also sent through UDP, which does not require a connection to the server. This means that the source IP is not verified when a request is received by the server. To bring awareness of these vulnerabilities, campaigns have been started that are dedicated to finding amplification vectors which have led to people fixing their resolvers or having the resolvers shut down completely.[citation needed ]

## Mirai botnet

[edit]

The Mirai botnet works by using a computer worm to infect hundreds of thousands of IoT devices across the internet. The worm propagates through networks and systems taking control of poorly protected IoT devices such as thermostats, Wi-Fi-enabled clocks, and washing machines.[103] The owner or user will usually have no immediate indication of when the device becomes infected. The IoT device itself is not the direct target of the attack; it is used as part of a larger attack.[104] Once the hacker has enslaved the desired number of devices, they instruct the devices to try to contact an ISP. In October 2016, a Mirai botnet attacked Dyn which is the ISP for sites such as Twitter, Netflix, etc.[103] As soon as this occurred, these websites were all unreachable for several hours.

## R-U-Dead-Yet? (RUDY)

[edit]

RUDY attack targets web applications by starvation of available sessions on the web server. Much like Slowloris, RUDY keeps sessions at a halt using never-ending POST transmissions and sending an arbitrarily large content-length header value.[105]

## SACK Panic

[edit]

Manipulating maximum segment size and selective acknowledgement (SACK) may be used by a remote peer to cause a denial of service by an integer overflow in the Linux kernel, potentially causing a kernel panic.[106] Jonathan Looney discovered CVE-2019-11477, CVE-2019-11478, CVE-2019-11479 on June 17, 2019.[107]

## Shrew attack

[edit]

The shrew attack is a denial-of-service attack on the Transmission Control Protocol where the attacker employs man-in-the-middle techniques. It exploits a weakness in TCP's re-transmission timeout mechanism, using short synchronized bursts of traffic to disrupt TCP connections on the same link.[108]

## Slow read attack

[edit]

A slow read attack sends legitimate application layer requests, but reads responses very slowly, keeping connections open longer hoping to exhaust the server's connection pool. The slow read is achieved by advertising a very small number for the TCP Receive Window size, and at the same time emptying clients' TCP receive buffer slowly, which causes a very low data flow rate.[109]

## Sophisticated low-bandwidth Distributed Denial-of-Service Attack

[edit]

A sophisticated low-bandwidth DDoS attack is a form of DoS that uses less traffic and increases its effectiveness by aiming at a weak point in the victim's system design, i.e., the attacker sends traffic consisting of complicated requests to the system.[110] Essentially, a sophisticated DDoS attack is lower in cost due to its use of less traffic, is smaller in size making it more difficult to identify, and it can hurt systems which are protected by flow control mechanisms.[110][111]

## SYN flood

[edit]

A SYN flood occurs when a host sends a flood of TCP/SYN packets, often with a forged sender address. Each of these packets is handled like a connection request, causing the server to spawn a half-open connection, send back a TCP/SYN-ACK packet, and wait for a packet in response from the sender address. However, because the sender's address is forged, the response never comes. These half-open connections exhaust the available connections the server can make, keeping it from responding to legitimate requests until after the attack ends.[112]

## Teardrop attacks

[edit]

See also: IP fragmentation attack

A teardrop attack involves sending mangled IP fragments with overlapping, oversized payloads to the target machine. This can crash various operating systems because of a bug in their TCP/IP fragmentation re-assembly code.[113] Windows 3.1x, Windows 95 and Windows NT operating systems, as well as versions of Linux before versions 2.0.32 and 2.1.63 are vulnerable to this attack.[b] One of the fields in an IP header is the fragment offset field, indicating the starting position, or offset, of the data contained in a fragmented packet relative to the data in the original packet. If the sum of the offset and size of one fragmented packet differs from that of the next fragmented packet, the packets overlap. When this happens, a server vulnerable to teardrop attacks is unable to reassemble the packets resulting in a denial-of-service condition.[116]

## Telephony denial-of-service

[edit]

Voice over IP has made abusive origination of large numbers of telephone voice calls inexpensive and easily automated while permitting call origins to be misrepresented through caller ID spoofing. According to the US Federal Bureau of Investigation, telephony denial-of-service (TDoS) has appeared as part of various fraudulent schemes:

- A scammer contacts the victim's banker or broker, impersonating the victim to request a funds transfer. The banker's attempt to contact the victim for verification of the transfer fails as the victim's telephone lines are being flooded with bogus calls, rendering the victim unreachable.[117]

- A scammer contacts consumers with a bogus claim to collect an outstanding payday loan for thousands of dollars. When the consumer objects, the scammer retaliates by flooding the victim's employer with automated calls. In some cases, the displayed caller ID is spoofed to impersonate police or law enforcement agencies.[118]

- Swatting: A scammer contacts consumers with a bogus debt collection demand and threatens to send police; when the victim balks, the scammer floods local police numbers with calls on which caller ID is spoofed to display the victim's number. Police soon arrive at the victim's residence attempting to find the origin of the calls.

TDoS can exist even without Internet telephony. In the 2002 New Hampshire Senate election phone jamming scandal, telemarketers were used to flood political opponents with spurious calls to jam phone banks on election day. Widespread publication of a number can also flood it with enough calls to render it unusable, as happened by accident in 1981 with multiple +1-area code-867-5309 subscribers inundated by hundreds of calls daily in response to the song "867-5309/Jenny". TDoS differs from other telephone harassment (such as prank calls and obscene phone calls) by the number of calls originated. By occupying lines continuously with repeated automated calls, the victim is prevented from making or receiving both routine and emergency telephone calls. Related exploits include SMS flooding attacks and black fax or continuous fax transmission by using a loop of paper at the sender.

## TTL expiry attack

[edit]

It takes more router resources to drop a packet with a TTL value of 1 or less than it does to forward a packet with a higher TTL value. When a packet is dropped due to TTL expiry, the router CPU must generate and send an ICMP time exceeded response. Generating many of these responses can overload the router's CPU.[119]

## UPnP attack

[edit]

A UPnP attack uses an existing vulnerability in Universal Plug and Play (UPnP) protocol to get past network security and flood a target's network and servers. The attack is based on a DNS amplification technique, but the attack mechanism is a UPnP router that forwards requests from one outer source to another. The UPnP router returns the data on an unexpected UDP port from a bogus IP address, making it harder to take simple action to shut down the traffic flood. According to the Imperva researchers, the most effective way to stop this attack is for companies to lock down UPnP routers.[120][121]

## SSDP reflection attack

[edit]

In 2014, it was discovered that Simple Service Discovery Protocol (SSDP) was being used in DDoS attacks known as an SSDP reflection attack with amplification. Many devices, including some residential routers, have a vulnerability in the UPnP software that allows an attacker to get replies from UDP port 1900 to a destination address of their choice. With a botnet of thousands of devices, the attackers can generate sufficient packet rates and occupy bandwidth to saturate links, causing the denial of service.[122][123][124] Because of this weakness, the network company Cloudflare has described SSDP as the "Stupidly Simple DDoS Protocol".[124]

## ARP spoofing

[edit]

ARP spoofing is a common DoS attack that involves a vulnerability in the ARP protocol that allows an attacker to associate their MAC address to the IP address of another computer or gateway, causing traffic intended for the original authentic IP to be re-routed to that of the attacker, causing a denial of service.

## Defense techniques

[edit]

Main article: DDoS mitigation

Defensive responses to denial-of-service attacks typically involve the use of a combination of attack detection, traffic classification and response tools, aiming to block traffic the tools identify as illegitimate and allow traffic that they identify as legitimate.[125] A list of response tools include the following.

## Upstream filtering

[edit]

All traffic destined to the victim is diverted to pass through a cleaning center or a scrubbing center via various methods such as: changing the victim IP address in the DNS system, tunneling methods (GRE/VRF, MPLS, SDN),[126] proxies, digital cross connects, or even direct circuits. The cleaning center separates bad traffic (DDoS and also other common internet attacks) and only passes good legitimate traffic to the victim server.[127] The victim needs central connectivity to the Internet to use this kind of service unless they happen to be located within the same facility as the cleaning center. DDoS attacks can overwhelm any type of hardware firewall, and passing malicious traffic through large and mature networks becomes more and more effective and economically sustainable against DDoS.[128]

## Application front end hardware

[edit]

Application front-end hardware is intelligent hardware placed on the network before traffic reaches the servers. It can be used on networks in conjunction with routers and switches and as part of bandwidth management. Application front-end hardware analyzes data packets as they enter the network, and identifies and drops dangerous or suspicious flows.

## Application level key completion indicators

[edit]

Approaches to detection of DDoS attacks against cloud-based applications may be based on an application layer analysis, indicating whether incoming bulk traffic is legitimate.[129] These approaches mainly rely on an identified path of value inside the application and monitor the progress of requests on this path, through markers called key completion indicators.[130] In essence, these techniques are statistical methods of assessing the behavior of incoming requests to detect if something unusual or abnormal is going on. An analogy is to a brick-and-mortar department store where customers spend, on average, a known percentage of their time on different activities such as picking up items and examining them, putting them back, filling a basket, waiting to pay, paying, and leaving. If a mob of customers arrived in the store and spent all their time picking up items and putting them back, but never made any purchases, this could be flagged as unusual behavior.

## Blackholing and sinkholing

[edit]

With blackhole routing, all the traffic to the attacked DNS or IP address is sent to a black hole (null interface or a non-existent server). To be more efficient and avoid affecting network connectivity, it can be managed by the ISP.[131] A DNS sinkhole routes traffic to a valid IP address which analyzes traffic and rejects bad packets. Sinkholing may not be efficient for severe attacks.

## IPS based prevention

[edit]

Intrusion prevention systems (IPS) are effective if the attacks have signatures associated with them. However, the trend among attacks is to have legitimate content but bad intent. Intrusion-prevention systems that work on content recognition cannot block behavior-based DoS attacks.[55] An ASIC based IPS may detect and block denial-of-service attacks because they have the processing power and the granularity to analyze the attacks and act like a circuit breaker in an automated way.[55]

## DDS based defense

[edit]

More focused on the problem than IPS, a DoS defense system (DDS) can block connection-based DoS attacks and those with legitimate content but bad intent. A DDS can also address both protocol attacks (such as teardrop and ping of death) and rate-based attacks (such as ICMP floods and SYN floods). DDS has a purpose-built system that can easily identify and obstruct denial of service attacks at a greater speed than a software-based system.[132]

## Firewalls

[edit]

In the case of a simple attack, a firewall can be adjusted to deny all incoming traffic from the attackers, based on protocols, ports, or the originating IP addresses. More complex attacks will however be hard to block with simple rules: for example, if there is an ongoing attack on port 80 (web service), it is not possible to drop all incoming traffic on this port because doing so will prevent the server from receiving and serving legitimate traffic.[133] Additionally, firewalls may be too deep in the network hierarchy, with routers being adversely affected before the traffic gets to the firewall. Also, many security tools still do not support IPv6 or may not be configured properly, so the firewalls may be bypassed during the attacks.[134]

## Routers

[edit]

Similar to switches, routers have some rate-limiting and ACL capabilities. They, too, are manually set. Most routers can be easily overwhelmed under a DoS attack. Nokia SR-OS using FP4 or FP5 processors offers DDoS protection.[135] Nokia SR-OS also uses big data analytics-based Nokia Deepfield Defender for DDoS protection.[136] Cisco IOS has optional features that can reduce the impact of flooding.[137]

## Switches

[edit]

Most switches have some rate-limiting and ACL capability. Some switches provide automatic or system-wide rate limiting, traffic shaping, delayed binding (TCP splicing), deep packet inspection and bogon filtering (bogus IP filtering) to detect and remediate DoS attacks through automatic rate filtering and WAN Link failover and balancing. These schemes will work as long as the DoS attacks can be prevented by using them. For example, SYN flood can be prevented using delayed binding or TCP splicing. Similarly, content-based DoS may be prevented using deep packet inspection. Attacks using Martian packets can be prevented using bogon filtering. Automatic rate filtering can work as long as set rate thresholds have been set correctly. WAN-link failover will work as long as both links have a DoS prevention mechanism.[55]

## Blocking vulnerable ports

[edit]

Threats may be associated with specific TCP or UDP port numbers. Blocking these ports at the firewall can mitigate an attack. For example, in an SSDP reflection attack, the key mitigation is to block incoming UDP traffic on port 1900.[138]

## Blocking based on TTL

[edit]

Blocking specific Time to live (TTL) values based on the network path length can be a viable option for blocking spoofed attacks.[139]

## Unintentional denial-of-service

[edit]

An unintentional denial-of-service can occur when a system ends up denied, not due to a deliberate attack by a single individual or group of individuals, but simply due to a sudden enormous spike in popularity. This can happen when an extremely popular website posts a prominent link to a second, less well-prepared site, for example, as part of a news story. The result is that a significant proportion of the primary site's regular users – potentially hundreds of thousands of people – click that link in the space of a few hours, having the same effect on the target website as a DDoS attack. A VIPDoS is the same, but specifically when the link was posted by a celebrity. When Michael Jackson died in 2009, websites such as Google and Twitter slowed down or even crashed.[140] Many sites' servers thought the requests were from a virus or spyware trying to cause a denial-of-service attack, warning users that their queries looked like "automated requests from a computer virus or spyware application".[141]

News sites and link sites – sites whose primary function is to provide links to interesting content elsewhere on the Internet – are most likely to cause this phenomenon. The canonical example is the Slashdot effect when receiving traffic from Slashdot. It is also known as "the Reddit hug of death"[142] and "the Digg effect".[143]

Similar unintentional denial-of-service can also occur via other media, e.g. when a URL is mentioned on television. In March 2014, after Malaysia Airlines Flight 370 went missing, DigitalGlobe launched a crowdsourcing service on which users could help search for the missing jet in satellite images. The response overwhelmed the company's servers.[144] An unintentional denial-of-service may also result from a prescheduled event created by the website itself, as was the case of the Census in Australia in 2016.[145]

Legal action has been taken in at least one such case. In 2006, Universal Tube & Rollform Equipment Corporation sued YouTube: massive numbers of would-be YouTube.com users accidentally typed the tube company's URL, utube.com. As a result, the tube company ended up having to spend large amounts of money on upgrading its bandwidth.[146]

Routers have also been known to create unintentional DoS attacks, as both D-Link and Netgear[147] routers have overloaded NTP servers by flooding them without respecting the restrictions of client types or geographical limitations.

## Side effects of attacks

[edit]

## Backscatter

[edit]

See also: Backscatter (email) and Internet background noise

In computer network security, backscatter is a side-effect of a spoofed denial-of-service attack. In this kind of attack, the attacker spoofs the source address in IP packets sent to the victim. In general, the victim machine cannot distinguish between the spoofed packets and legitimate packets, so the victim responds to the spoofed packets as it normally would. These response packets are known as backscatter.[148]

If the attacker is spoofing source addresses randomly, the backscatter response packets from the victim will be sent back to random destinations. This effect can be used by network telescopes as indirect evidence of such attacks. The term backscatter analysis refers to observing backscatter packets arriving at a statistically significant portion of the IP address space to determine the characteristics of DoS attacks and victims.

## Legality

[edit]

Numerous websites offering tools to conduct a DDoS attack were seized by the FBI under the Computer Fraud and Abuse Act.[149]

See also: Cybercrime and DPP v Lennon

Many jurisdictions have laws under which denial-of-service attacks are illegal. UNCTAD highlights that 156 countries, or 80% globally, have enacted cybercrime laws to combat its widespread impact. Adoption rates vary by region, with Europe at a 91% rate, and Africa at 72%.[150]

In the US, denial-of-service attacks may be considered a federal crime under the Computer Fraud and Abuse Act with penalties that include years of imprisonment.[151] The Computer Crime and Intellectual Property Section of the US Department of Justice handles cases of DoS and DDoS. In one example, in July 2019, Austin Thompson, aka DerpTrolling, was sentenced to 27 months in prison and $95,000 in restitution by a federal court for conducting multiple DDoS attacks on major video gaming companies, disrupting their systems for hours to days.[152][153] In June 2022, the operator of DownThem, a subscription service for launching DDoS attacks, was sentenced to two years in federal prison after a federal jury had found him guilty in September 2021. The service had been used to launch more than 200,000 DDoS attacks.[154]

In European countries, committing criminal denial-of-service attacks may, as a minimum, lead to arrest.[155] The United Kingdom is unusual in that it specifically outlawed denial-of-service attacks and set a maximum penalty of 10 years in prison with the Police and Justice Act 2006, which amended Section 3 of the Computer Misuse Act 1990.[156]

In January 2019, Europol announced that "actions are currently underway worldwide to track down the users" of Webstresser.org, a former DDoS marketplace that was shut down in April 2018 as part of Operation PowerOFF.[157] Europol said UK police were conducting a number of "live operations" targeting over 250 users of Webstresser and other DDoS services.[158] In December 2024, law enforcement agencies in 15 countries, coordinated by Europol, took 27 booter services offline in a further wave of Operation PowerOFF.[159]

On January 7, 2013, Anonymous posted a petition on the whitehouse.gov site asking that DDoS be recognized as a legal form of protest similar to the Occupy movement, the claim being that the similarity in the purpose of both is same.[160]

## See also

[edit]

- BASHLITE – 2014 computer malware

- Billion laughs attack – Denial-of-service attack at XML parsers, exploiting entity expansion

- Blaster (computer worm) – 2003 Windows computer worm

- Clear channel assessment attack – Denial of service attack against a Wi-Fi network

- Dendroid (malware) – Malware written for Android

- Distributed denial-of-service attacks on root nameservers – Type of cyber attack

- DNS Flood – Denial-of-service attack directed at a DNS server

- Hit-and-run DDoS – Type of denial-of-service cyber attack

- Industrial espionage – Theft of corporate information

- Infinite loop – Programming idiom

- Intrusion detection system – Network protection device or software

- Killer poke – Software means of causing computer hardware damage

- Lace card – Punch card with all holes punched

- Mixed threat attack – Category of computer hacking

- Network intrusion detection system – Network protection device or softwarePages displaying short descriptions of redirect targets

- 2016 Dyn cyberattack – 2016 cyberattack in Europe and North AmericaPages displaying short descriptions of redirect targets

- Paper terrorism – Use of bogus legal documents as a method of harassment

- Project Shield – Anti-distributed-denial-of-service (anti-DDoS) service

- ReDoS – Regular expression denial-of-service attack

- Resource exhaustion attack – Exploit to computer security

- Virtual sit-in – Online civil disobedience technique

- Web shell – Interface enabling remote access to a web server

- Radio jamming – Interference with authorized wireless communications

- Xor DDoS – Linux trojan malware with rootkit capabilities

- Zemra – Denial-of-service bot discovered in 2012

- Zip bomb – Malicious archive file designed to disrupt the program or system reading it

## Notes

[edit]

- ↑ The -t flag on Windows systems is much less capable of overwhelming a target, also the -l (size) flag does not allow sent packet size greater than 65500 in Windows.

- ↑ Although in September 2009, a vulnerability in Windows Vista was referred to as a teardrop attack, this targeted SMB2 which is a higher layer than the TCP packets that teardrop used.[114][115]

## References

[edit]

- ↑ "DOS | Pronunciation in English". Cambridge Dictionary. Archived from the original on 7 November 2025. Retrieved 29 August 2025.

- ↑ "Understanding Denial-of-Service Attacks". US-CERT. 6 February 2013. Retrieved 26 May 2016.

- ↑ Elleithy, Khaled; Blagovic, Drazen; Cheng, Wang; Sideleau, Paul (1 January 2005). "Denial of Service Attack Techniques: Analysis, Implementation and Comparison". School of Computer Science & Engineering Faculty Publications.

- ↑ "Slowloris DDoS attack". www.cloudflare.com (in Thai). Retrieved 23 September 2026.

- ↑ "DDoS | Pronunciation in English". Cambridge Dictionary. Retrieved 29 August 2025.

- ↑ "What is a DDoS Attack? - DDoS Meaning". Kaspersky. 13 January 2021. Archived from the original on 5 September 2021. Retrieved 5 September 2021.

- ↑ "What is a DDoS Attack?". Coudflare. Archived from the original on 4 December 2024. Retrieved 4 December 2024.

- ↑ Prince, Matthew (25 April 2016). "Empty DDoS Threats: Meet the Armada Collective". CloudFlare. Archived from the original on 3 February 2017. Retrieved 18 May 2016.

- ↑ "Brand.com President Mike Zammuto Reveals Blackmail Attempt". 5 March 2014. Archived from the original on 11 March 2014.

- ↑ "Brand.com's Mike Zammuto Discusses Meetup.com Extortion". 5 March 2014. Archived from the original on 13 May 2014.

- ↑ Halpin, Harry (17 December 2010). "The Philosophy of Anonymous". Radicalphilosophy.com. Archived from the original on 24 September 2015. Retrieved 10 September 2013.

- ↑ "Distributed Denial of Service Attacks - The Internet Protocol Journal - Volume 7, Number 4". Cisco. Archived from the original on 26 August 2019. Retrieved 26 August 2019.

- ↑ Yongmin, Chen (2021). "Distributed denial of service attacks prevention, detection and mitigation" (PDF). International Conference on Smart Data Intelligence. Retrieved 20 June 2025.

- ↑ "Amazon 'thwarts largest ever DDoS cyber-attack'". BBC News. 18 June 2020. Archived from the original on 10 January 2023. Retrieved 11 November 2020.

- ↑ "Cloudflare Mitigated Record-Setting 17.2 Million RPS DDoS Attack". SecurityWeek. 23 August 2021.

- ↑ "Yandex Pummeled by Potent Meris DDoS Botnet". threatpost.com. 10 September 2021. Archived from the original on 2 January 2023. Retrieved 23 December 2021.

- 1 2 Azure Network Security Team (21 February 2023). "2022 in review: DDoS attack trends and insights". Microsoft Security Blog. Archived from the original on 7 April 2024. Retrieved 7 April 2024.

- ↑ "Cloudflare mitigates record-breaking 71 million request-per-second DDoS attack". The Cloudflare Blog. 13 February 2023. Retrieved 13 January 2024.

- ↑ Weatherbed, Jess (11 July 2023). "AO3 fanfiction site forced offline by wave of DDoS attacks". The Verge. Retrieved 9 April 2024.

- ↑ "Archive of Our Own is down due to a DDoS attack". Polygon. 10 July 2023.

- ↑ "Settimo giorno di attacchi informatici all'Italia. NoName057(16) torna alle Banche e alle Telecomunicazioni". 6 August 2023. Archived from the original on 10 August 2023. Retrieved 8 August 2023.

- ↑ "Switzerland hit by cyberattack after Ukraine president's visit". SWI swissinfo.ch. 17 January 2024. Archived from the original on 8 April 2024. Retrieved 8 April 2024.

- ↑ "HTTP/2 Rapid Reset: deconstructing the record-breaking attack". The Cloudflare Blog. 10 October 2023. Archived from the original on 14 January 2024. Retrieved 13 January 2024.

- ↑ "Google mitigated the largest DDoS attack to date, peaking above 398 million rps". Google Cloud Blog. 10 October 2023. Archived from the original on 14 January 2024. Retrieved 13 January 2024.

- ↑ "Unprecedented 3.15 Billion Packet Rate DDoS Attack Mitigated by Global Secure Layer". globalsecurelayer.com. Archived from the original on 28 August 2024. Retrieved 28 August 2024.

- ↑ "Internet Archive hacked, data breach impacts 31 million users". www.bleepingcomputer.com. Archived from the original on 10 October 2024. Retrieved 10 October 2024.

- ↑ Davis, Wes (9 October 2024). "The Internet Archive is under attack, with a breach revealing info for 31 million accounts". The Verge. Archived from the original on 10 October 2024. Retrieved 10 October 2024.

- ↑ Boran, Marie (10 October 2024). "Hackers claim 'catastrophic' Internet Archive attack". Newsweek. Archived from the original on 18 October 2024. Retrieved 10 October 2024.

- ↑ Jess Kinghorn (24 September 2025). "Cloudflare mitigates yet another record-breaking DDoS attack—which, at 22.2 Tbps, makes it nearly twice as big as the last hyper-volumetric attack". PC Gamer. Archived from the original on 11 October 2025. Retrieved 4 October 2025.

- ↑ Kovacs, Eduard (24 September 2025). "Record-Breaking DDoS Attack Peaks at 22 Tbps and 10 Bpps". SecurityWeek. Archived from the original on 8 October 2025. Retrieved 4 October 2025.

- ↑ Arghire, Ionut (2 September 2025). "Cloudflare Blocks Record-Breaking 11.5 Tbps DDoS Attack". SecurityWeek. Archived from the original on 9 October 2025. Retrieved 4 October 2025.

- ↑ Toulas, Bill (29 January 2026). "Aisuru botnet sets new record with 31.4 Tbps DDoS attack". BleepingComputer. Retrieved 7 November 2026.

- 1 2 Taghavi Zargar, Saman (November 2013). "A Survey of Defense Mechanisms Against Distributed Denial of Service (DDoS) Flooding Attacks" (PDF). IEEE Communications Surveys & Tutorials. pp. 2046–2069. Archived (PDF) from the original on 7 March 2014. Retrieved 7 March 2014.

- ↑ Amiri, I.S.; Soltanian, M.R.K. (2015). Theoretical and Experimental Methods for Defending Against DDoS Attacks. Syngress. ISBN 978-0-12-805399-7.

- ↑ "Has Your Website Been Bitten By a Zombie?". Cloudbric. 3 August 2015. Archived from the original on 23 September 2015. Retrieved 15 September 2015.

- 1 2 "Layer Seven DDoS Attacks". Infosec Institute.

- ↑ Raghavan, S.V. (2011). An Investigation into the Detection and Mitigation of Denial of Service (DoS) Attacks. Springer. ISBN 978-81-322-0277-6.

- ↑ scottcschweitzer (2 January 2018). "2600, Attacking Enterprise Networks". The Technology Evangelist. Retrieved 21 June 2025.

- ↑ "How Do DoS and DDoS Attacks Really Work? | Baeldung on Computer Science". www.baeldung.com. 25 April 2022. Archived from the original on 20 August 2025. Retrieved 21 June 2025.

- ↑ "All You Need to Know about Denial-of-Service Attack". AppViewX. Archived from the original on 18 May 2025. Retrieved 21 June 2025.

- ↑ Goodin, Dan (28 September 2016). "Record-breaking DDoS reportedly delivered by >145k hacked cameras". Ars Technica. Archived from the original on 2 October 2016.

- ↑ Khandelwal, Swati (26 September 2016). "World's largest 1 Tbps DDoS Attack launched from 152,000 hacked Smart Devices". The Hacker News. Archived from the original on 30 September 2016.

- ↑ Bhattacharyya, Dhruba Kumar; Kalita, Jugal Kumar (27 April 2016). DDoS attacks: evolution, detection, prevention, reaction, and tolerance. Boca Raton, FL: CRC Press. ISBN 978-1-4987-2965-9. OCLC 948286117.

- ↑ "Imperva, Global DDoS Threat Landscape, 2019 Report" (PDF). Imperva.com. Imperva. Archived (PDF) from the original on 9 October 2022. Retrieved 4 May 2020.

- ↑ Sides, Mor; Bremler-Barr, Anat; Rosensweig, Elisha (17 August 2015). "Yo-Yo Attack: Vulnerability In Auto-scaling Mechanism". ACM SIGCOMM Computer Communication Review. 45 (4): 103–104. doi:10.1145/2829988.2790017. Archived from the original on 4 April 2023. Retrieved 10 May 2021.

- ↑ Barr, Anat; Ben David, Ronen (2021). "Kubernetes Autoscaling: Yo Yo Attack Vulnerability and Mitigation". Proceedings of the 11th International Conference on Cloud Computing and Services Science. pp. 34–44. arXiv:2105.00542. doi:10.5220/0010397900340044. ISBN 978-989-758-510-4. S2CID 233482002.

- ↑ Xu, Xiaoqiong; Li, Jin; Yu, Hongfang; Luo, Long; Wei, Xuetao; Sun, Gang (2020). "Towards Yo-Yo attack mitigation in cloud auto-scaling mechanism". Digital Communications and Networks. 6 (3): 369–376. doi:10.1016/j.dcan.2019.07.002. S2CID 208093679.

- ↑ "DDoS Attacks on Cloud Auto-scaling Mechanisms". Red Hat Research. Retrieved 21 June 2025.

- ↑ Lee, Newton (2013). Counterterrorism and Cybersecurity: Total Information Awareness. Springer. ISBN 978-1-4614-7205-6.

- ↑ "Gartner Says 25 Percent of Distributed Denial of Services Attacks in 2013 Will Be Application - Based". Gartner. 21 February 2013. Archived from the original on 25 February 2013. Retrieved 28 January 2014.

- 1 2 Ginovsky, John (27 January 2014). "What you should know about worsening DDoS attacks". ABA Banking Journal. Archived from the original on 9 February 2014.

- ↑ "Q4 2014 State of the Internet - Security Report: Numbers - The Akamai Blog". blogs.akamai.com. Archived from the original on 5 February 2015.

- ↑ Ali, Junade (23 November 2017). "The New DDoS Landscape". Cloudflare Blog. Archived from the original on 13 August 2023. Retrieved 7 December 2017.

- ↑ Higgins, Kelly Jackson (17 October 2013). "DDoS Attack Used 'Headless' Browser In 150-Hour Siege". Dark Reading. InformationWeek. Archived from the original on 22 January 2014. Retrieved 28 January 2014.

- 1 2 3 4 Kiyuna and Conyers (2015). Cyberwarfare Sourcebook. Lulu.com. ISBN 978-1-329-06394-5.

- ↑ Ilascu, Ionut (21 August 2014). "38-Day Long DDoS Siege Amounts to Over 50 Petabits in Bad Traffic". Softpedia News. Retrieved 29 July 2018.

- ↑ Gold, Steve (21 August 2014). "Video games company hit by 38-day DDoS attack". SC Magazine UK. Archived from the original on 1 February 2017. Retrieved 4 February 2016.

- ↑ Krebs, Brian (15 August 2015). "Stress-Testing the Booter Services, Financially". Krebs on Security. Archived from the original on 22 February 2017. Retrieved 9 September 2016.

- ↑ Mubarakali, Azath; Srinivasan, Karthik; Mukhalid, Reham; Jaganathan, Subash C. B.; Marina, Ninoslav (26 January 2020). "Security challenges in internet of things: Distributed denial of service attack detection using support vector machine-based expert systems". Computational Intelligence. 36 (4): 1580–1592. doi:10.1111/coin.12293. ISSN 0824-7935. S2CID 214114645. Archived from the original on 4 April 2023. Retrieved 6 March 2021.

- ↑ Befekadu, Getachew K.; Gupta, Vijay; Antsaklis, Panos J. (2015). "Risk-Sensitive Control Under Markov Modulated Denial-of-Service (DoS) Attack Strategies". IEEE Transactions on Automatic Control. 60 (12): 3299–3304. Bibcode:2015ITAC...60.3299B. doi:10.1109/TAC.2015.2416926. S2CID 9510043.

- ↑ McDowell, Mindi (4 November 2009). "Cyber Security Tip ST04-015 - Understanding Denial-of-Service Attacks". United States Computer Emergency Readiness Team. Archived from the original on 4 November 2013. Retrieved 11 December 2013.

- 1 2 Dittrich, David (31 December 1999). "The "stacheldraht" distributed denial of service attack tool". University of Washington. Archived from the original on 16 August 2000. Retrieved 11 December 2013.

- ↑ Cambiaso, Enrico; Papaleo, Gianluca; Chiola, Giovanni; Aiello, Maurizio (2015). "Designing and modeling the slow next DoS attack". Computational Intelligence in Security for Information Systems Conference (CISIS 2015). 249-259. Springer.

- ↑ "Amazon CloudWatch". Amazon Web Services, Inc. Archived from the original on 30 May 2015. Retrieved 30 May 2015.

- ↑ Encyclopaedia Of Information Technology. Atlantic Publishers & Distributors. 2007. p. 397. ISBN 978-81-269-0752-6.

- ↑ Schwabach, Aaron (2006). Internet and the Law. ABC-CLIO. p. 325. ISBN 978-1-85109-731-9.

- ↑ Lu, Xicheng; Wei Zhao (2005). Networking and Mobile Computing. Birkhäuser. p. 424. ISBN 978-3-540-28102-3.

- ↑ Boyle, Phillip (2000). "SANS Institute – Intrusion Detection FAQ: Distributed Denial of Service Attack Tools: n/a". SANS Institute. Archived from the original on 15 May 2008. Retrieved 2 May 2008.

- ↑ Leyden, John (23 September 2004). "US credit card firm fights DDoS attack". The Register. Archived from the original on 11 July 2017. Retrieved 2 December 2011.

- ↑ Swati Khandelwal (23 October 2015). "Hacking CCTV Cameras to Launch DDoS Attacks". The Hacker News.

- ↑ Zeifman, Igal; Gayer, Ofer; Wilder, Or (21 October 2015). "CCTV DDoS Botnet In Our Own Back Yard". incapsula.com.

- ↑ Glenn Greenwald (15 July 2014). "HACKING ONLINE POLLS AND OTHER WAYS BRITISH SPIES SEEK TO CONTROL THE INTERNET". The Intercept_. Archived from the original on 21 August 2015. Retrieved 25 December 2015.

- ↑ "Who's Behind DDoS Attacks and How Can You Protect Your Website?". Cloudbric. 10 September 2015. Archived from the original on 19 September 2015. Retrieved 15 September 2015.

- ↑ Solon, Olivia (9 September 2015). "Cyber-Extortionists Targeting the Financial Sector Are Demanding Bitcoin Ransoms". Bloomberg. Archived from the original on 30 September 2015. Retrieved 15 September 2015.

- ↑ Greenberg, Adam (14 September 2015). "Akamai warns of increased activity from DDoS extortion group". SC Magazine. Archived from the original on 16 September 2015. Retrieved 15 September 2015.

- ↑ "OWASP Plan - Strawman - Layer_7_DDOS.pdf" (PDF). Open Web Application Security Project. 18 March 2014. Archived (PDF) from the original on 9 October 2022. Retrieved 18 March 2014.

- ↑ "OWASP HTTP Post Tool". Archived from the original on 21 December 2010.

- ↑ "What Is a CC Attack?". HUAWEI CLOUD-Grow With Intelligence. Archived from the original on 5 March 2019. Retrieved 5 March 2019.

- ↑ 刘鹏; 郭洋. "CC (challenge collapsar) attack defending method, device and system". Google Patents. Archived from the original on 5 March 2019. Retrieved 5 March 2018.

- ↑ 曾宪力; 史伟; 关志来; 彭国柱. "CC (Challenge Collapsar) attack protection method and device". Google Patents. Archived from the original on 5 March 2019. Retrieved 5 March 2018.

- ↑ "史上最臭名昭著的黑客工具 CC的前世今生". NetEase (in Simplified Chinese). 驱动中国网(北京). 24 July 2014. Archived from the original on 5 March 2019. Retrieved 5 March 2019.

- ↑ Sun, Fei Xian (2011). "Danger Theory Based Risk Evaluation Model for Smurf Attacks". Key Engineering Materials. 467–469: 515–521. doi:10.4028/www.scientific.net/KEM.467-469.515. ISSN 1662-9795. S2CID 110045205.

- ↑ "Types of DDoS Attacks". Distributed Denial of Service Attacks(DDoS) Resources, Pervasive Technology Labs at Indiana University. Advanced Networking Management Lab (ANML). 3 December 2009. Archived from the original on 14 September 2010. Retrieved 11 December 2013.

- ↑ "What Is a Nuke? | Radware — DDoSPedia". security.radware.com. Archived from the original on 4 December 2020. Retrieved 16 September 2019.

- 1 2 Paul Sop (May 2007). "Prolexic Distributed Denial of Service Attack Alert". Prolexic Technologies Inc. Archived from the original on 3 August 2007. Retrieved 22 August 2007.

- ↑ Robert Lemos (May 2007). "Peer-to-peer networks co-opted for DOS attacks". SecurityFocus. Archived from the original on 24 September 2015. Retrieved 22 August 2007.

- ↑ Fredrik Ullner (May 2007). "Denying distributed attacks". DC++: Just These Guys, Ya Know?. Archived from the original on 15 March 2016. Retrieved 22 August 2007.

- ↑ Leyden, John (21 May 2008). "Phlashing attack thrashes embedded systems". The Register. Archived from the original on 27 December 2019. Retrieved 7 March 2009.

- ↑ Jackson Higgins, Kelly (19 May 2008). "Permanent Denial-of-Service Attack Sabotages Hardware". Dark Reading. Archived from the original on 8 December 2008.

- ↑ ""BrickerBot" Results In PDoS Attack". Radware. 4 May 2017. Archived from the original on 7 February 2024. Retrieved 22 January 2019.

- ↑ "EUSecWest Applied Security Conference: London, U.K." EUSecWest. 2008. Archived from the original on 1 February 2009.

- ↑ Rossow, Christian (February 2014). "Amplification Hell: Revisiting Network Protocols for DDoS Abuse" (PDF). Internet Society. Archived from the original (PDF) on 4 March 2016. Retrieved 4 February 2016.

- ↑ Paxson, Vern (2001). "An Analysis of Using Reflectors for Distributed Denial-of-Service Attacks". ICIR.org. Archived from the original on 24 September 2015. Retrieved 13 April 2006.

- ↑ "Alert (TA14-017A) UDP-based Amplification Attacks". US-CERT. 8 July 2014. Archived from the original on 26 April 2017. Retrieved 8 July 2014.

- ↑ "CVE-2022-26143: A Zero-Day vulnerability for launching UDP amplification DDoS attacks". Cloudflare Blog. 8 March 2022. Archived from the original on 16 March 2022. Retrieved 16 March 2022.

- ↑ "Memcached 1.5.6 Release Notes". GitHub. 27 February 2018. Archived from the original on 3 March 2018. Retrieved 3 March 2018.

- ↑ "DRDoS / Amplification Attack using ntpdc monlist command". support.ntp.org. 24 April 2010. Archived from the original on 19 February 2014. Retrieved 13 April 2014.

- ↑ van Rijswijk-Deij, Roland (2014). "DNSSEC and its potential for DDoS attacks: A comprehensive measurement study". Proceedings of the 2014 Conference on Internet Measurement Conference. ACM Press. pp. 449–460. doi:10.1145/2663716.2663731. ISBN 978-1-4503-3213-2. S2CID 2094604.

- ↑ Adamsky, Florian (2015). "P2P File-Sharing in Hell: Exploiting BitTorrent Vulnerabilities to Launch Distributed Reflective DoS Attacks". Archived from the original on 1 October 2015. Retrieved 21 August 2015.

- ↑ Vaughn, Randal; Evron, Gadi (2006). "DNS Amplification Attacks" (PDF). ISOTF. Archived from the original (PDF) on 14 December 2010.

- ↑ "Alert (TA13-088A) DNS Amplification Attacks". US-CERT. 8 July 2013. Archived from the original on 27 April 2017. Retrieved 17 July 2013.

- ↑ Gondim, João J.C.; de Oliveira Albuquerque, Robson; Sandoval Orozco, Ana Lucila (July 2020). "Mirror saturation in amplified reflection Distributed Denial of Service: A case of study using SNMP, SSDP, NTP and DNS protocols". Future Generation Computer Systems. 108: 68–81. doi:10.1016/j.future.2020.01.024.

- 1 2 Kolias, Constantinos; Kambourakis, Georgios; Stavrou, Angelos; Voas, Jeffrey (2017). "DDoS in the IoT: Mirai and Other Botnets". Computer. 50 (7): 80–84. Bibcode:2017Compr..50g..80K. doi:10.1109/MC.2017.201. S2CID 35958086.

- ↑ Kuzmanovic, Aleksandar; Knightly, Edward W. (25 August 2003). "Low-rate TCP-targeted denial of service attacks: The shrew vs. The mice and elephants". Proceedings of the 2003 conference on Applications, technologies, architectures, and protocols for computer communications. ACM. pp. 75–86. doi:10.1145/863955.863966. ISBN 978-1-58113-735-4. S2CID 173992197.

- ↑ "R-u-dead-yet". 8 September 2016. Archived from the original on 16 December 2018. Retrieved 12 March 2016.[non-primary source needed]

- ↑ "SACK Panic and Other TCP Denial of Service Issues". Ubuntu Wiki. 17 June 2019. Archived from the original on 19 June 2019. Retrieved 21 June 2019.

- ↑ "CVE-2019-11479". CVE. Archived from the original on 21 June 2019. Retrieved 21 June 2019.

- ↑ Yu Chen; Kai Hwang; Yu-Kwong Kwok (2005). "Filtering of shrew DDoS attacks in frequency domain". The IEEE Conference on Local Computer Networks 30th Anniversary (LCN'05)l. pp. 8 pp. doi:10.1109/LCN.2005.70. hdl:10722/45910. ISBN 978-0-7695-2421-4. S2CID 406686.

- ↑ "What is a Slow Read DDoS Attack?". NetScout Systems.

- 1 2 Ben-Porat, U.; Bremler-Barr, A.; Levy, H. (1 May 2013). "Vulnerability of Network Mechanisms to Sophisticated DDoS Attacks". IEEE Transactions on Computers. 62 (5): 1031–1043. Bibcode:2013ITCmp..62.1031B. doi:10.1109/TC.2012.49. ISSN 0018-9340. S2CID 26395831.

- ↑ orbitalsatelite (8 September 2016). "Slow HTTP Test". SourceForge. Archived from the original on 12 September 2016. Retrieved 5 April 2016.

- ↑ W. Eddy (August 2007). TCP SYN Flooding Attacks and Common Mitigations. Network Working Group. doi:10.17487/RFC4987. RFC 4987. Informational.

- ↑ "CERT Advisory CA-1997-28 IP Denial-of-Service Attacks". CERT. 1998. Archived from the original on 21 May 2023. Retrieved 18 July 2014.

- ↑ "Windows 7, Vista exposed to 'teardrop attack'". ZDNet. 8 September 2009. Archived from the original on 6 November 2010. Retrieved 11 December 2013.

- ↑ "Microsoft Security Advisory (975497): Vulnerabilities in SMB Could Allow Remote Code Execution". Microsoft.com. 8 September 2009. Archived from the original on 3 September 2011. Retrieved 2 December 2011.

- ↑ Bhardwaj, Akashdeep (12 June 2023). "Solutions for DDoS Attacks on Cloud Environment". New Age Cyber Threat Mitigation for Cloud Computing Networks. BENTHAM SCIENCE PUBLISHERS. pp. 42–55. doi:10.2174/9789815136111123010006. ISBN 978-981-5136-11-1.

- ↑ "FBI — Phony Phone Calls Distract Consumers from Genuine Theft". FBI.gov. 11 May 2010. Archived from the original on 29 May 2016. Retrieved 10 September 2013.

- ↑ "Internet Crime Complaint Center's (IC3) Scam Alerts January 7, 2013". IC3.gov. 7 January 2013. Archived from the original on 10 January 2013. Retrieved 10 September 2013.

- ↑ "TTL Expiry Attack Identification and Mitigation". Cisco Systems. Archived from the original on 1 August 2019. Retrieved 24 May 2019.

- ↑ "New DDoS Attack Method Leverages UPnP". Dark Reading. Archived from the original on 30 May 2018. Retrieved 29 May 2018.

- ↑ "New DDoS Attack Method Demands a Fresh Approach to Amplification Assault Mitigation – Blog | Imperva". Blog | Imperva. 14 May 2018. Retrieved 29 May 2018.

- ↑ "Multi-State Information Sharing and Analysis Center". CIS. Archived from the original on 4 January 2017. Retrieved 22 February 2023.

- ↑ "UDP-Based Amplification Attacks". 18 December 2019. Archived from the original on 13 August 2018. Retrieved 23 December 2020.

- 1 2 Majkowski, Marek (28 June 2017). "Stupidly Simple DDoS Protocol (SSDP) generates 100 Gbps DDoS". The Cloudflare Blog. Archived from the original on 13 August 2018. Retrieved 20 November 2024.

- ↑ Loukas, G.; Oke, G. (September 2010). "Protection Against Denial of Service Attacks: A Survey" (PDF). Comput. J. 53 (7): 1020–1037. doi:10.1093/comjnl/bxp078. Archived from the original (PDF) on 24 March 2012. Retrieved 2 December 2015.

- ↑ "MPLS-Based Synchronous Traffic Shunt (NANOG28)". Riverhead Networks, Cisco, Colt Telecom. NANOG28. 3 January 2003. Archived from the original on 15 May 2021. Retrieved 10 January 2003.

- ↑ "Diversion and Sieving Techniques to Defeat DDoS attacks". Cisco, Riverhead Networks. NANOG23. 23 October 2001. Archived from the original on 15 May 2021. Retrieved 30 October 2001.

- ↑ "DDoS Mitigation via Regional Cleaning Centers (Jan 2004)" (PDF). SprintLabs.com. Sprint ATL Research. Archived from the original (PDF) on 21 September 2008. Retrieved 2 December 2011.

- ↑ Alqahtani, S.; Gamble, R. F. (1 January 2015). "DDoS Attacks in Service Clouds". 2015 48th Hawaii International Conference on System Sciences. pp. 5331–5340. doi:10.1109/HICSS.2015.627. ISBN 978-1-4799-7367-5. S2CID 32238160.

- ↑ Kousiouris, George (2014). "KEY COMPLETION INDICATORS:minimizing the effect of DoS attacks on elastic Cloud-based applications based on application-level markov chain checkpoints". CLOSER Conference. pp. 622–628. doi:10.5220/0004963006220628. ISBN 978-989-758-019-2.{{cite news}}: CS1 maint: periodical has ISBN (link)

- ↑ Patrikakis, C.; Masikos, M.; Zouraraki, O. (December 2004). "Distributed Denial of Service Attacks". The Internet Protocol Journal. 7 (4): 13–35. Archived from the original on 27 December 2015. Retrieved 13 January 2010.

- ↑ Popeskic, Valter (16 October 2012). "How to prevent or stop DoS attacks?". How Does Internet Work. Archived from the original on 5 April 2023. Retrieved 11 October 2020.

- ↑ Froutan, Paul (24 June 2004). "How to defend against DDoS attacks". Computerworld. Archived from the original on 2 July 2014. Retrieved 15 May 2010.

- ↑ "Cyber security vulnerability concerns skyrocket". ComputerWeekly.com. Archived from the original on 9 July 2023. Retrieved 13 August 2018.

- ↑ "FP Network Processor Technology". Archived from the original on 15 June 2024. Retrieved 15 June 2024.

- ↑ "Nokia Deepfield Defender". Archived from the original on 20 May 2022. Retrieved 20 May 2022.

- ↑ Suzen, Mehmet. "Some IoS tips for Internet Service (Providers)" (PDF). Archived from the original (PDF) on 10 September 2008.

- ↑ "SSDP DDoS attack | Cloudflare". Archived from the original on 4 April 2023. Retrieved 23 December 2020.

- ↑ Behte, Stefan (2025). DDoS: Understanding Real-Life Attacks and Mitigation Strategies. pp. 175–178. ISBN 978-3-8192-2621-2.

- ↑ Shiels, Maggie (26 June 2009). "Web slows after Jackson's death". BBC News. Archived from the original on 22 August 2025. Retrieved 15 September 2025.

- ↑ "Unexpected Search Results". Google Product Forums › Google Search Forum. 20 October 2009. Archived from the original on 13 January 2021. Retrieved 11 February 2012.

- ↑ Jobert, Thibaud (16 November 2017). "Story of a Reddit Hug of Death and Lessons Learned". Medium. Archived from the original on 24 September 2024. Retrieved 24 September 2024.

- ↑ Plocek, Keith. "The Digg Effect v4". Social Keith. Archived from the original on 22 October 2010. Retrieved 20 October 2010.

- ↑ Bill Chappell (12 March 2014). "People Overload Website, Hoping To Help Search For Missing Jet". NPR. Archived from the original on 4 March 2016. Retrieved 4 February 2016.

- ↑ Palmer, Daniel (19 August 2016). "Experts cast doubt on Census DDoS claims". Delimiter. Retrieved 31 January 2018.

- ↑ "YouTube sued by sound-alike site". BBC News. 2 November 2006. Archived from the original on 21 August 2025. Retrieved 15 September 2025.

- ↑ "Flawed Routers Flood University of Wisconsin Internet Time Server". pages.cs.wisc.edu. Archived from the original on 2 May 2026. Retrieved 10 May 2026.

- ↑ "Backscatter Analysis (2001)". Animations (video). Cooperative Association for Internet Data Analysis. Archived from the original on 1 November 2016. Retrieved 11 December 2013.

- ↑ "FBI Seizes 15 DDoS-For-Hire Websites". Kotaku. 6 January 2019. Archived from the original on 4 May 2023. Retrieved 5 January 2019.

- ↑ "Cybercrime Legislation Worldwide | UNCTAD". unctad.org. Archived from the original on 8 April 2024. Retrieved 8 April 2024.

- ↑ "United States Code: Title 18,1030. Fraud and related activity in connection with computers | Government Printing Office". gpo.gov. 25 October 2002. Archived from the original on 13 August 2015. Retrieved 15 January 2014.

- ↑ "Utah Man Sentenced for Computer Hacking Crime". 2 July 2019. Archived from the original on 10 July 2019.

- ↑ Smolaks, Max (4 July 2019). "Get rekt: Two years in clink for game-busting DDoS brat DerpTrolling". The Register. Archived from the original on 24 December 2019. Retrieved 27 September 2019. Austin Thompson, aka DerpTrolling, who came to prominence in 2013 by launching Distributed Denial of Service (DDoS) attacks against major video game companies, has been sentenced to 27 months in prison by a federal court. Thompson, a resident of Utah, will also have to pay $95,000 to Daybreak Games, which was owned by Sony when it suffered at the hands of DerpTrolling. Between December 2013 and January 2014, Thompson also brought down Valve's Steam – the largest digital distribution platform for PC gaming – as well as Electronic Arts' Origin service and Blizzard's BattleNet. The disruption lasted anywhere from hours to days.

- ↑ Greig, Jonathan (14 June 2022). "Illinois man behind DDoS attack service given 2-year prison sentence". The Record. Retrieved 9 November 2026.

- ↑ "International Action Against DD4BC Cybercriminal Group". EUROPOL. 12 January 2016. Archived from the original on 9 September 2016. Retrieved 12 January 2016.

- ↑ "Computer Misuse Act 1990". legislation.gov.uk — The National Archives, of UK. 10 January 2008. Archived from the original on 26 September 2010. Retrieved 19 November 2015.

- ↑ "Newsroom". Europol. Archived from the original on 25 April 2018. Retrieved 29 January 2019.

- ↑ "Authorities across the world going after users of biggest DDoS-for-hire website". Europol. Archived from the original on 19 November 2021. Retrieved 29 January 2019.

- ↑ Toulas, Bill (11 December 2024). "Operation PowerOFF shuts down 27 DDoS-for-hire platforms". BleepingComputer. Retrieved 7 November 2026.

- ↑ "Anonymous DDoS Petition: Group Calls On White House To Recognize Distributed Denial Of Service As Protest". HuffingtonPost.com. 12 January 2013. Archived from the original on 19 October 2017. Retrieved 12 December 2019.

## Further reading

[edit]

- Ethan Zuckerman; Hal Roberts; Ryan McGrady; Jillian York; John Palfrey (December 2011). "Distributed Denial of Service Attacks Against Independent Media and Human Rights Sites" (PDF). The Berkman Center for Internet & Society at Harvard University. Archived from the original (PDF) on 26 February 2011. Retrieved 2 March 2011.

- PC World - Application Layer DDoS Attacks are Becoming Increasingly Sophisticated

## External links

[edit]

- RFC 4732 Internet Denial-of-Service Considerations

- W3C The World Wide Web Security FAQ - Securing against Denial of Service attacks

- CERT's Guide to DoS attacks at the Wayback Machine (archived 2008-11-09) (historic document)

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

Authority control databases

National

- United States

- France

- BnF data

- Israel

Other

- Yale LUX

Retrieved from "https://en.wikipedia.org/w/index.php?title=Denial-of-service_attack&oldid=1388593487"

Categories:

- Denial-of-service attacks

- Cyberwarfare

- Types of cyberattacks

- Internet outages

Hidden categories:

- Articles with short description

- Short description is different from Wikidata

- Use dmy dates from May 2024

- CS1 Thai-language sources (th)

- Articles needing additional references from February 2024

- All articles needing additional references

- CS1 Simplified Chinese-language sources (zh-hans)

- CS1: long volume value

- All articles with unsourced statements

- Articles with unsourced statements from May 2022

- All pages needing factual verification

- Wikipedia articles needing factual verification from March 2023

- CS1 maint: periodical has ISBN

- Pages displaying short descriptions of redirect targets via Module:Annotated link

- Webarchive template wayback links

Denial-of-service attack

Add topic
