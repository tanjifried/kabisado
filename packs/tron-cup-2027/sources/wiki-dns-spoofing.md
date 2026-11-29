# Wikipedia: DNS spoofing

- Source: https://en.wikipedia.org/wiki/DNS_spoofing
- Accessed: 2026-11-30
- Licence or terms: CC BY-SA 4.0


## Overview

DNS spoofing - Wikipedia

Jump to content

From Wikipedia, the free encyclopedia

Cyberattack using corrupt DNS data

This article needs more citations. Please help improve this article by adding citations to reliable sources. Unsourced material may be challenged and removed.

Find sources: "DNS spoofing" – news · newspapers · books · scholar · JSTOR (January 2012) (Learn how and when to remove this message)

DNS spoofing, also referred to as DNS cache poisoning, is a form of computer security hacking in which corrupt Domain Name System data is introduced into the DNS resolver's cache, causing the name server to return an incorrect result record, e.g. an IP address. This results in traffic being diverted to any computer that the attacker chooses. Put simply, a hacker makes the device think it is connecting to the chosen website, when in reality, it is redirected to a different website by altering the IP address associated with the domain name in the DNS server.[1]

## Overview of the Domain Name System

[edit]

Main article: Domain Name System

A Domain Name System server translates a human-readable domain name (such as example.com) into a numerical IP address that is used to route communications between nodes.[2] Normally if the server does not know a requested translation it will ask another server, and the process continues recursively. To increase performance, a server will typically remember (cache) these translations for a certain amount of time. This means if it receives another request for the same translation, it can reply without needing to ask any other servers, until that cache expires.

