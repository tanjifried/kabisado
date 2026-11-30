---
title: Network Attacks and Defense
summary: "Level: Intermediate. Denial of service (DoS) and distributed DoS, reflected attacks and DoS defences; TCP SYN flooding and its mitigations; ARP spoofing; DNS spoofing (cache poisoning); man-in-the-middle (MITM) attacks; the signs of each attack and the defences the sources name; investigation practice: reading ARP caches, socket lists, flow logs, firewall logs, DNS replies and certificates to tell similar attacks apart and choose the defence."
---

## Denial of service (DoS)

A **denial-of-service attack** is a cyberattack in which the perpetrator seeks to make a machine or network resource unavailable to its intended users by temporarily or indefinitely disrupting services of a host connected to a network. It is typically accomplished by flooding the target with superfluous requests so that some or all legitimate requests cannot be fulfilled. [[src:wiki-dos#Overview]]

There are two general forms of DoS attack: those that **crash** services and those that **flood** services. The most serious attacks are distributed. [[src:wiki-dos#Types]]

### Signs of a DoS attack

US-CERT lists these symptoms: [[src:wiki-dos#Symptoms]]

- unusually slow network performance (opening files or accessing websites),
- unavailability of a particular website, or
- inability to access any website.

## Distributed DoS (DDoS)

In a **distributed denial-of-service attack** the incoming traffic flooding the victim originates from many different sources. Blocking a single source is insufficient, so more sophisticated strategies are needed to mitigate it. [[src:wiki-dos#Overview]]

A DDoS attack occurs when multiple systems flood the bandwidth or resources of a targeted system, usually one or more web servers. It uses more than one unique IP address or machine, often thousands of hosts infected with malware. [[src:wiki-dos#Distributed DoS]]

The dividing line: an attack mounted from a single host is classified as a DoS attack; an attacker who uses many systems to simultaneously attack a remote host is launching a DDoS attack. [[src:wiki-dos#Distributed DoS attack]]

In the Stacheldraht tool the structure is layered: the attacker uses a client program to connect to **handlers** (compromised systems), which issue commands to the **zombie agents**, which in turn carry out the attack. Collections of compromised systems are known as **botnets**. [[src:wiki-dos#Distributed DoS attack]]

## Reflected attacks (DRDoS)

A **reflected attack** (a distributed reflective denial-of-service, DRDoS, attack) sends forged requests to a very large number of computers that will reply. With IP address spoofing, the source address is set to that of the victim, so all the replies go to, and flood, the target. [[src:wiki-dos#Reflected attack]]

## DoS defences

Defensive responses typically combine attack detection, traffic classification and response tools, aiming to block traffic identified as illegitimate and allow traffic identified as legitimate. [[src:wiki-dos#Defense techniques]]

- **Upstream filtering**: all traffic destined to the victim is diverted through a cleaning (scrubbing) center, which separates bad traffic and passes only legitimate traffic to the victim server. [[src:wiki-dos#Upstream filtering]]
- **Blackhole routing**: all traffic to the attacked DNS or IP address is sent to a black hole (null interface or a non-existent server). A **DNS sinkhole** instead routes traffic to a valid IP address which analyzes traffic and rejects bad packets. Sinkholing may not be efficient for severe attacks. [[src:wiki-dos#Blackholing and sinkholing]]
- **Firewalls**: in a simple attack a firewall can deny all incoming traffic from the attackers, based on protocols, ports or originating IP addresses. More complex attacks are hard to block with simple rules: during an attack on port 80 you cannot drop all traffic on that port, because that blocks legitimate traffic too. [[src:wiki-dos#Firewalls]]
- **Blocking vulnerable ports**: threats may be tied to specific TCP or UDP ports; for an SSDP reflection attack the key mitigation is to block incoming UDP traffic on port 1900. [[src:wiki-dos#Blocking vulnerable ports]]
- **Switches**: some can rate-limit and use delayed binding (TCP splicing), deep packet inspection and bogon filtering; for example a SYN flood can be prevented using delayed binding or TCP splicing. [[src:wiki-dos#Switches]]
- NIST adds that traffic with an invalid source address for incoming traffic should be blocked at the network perimeter; such traffic is often caused by malware, spoofing, denial of service attacks or misconfigured equipment. [[src:nist-sp800-41r1#Page 29]]

## TCP SYN flooding

The **SYN flooding attack** is a denial-of-service method affecting hosts that run TCP server processes. It takes advantage of the state TCP retains after receiving a SYN segment to a port in the LISTEN state: the host is made to retain enough state for bogus half-connections that no resources are left to establish new legitimate connections. [[src:rfc4987#1 Introduction]]

The attack does not try to overload the network or the host's memory; it exhausts the **backlog** of half-open connections associated with a port number. The attacker sends a quick barrage of SYN segments from IP addresses (often spoofed) that will not reply to the SYN-ACKs, keeping the backlog full of bogus half-open connections so that legitimate requests are rejected. [[src:rfc4987#2.2 Theory of Operation]]

How it proceeds, in the wording of the Wikipedia article: [[src:wiki-dos#SYN flood]]

1. A host sends a flood of TCP/SYN packets, often with a forged sender address.
2. Each packet is handled like a connection request, so the server spawns a half-open connection.
3. The server sends back a TCP/SYN-ACK packet and waits for a response from the sender address.
4. Because the sender's address is forged, the response never comes.
5. The half-open connections exhaust the connections the server can make, so it cannot answer legitimate requests until the attack ends.

Note: Wikipedia says such floods may also attempt to exhaust server bandwidth, while RFC 4987 deliberately covers only attacks on the TCP implementation and treats high packet-rate attacks on the network as out of scope. [[src:wiki-dos#Distributed DoS attack]] [[src:rfc4987#1 Introduction]]

### Signs of a SYN flood

- Many bogus half-open connections fill the backlog, and legitimate requests are rejected. [[src:rfc4987#2.2 Theory of Operation]]
- The attack is aimed at a particular listening application, not the host or network. It prevents only the establishment of **new incoming** connections to the victim port; it does not affect outgoing connection requests or previously established connections to that port. [[src:rfc4987#2.2 Theory of Operation]]
- If an attacker uses a single source address for all spoofed SYN segments, the segments are somewhat easier to identify and filter; a strong attacker chooses from a list of unresponsive, unrelated addresses. Attacks may also use a multitude of hosts (a botnet) instead of spoofing. [[src:rfc4987#2.2 Theory of Operation]]
- SYN floods may appear with a wide range of source IP addresses, giving the appearance of a distributed DoS, but because source addresses can be trivially spoofed, an attack may come from a limited set of sources or even a single host. [[src:wiki-dos#Distributed DoS attack]]

### SYN flood defences

- **Filtering**: since the attack needs the ability to send packets with spoofed source IP addresses, removing that ability is an effective solution requiring no TCP changes. RFCs 2827, 3013 and 3704 give best current practice. It is perfectly effective where applied, but hosts should not rely on it, as global deployment is neither guaranteed nor likely, and compromised hosts or rapid changes of provider defeat it. [[src:rfc4987#3.1 Filtering]]
- **Ingress and egress filtering**: filtering inbound traffic is known as ingress filtering; filtering outgoing traffic is egress filtering. Organizations should only permit outbound traffic that uses source IP addresses in use by the organization, which helps block spoofed traffic from leaking onto other networks. [[src:nist-sp800-41r1#Page 13]]
- **Increasing backlog**: has serious negative aspects as the backlog grows; the studied implementation did not scale past backlogs of a few hundred. [[src:rfc4987#3.2 Increasing Backlog]]
- **Reducing the SYN-RECEIVED timer**: frees space sooner but can prevent some legitimate connections from becoming fully established, and is ineffective because the attacker only needs to raise the barrage frequency proportionally. [[src:rfc4987#3.3 Reducing SYN-RECEIVED Timer]]
- **Recycling the oldest half-open TCB**: lets incoming SYNs overwrite the oldest half-open entry once the backlog is exhausted. It can fail when the attacking packet rate is high or the backlog small, so it is not a robust defence. [[src:rfc4987#3.4 Recycling the Oldest Half-Open TCB]]
- **SYN cache**: minimizes the state a SYN allocates by not immediately allocating a full TCB; full state allocation is delayed until the connection is fully established. Secret bits are hashed with the IP addresses and TCP ports to pick a location in a global hash table; each hash value has a bucket limit, and when it is reached the oldest entry is dropped. The secret bits prevent an attacker from targeting specific hash values, and it bounds CPU time and memory. Data accompanying the SYN is not acknowledged or stored. [[src:rfc4987#3.5 SYN Cache]]
- **SYN cookies**: go a step further and allocate **no state at all** for connections in SYN-RECEIVED. They encode the required state into the sequence number sent on the SYN-ACK; if the SYN was not spoofed, the acknowledgement number in the handshake-completing ACK is used to reconstruct the state. Drawbacks: commonly implemented schemes are incompatible with some TCP options, and application data piggybacked on the SYN is not handled. SYN cookies are typically not on by default, and are enabled under high-stress conditions or by administrative action. [[src:rfc4987#3.6 SYN Cookies]]
- **Hybrid approaches**: the SYN cache and SYN cookies can be combined, for example sending SYN cookies when the cache is full instead of purging entries. [[src:rfc4987#3.7 Hybrid Approaches]]
- **Firewalls and proxies**: offload connection establishment onto a firewall that screens connection attempts until they are completed and then proxies them back to the protected end hosts. This may alter TCP's expected end-to-end semantics. [[src:rfc4987#3.8 Firewalls and Proxies]]

## ARP spoofing

**ARP spoofing** (also ARP cache poisoning or ARP poison routing) is a technique by which an attacker sends spoofed Address Resolution Protocol (ARP) messages onto a local area network. Generally the aim is to associate the attacker's MAC address with the IP address of another host, such as the default gateway, so that any traffic meant for that IP address is sent to the attacker. It may allow the attacker to intercept data frames, modify the traffic, or stop all traffic, and is often an opening for other attacks such as denial of service, man in the middle or session hijacking. It requires ARP and direct access to the local network segment. [[src:wiki-arp-spoofing#Overview]]

### Why it works

ARP resolves internet layer addresses into link layer addresses: a host broadcasts an ARP request, and the host with that IP answers with an ARP reply holding its MAC address. ARP is **stateless**: hosts automatically cache any ARP replies they receive, regardless of whether they requested them, and even unexpired entries are overwritten by a new reply. The protocol has no method for a host to authenticate the peer from which a packet originated, and this is the vulnerability that allows ARP spoofing. [[src:wiki-arp-spoofing#ARP vulnerabilities]]

The attacker may inspect packets (spying) while forwarding traffic to the real destination to avoid discovery, modify data before forwarding it (man-in-the-middle), or cause some or all packets to be dropped (denial of service). [[src:wiki-arp-spoofing#Attack anatomy]]

### Signs of ARP spoofing

- Several IP addresses associated with a single MAC address may indicate an ARP spoof, although there are legitimate uses of such a configuration. [[src:wiki-arp-spoofing#Detection and prevention software]]
- A passive approach is a device that listens for ARP replies and sends an email notification when an ARP entry changes. [[src:wiki-arp-spoofing#Detection and prevention software]]

### ARP spoofing defences

- **Static ARP entries**: the simplest form of certification is static, read-only entries for critical services in a host's ARP cache; hosts need not send ARP requests where such entries exist. This adds maintenance effort and does not scale: with n machines, n^2 - n entries must be configured (n - 1 on each of n machines). [[src:wiki-arp-spoofing#Static ARP entries]]
- **Detection and prevention software**: generally relies on certification or cross-checking of ARP responses, and uncertified responses are blocked. It may be integrated with the DHCP server and implemented in hosts or in Ethernet switches or other network equipment. [[src:wiki-arp-spoofing#Detection and prevention software]]
- **OS behaviour differs**: Linux ignores unsolicited replies but uses responses to requests from other machines to update its cache; Solaris accepts updates only after a timeout; on Windows the ARP cache behaviour is configurable through registry entries. [[src:wiki-arp-spoofing#OS security]]

## DNS spoofing

**DNS spoofing**, also called **DNS cache poisoning**, is a form of computer security hacking in which corrupt Domain Name System data is introduced into the DNS resolver's cache, causing the name server to return an incorrect result record, such as an IP address. Traffic is diverted to any computer the attacker chooses. [[src:wiki-dns-spoofing#Overview]]

A DNS server translates a domain name into an IP address and caches translations for a time. When a server has received a false translation and caches it, it is considered **poisoned** and supplies the false data to clients, possibly diverting traffic to an attacker's computer. [[src:wiki-dns-spoofing#Overview of the Domain Name System]]

The attacker exploits flaws in the DNS software: a server should validate that responses come from an authoritative source (for example using DNSSEC), otherwise it may cache incorrect entries and serve them to others. The result can redirect users to a malicious site, support phishing, or open users to malware injection, denial of service and website hijacking. [[src:wiki-dns-spoofing#Cache poisoning attacks]]

### Two variants

In both variants the attacker's response to a query for a name in the attacker's domain carries forged authority and additional sections. [[src:wiki-dns-spoofing#Variants]]

1. **Redirect the target domain's name server**: the authority section gives attacker.example an NS of ns.target.example, and the additional section gives an A record for ns.target.example at the attacker's IP. A vulnerable server caches that A record, letting the attacker resolve queries for the entire target.example domain. [[src:wiki-dns-spoofing#Redirect the target domain's name server]]
2. **Redirect the NS record to another target domain**: the authority section gives target.example an NS of ns.attacker.example, with an A record for it. A vulnerable server caches the unrelated NS information for target.example. [[src:wiki-dns-spoofing#Redirect the NS record to another target domain]]

### Signs and defences

The sources give a poisoned server's visible effect: it returns an incorrect IP address, diverting traffic to another computer. [[src:wiki-dns-spoofing#Overview of the Domain Name System]]

- Be less trusting of information from other DNS servers and ignore returned records not directly relevant to the query. [[src:wiki-dns-spoofing#Prevention and mitigation]]
- Source port randomization for DNS requests, combined with cryptographically secure random numbers for the source port and the 16-bit nonce, greatly reduces the chance of a successful DNS race attack. NAT/PAT devices may rewrite source ports and remove that randomness. [[src:wiki-dns-spoofing#Prevention and mitigation]]
- **DNSSEC** uses cryptographic digital signatures signed with a trusted public key certificate to determine the authenticity of data, and can counter cache poisoning. [[src:wiki-dns-spoofing#Prevention and mitigation]]
- End-to-end validation once a connection is established, such as TLS and digital signatures (for example, checking that an HTTPS server's certificate is valid and belongs to the expected owner). [[src:wiki-dns-spoofing#Prevention and mitigation]]

## Man-in-the-middle (MITM)

A **man-in-the-middle (MITM) attack**, or **on-path attack**, is a scenario where an attacker secretly relays and possibly alters the communications between two parties who believe they are directly communicating with each other. In active eavesdropping the attacker makes independent connections with the victims and relays messages between them. The attacker must be able to intercept all relevant messages and inject new ones; an unencrypted Wi-Fi access point makes this straightforward. MITM aims to circumvent mutual authentication, so it succeeds only if the attacker impersonates each endpoint well enough. [[src:wiki-mitm#Overview]]

Attack types in the category include HTTPS spoofing, SSL/TLS stripping, ARP spoofing, DNS spoofing or poisoning, session hijacking, man-in-the-browser, Wi-Fi MITM (evil twin), email hijacking, replay attacks and fake certificate authority. [[src:wiki-mitm#Types]]

### The key-substitution example

Alice wants to talk to Bob; Mallory wants to eavesdrop (breaking confidentiality) with the option of delivering a false message to Bob under Alice's guise (breaking non-repudiation). The sequence: [[src:wiki-mitm#Example]]

1. Alice asks Bob for his key; Mallory intercepts the message.
2. Mallory relays the message to Bob, who cannot tell it is not from Alice.
3. Bob responds with his encryption key.
4. Mallory replaces Bob's key with her own and relays it to Alice as Bob's.
5. Alice encrypts a message with what she believes is Bob's key.
6. Mallory decrypts, reads and possibly modifies it, re-encrypts it with Bob's key and forwards it to Bob.

Alice and Bob need a way to ensure each is using the other's real public key. [[src:wiki-mitm#Example]]

### Signs of MITM

- **Latency**: if a transaction takes an abnormal length of time to reach the other party, this could indicate a third party interfering and adding latency; the source notes this works in certain situations, such as long calculations like hash functions. [[src:wiki-mitm#Tamper detection]]
- **Forensic evidence** in captured traffic: the server's IP address, DNS name and X.509 certificate; whether the certificate is self signed, signed by a trusted CA, revoked or recently changed; and whether other clients elsewhere on the Internet received the same certificate. [[src:wiki-mitm#Forensic analysis]]

### MITM defences

MITM attacks can be prevented or detected by two means: **authentication** and **tamper detection**. Authentication gives some certainty that a message came from a legitimate source; tamper detection only shows evidence that a message may have been altered and integrity broken. [[src:wiki-mitm#Defense and detection]]

- A public key infrastructure such as TLS uses certificates issued and verified by a trusted certificate authority (CA). **Mutual authentication**, where server and client validate each other, covers both ends; if an identity is not verified the session ends. The default for most connections is to authenticate only the server, so MITM attacks can still occur. Verbal or recorded attestments (as in ZRTP) also ward off MITM but need a human in the loop. Certificate Transparency requires TLS certificates to be logged in publicly auditable records to detect fraudulent ones, and DNSSEC authenticates DNS records. [[src:wiki-mitm#Authentication]]
- Tamper detection includes latency examination and, in theory, quantum cryptography (via the no-cloning theorem). [[src:wiki-mitm#Tamper detection]]

## Investigation practice

Read the artifact first, then match it to an attack, then pick the defence that fits that attack.

### ARP cache: spoofed gateway or legitimate change

- A spoofer wants its MAC tied to another host's IP, such as the default gateway, so traffic for that IP goes to it. In an ARP cache this shows as the gateway IP mapped to a MAC that is not the gateway's, often the same MAC that another IP also holds. Several IP addresses on one MAC may indicate an ARP spoof. [[src:wiki-arp-spoofing#Overview]] [[src:wiki-arp-spoofing#Detection and prevention software]]
- It works because the RFC 826 algorithm merges the sender's address pair into the table before the opcode is looked at, and a new hardware address for an already-known sender IP supersedes the old one. Nothing authenticates the sender. [[src:rfc826#Front matter]]
- Do not call every change an attack. The same technique is used legitimately: a backup server can issue a gratuitous ARP request to take over for a defective server, and a developer can point two hosts at a monitoring host's MAC to watch their traffic. Corroborate with other evidence, such as a cluster failover log. [[src:wiki-arp-spoofing#Legitimate usage]]
- Defences for critical entries such as the gateway: static, read-only ARP entries, or software or switch features that cross-check ARP responses and block uncertified ones. A passive monitor can email you when an ARP entry changes. [[src:wiki-arp-spoofing#Static ARP entries]] [[src:wiki-arp-spoofing#Detection and prevention software]]

### Socket list: SYN flood

- In a socket listing, a SYN flood appears as a backlog full of half-open connections, shown as the SYN-RECV state (SYN-RECEIVED in the RFC) for one listening port, from addresses that never send the final ACK. [[src:rfc4987#2.2 Theory of Operation]]
- It is aimed at a listening application, not the host or network, and prevents only new incoming connections to that port: established connections and outgoing requests keep working. [[src:rfc4987#2.2 Theory of Operation]]
- If the spoofed addresses belong to normal connected hosts, those hosts send a TCP reset that frees the entry, so a strong attacker picks unresponsive addresses. [[src:rfc4987#2.2 Theory of Operation]]
- During an attack, SYN cookies keep no state for SYN-RECEIVED connections, at the cost of incompatibility with some TCP options and no handling of data on the SYN. A bigger backlog does not scale, a shorter SYN-RECEIVED timer can block legitimate clients, and recycling the oldest entry fails at high packet rates. [[src:rfc4987#3.6 SYN Cookies]] [[src:rfc4987#3.2 Increasing Backlog]] [[src:rfc4987#3.3 Reducing SYN-RECEIVED Timer]] [[src:rfc4987#3.4 Recycling the Oldest Half-Open TCB]]

### One source or many

- One attacking host is a DoS; many systems attacking at once is a DDoS. One DDoS example peaked at around 20,000 requests per second from around 900 CCTV cameras. [[src:wiki-dos#Distributed DoS attack]]
- A SYN flood can show a wide range of source addresses, which looks distributed, but source addresses can be trivially spoofed, so the attack may come from a limited set of sources or a single host. Count of source addresses alone does not prove a botnet. [[src:wiki-dos#Distributed DoS attack]]
- For a simple attack from one source, a firewall can deny traffic from that originating IP. If the attack is on port 80, you cannot drop all traffic on that port without blocking legitimate users. [[src:wiki-dos#Firewalls]]

### Reflection and backscatter

- In a reflected attack the victim receives replies it never asked for, because forged requests carried the victim's source address. In an SSDP reflection attack the replies come from UDP port 1900, and the key mitigation is to block incoming UDP traffic on port 1900. [[src:wiki-dos#Reflected attack]] [[src:wiki-dos#SSDP reflection attack]] [[src:wiki-dos#Blocking vulnerable ports]]
- Backscatter looks similar but points the other way: it is the replies a victim sends to spoofed packets. With random spoofed sources, backscatter lands on random destinations, and network telescopes use it as indirect evidence of an attack on that victim. [[src:wiki-dos#Backscatter]]

### Invalid source addresses at the perimeter

- Traffic with an invalid source address for incoming traffic should be blocked at the network perimeter; it is often caused by malware, spoofing, denial of service attacks or misconfigured equipment. The most common type is an RFC 1918 private address (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16); link-local addresses (169.254.0.0 to 169.254.255.255) should be blocked too. [[src:nist-sp800-41r1#Page 29]]
- Outbound, organisations should only permit source addresses they actually use: this egress filtering keeps spoofed traffic from leaking onto other networks. [[src:nist-sp800-41r1#Page 13]]

### DNS replies

- A poisoning attempt carries records about a domain the query never mentioned. In the second variant, a reply to a query for a name in the attacker's domain has an authority record giving target.example an NS of ns.attacker.example plus an additional A record for it; a vulnerable server caches the unrelated NS information and lets the attacker resolve queries for the entire target.example domain. Ignoring records not directly relevant to the query prevents many such attacks. [[src:wiki-dns-spoofing#Redirect the NS record to another target domain]] [[src:wiki-dns-spoofing#Prevention and mitigation]]
- A resolver matches a response to its request by the ID field in the header, then verifies that the question section corresponds to the information it wants. A response whose ID matches no outstanding request is not a match. [[src:rfc1035#7.3 Processing responses]]
- Do not treat an unexpected source address as proof by itself: some name servers send responses from a different address than the one that received the query. [[src:rfc1035#7.3 Processing responses]]

### Certificates and MITM

- In captured traffic from a suspected MITM, check the server's IP address, DNS name and X.509 certificate: whether the certificate is self signed, signed by a trusted CA, revoked or changed recently, and whether other clients elsewhere on the Internet received the same certificate. A self-signed, newly issued certificate that differs from what other clients see is a MITM sign; a recent change on a CA-signed certificate that every client sees is more consistent with renewal. [[src:wiki-mitm#Forensic analysis]]
- Authentication (certificates from a trusted CA, mutual authentication) gives some certainty about the source; tamper detection only shows evidence of alteration. [[src:wiki-mitm#Defense and detection]] [[src:wiki-mitm#Authentication]]