When a DNS server has received a false translation and caches it for performance optimization, it is considered poisoned, and it supplies the false data to clients. If a DNS server is poisoned, it may return an incorrect IP address, diverting traffic to another computer (often an attacker's).[3]

## Cache poisoning attacks

[edit]

Normally, a networked computer uses a DNS server provided by an Internet service provider (ISP) or the computer user's organization. DNS servers are used in an organization's network to improve resolution response performance by caching previously obtained query results. Poisoning attacks on a single DNS server can affect the users serviced directly by the compromised server or those serviced indirectly by its downstream server(s) if applicable.[4]

To perform a cache poisoning attack, the attacker exploits flaws in the DNS software. A server should correctly validate DNS responses to ensure that they are from an authoritative source (for example by using DNSSEC); otherwise the server might end up caching the incorrect entries locally and serve them to other users that make the same request. In July 2008 the CERT Coordination Center published vulnerability note VU#800113 (CVE-2008-1447), which credited Dan Kaminsky with identifying how effective and practical DNS cache poisoning attacks could be. The note reported that a number of vendors had released patches adding source port randomization to their name servers.[5]

This attack can be used to redirect users from a website to another site of the attacker's choosing. For example, an attacker spoofs the IP address DNS entries for a target website on a given DNS server and replaces them with the IP address of a server under their control. The attacker then creates files on the server under their control with names matching those on the target server. These files usually contain malicious content, such as computer worms or viruses. A user whose computer has referenced the poisoned DNS server gets tricked into accepting content coming from a non-authentic server and unknowingly downloads the malicious content. This technique can also be used for phishing attacks, where a fake version of a genuine website is created to gather personal details such as bank and credit/debit card details.

The vulnerability of systems to DNS cache poisoning goes beyond its immediate effects as it can open users up to further risks such as phishing, malware injections, denial of service, and website hijacking due to system vulnerabilities. Various methods, ranging from the use of social engineering tactics to the exploitation of weaknesses present in the DNS server software, can lead to these attacks.[6]

## Variants

[edit]

In the following variants, the entries for the server ns.target.example would be poisoned and redirected to the attacker's name server at IP address w.x.y.z. These attacks assume that the name server for target.example is ns.target.example.

To accomplish the attacks, the attacker must force the target DNS server to make a request for a domain controlled by one of the attacker's nameservers.[citation needed ]

## Redirect the target domain's name server

[edit]

The first variant of DNS cache poisoning involves redirecting the name server of the attacker's domain to the name server of the target domain, then assigning that name server an IP address specified by the attacker.

DNS server's request: what are the address records for subdomain.attacker.example?

subdomain.attacker.example. IN A

Attacker's response:

- Answer:

(no response)

- Authority section:

attacker.example. 3600 IN NS ns.target.example.

- Additional section:

ns.target.example. IN A w.x.y.z

A vulnerable server would cache the additional A-record (IP address) for ns.target.example, allowing the attacker to resolve queries to the entire target.example domain.

## Redirect the NS record to another target domain

[edit]

The second variant of DNS cache poisoning involves redirecting the nameserver of another domain unrelated to the original request to an IP address specified by the attacker.[citation needed ]

DNS server's request: what are the address records for subdomain.attacker.example?

subdomain.attacker.example. IN A

Attacker's response:

- Answer:

(no response)

- Authority section:

target.example. 3600 IN NS ns.attacker.example.

- Additional section:

ns.attacker.example. IN A w.x.y.z

A vulnerable server would cache the unrelated authority information for target.example's NS-record (nameserver entry), allowing the attacker to resolve queries to the entire target.example domain.

## Prevention and mitigation

[edit]

Many cache poisoning attacks against DNS servers can be prevented by being less trusting of the information passed to them by other DNS servers, and ignoring any DNS records passed back that are not directly relevant to the query. For example, versions of BIND 9.5.0-P1[7] and above perform these checks.[8] Source port randomization for DNS requests, combined with the use of cryptographically secure random numbers for selecting both the source port and the 16-bit cryptographic nonce, can greatly reduce the probability of successful DNS race attacks.[5]

However, when routers, firewalls, proxies, and other gateway devices perform network address translation (NAT), or more specifically, port address translation (PAT), they may rewrite source ports in order to track connection state. When modifying source ports, PAT devices may remove source port randomness implemented by nameservers and stub resolvers.[citation needed ][9]

Secure DNS (DNSSEC) uses cryptographic digital signatures signed with a trusted public key certificate to determine the authenticity of data. DNSSEC can counter cache poisoning attacks. In 2010 DNSSEC was implemented in the Internet root zone servers,[10] but needs to be deployed on all top level domain servers as well. The DNSSEC readiness of these is shown in the list of Internet top-level domains. As of 2020, all of the original TLDs support DNSSEC, as do country code TLDs of most large countries, but many country-code TLDs still do not.[11] Many second-level domains also do not support DNSSEC.[12]

This kind of attack can be mitigated at the transport layer or application layer by performing end-to-end validation once a connection is established. A common example of this is the use of Transport Layer Security and digital signatures. For example, by using HTTPS (the secure version of HTTP), users may check whether the server's digital certificate is valid and belongs to a website's expected owner.[13] Similarly, the secure shell remote login program checks digital certificates at endpoints (if known) before proceeding with the session. For applications that download updates automatically, the application can embed a copy of the signing certificate locally and validate the signature stored in the software update against the embedded certificate.[14]

## See also

[edit]

- DNS hijacking

- DNS rebinding

- Mausezahn

- Pharming

- Root name server

- Dan Kaminsky

## References

[edit]

- ↑ Hanley, Sinéad (2000-11-06). "DNS Overview with a discussion of DNS Spoofing" (PDF).

- ↑ Wu, Hao; Dang, Xianglei; Wang, Lidong; He, Longtao (2016). "Information fusion-based method for distributed domain name system cache poisoning attack detection and identification". IET Information Security. 10 (1): 37–44. doi:10.1049/iet-ifs.2014.0386. ISSN 1751-8717. S2CID 45091791.

- ↑ Son, Sooel; Shmatikov, Vitaly. "The Hitchhiker's Guide to DNS Cache Poisoning" (PDF). Cornell University. Archived (PDF) from the original on 14 August 2017. Retrieved 3 April 2017.

- ↑ Storms, Andrew (2006). "Don't Trust Your Vendor's Software Distribution Methodology". Information Systems Security. 14 (6): 38–43. doi:10.1201/1086.1065898X/45782.14.6.20060101/91858.8. S2CID 15167573.

- 1 2 "Multiple DNS implementations vulnerable to cache poisoning (VU#800113)". CERT Coordination Center, Carnegie Mellon University. 8 July 2008. Retrieved 6 November 2026.

- ↑ m. Dissanayake, I. M. (2018). "DNS Cache Poisoning: A Review on its Technique and Countermeasures". 2018 National Information Technology Conference (NITC). pp. 1–6. doi:10.1109/NITC.2018.8550085. ISBN 978-1-5386-9136-6.

- ↑ "BIND Security Matrix". ISC Bind. Archived from the original on 11 November 2011. Retrieved 11 May 2011.

- ↑ "ISC Bind Security". ISC Bind. Archived from the original on 11 November 2011. Retrieved 11 May 2011.

- ↑ Dearing, Christopher (2019). "Personal Information as an Attack Vector: Why Privacy Should Be an Operational Dimension of U.S. National Security †". Journal of National Security Law & Policy. 10: 351–403. ProQuest 2395864954.

- ↑ "Root DNSSEC". ICANN/Verisign. p. 1. Archived from the original on 10 September 2017. Retrieved 5 January 2012.

- ↑ Wei, Lan; Heidemann, John (2020). "Whac-A-Mole: Six Years of DNS Spoofing". arXiv:2011.12978 [cs.CR].

- ↑ "DNSSEC Scoreboard". Verisign. Retrieved 25 September 2025.

- ↑ Maksutov, Artem A.; Cherepanov, Ilya A.; Alekseev, Maksim S. (12 April 2017). "Detection and prevention of DNS spoofing attacks". 2017 Siberian Symposium on Data Science and Engineering (SSDSE). pp. 84–87. doi:10.1109/SSDSE.2017.8071970. ISBN 978-1-5386-1593-5.

- ↑ "The right configuration to secure your server". IONOS Digitalguide. Retrieved 29 April 2022.

Retrieved from "https://en.wikipedia.org/w/index.php?title=DNS_spoofing&oldid=1384214449"

Categories:

- Computer security exploits

- Domain Name System

- Hacking (computer security)

- Internet security

- Internet ethics

- Internet service providers

- Types of cyberattacks

Hidden categories:

- Articles with short description

- Short description is different from Wikidata

- Articles needing additional references from January 2012

- All articles needing additional references

- Use dmy dates from February 2024

- All articles with unsourced statements

- Articles with unsourced statements from January 2012

DNS spoofing

Add topic
