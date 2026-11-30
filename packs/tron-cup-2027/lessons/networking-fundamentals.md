---
title: Networking Fundamentals
summary: "Level: Beginner. OSI and TCP/IP layer models, IPv4 addressing and classes, CIDR and subnet prefixes, private address ranges, TCP versus UDP, the TCP three-way handshake and flags, ports, DNS, DHCP, HTTP and HTTPS, ARP, routing, and firewalls (packet filter and stateful), plus investigation practice: subnet worked problems, naming services from ports, private versus public addresses in logs, DHCP and DNS captures, longest-prefix route choice, TCP and UDP log lines, and reading a firewall rule set."
---

## The OSI model

The OSI model describes **seven layers**, labelled 1 to 7. Layer 1 is the lowest layer. [[src:osi-model#Layer architecture]]

| Layer | Name | PDU | Function |
|---|---|---|---|
| 7 | Application | Data | High-level protocols such as for resource sharing or remote file access, e.g. HTTP |
| 6 | Presentation | Data | Translation of data between a networking service and an application, including character encoding, data compression and encryption/decryption |
| 5 | Session | Data | Managing communication sessions, i.e. continuous exchange of information in the form of multiple back-and-forth transmissions between two nodes |
| 4 | Transport | Segment | Reliable transmission of data segments between points on a network, including segmentation, acknowledgement and multiplexing |
| 3 | Network | Packet, Datagram | Structuring and managing a multi-node network, including addressing, routing and traffic control |
| 2 | Data link | Frame | Transmission of data frames between two nodes connected by a physical layer |
| 1 | Physical | Bit, Symbol | Transmission and reception of raw bit streams over a physical medium |

[[src:osi-model#Layer architecture]]

In the source's table, layers 7 to 4 are grouped as the host layers and layers 3 to 1 as the media layers. [[src:osi-model#Layer architecture]]

### Encapsulation and PDUs

At each layer N, two peers exchange **protocol data units (PDUs)**. Each PDU contains a payload, called the **service data unit (SDU)**, along with protocol-related headers or footers. [[src:osi-model#Definitions]]

Sending a message works like this:

1. The data is composed at the topmost layer of the transmitting device (layer N) into a PDU.
2. The PDU is passed to layer N-1, where it is known as the SDU.
3. At layer N-1 the SDU is concatenated with a header, a footer, or both, producing a layer N-1 PDU, which is passed to layer N-2.
4. The process continues until the lowermost level, from which the data is transmitted to the receiving device.
5. At the receiving device, the data passes from the lowest to the highest layer as a series of SDUs, with each layer's header or footer stripped, until the topmost layer consumes the data.

[[src:osi-model#Definitions]]

### What the layers do

- **Physical layer.** Responsible for the transmission and reception of unstructured raw data between a device and a physical transmission medium. It converts digital bits into electrical, radio, or optical signals. Common problems here are often related to incorrect media termination, EMI or noise interference, and NICs and hubs that are misconfigured or do not work correctly. [[src:osi-model#Layer 1: Physical layer]]
- **Data link layer.** Provides node-to-node data transfer, a link between two directly connected nodes. It detects and possibly corrects errors that may occur in the physical layer. IEEE 802 divides it into two sublayers: **medium access control (MAC)**, which controls how devices gain access to a medium and permission to transmit, and **logical link control (LLC)**, which identifies and encapsulates network layer protocols and controls error checking and frame synchronization. [[src:osi-model#Layer 2: Data link layer]]
- **Network layer.** Provides the means of transferring packets from one node to another connected in "different networks". Every node on a network has an address, and the network finds the way to deliver a message, possibly routing it through intermediate nodes. Delivery at this layer is not necessarily guaranteed to be reliable. Security at this layer can be applied with IPsec. [[src:osi-model#Layer 3: Network layer]]
- **Transport layer.** Transfers variable-length data sequences from a source host to a destination host, from one application to another. Transport protocols may be connection-oriented or connectionless. Large data is split into smaller chunks called **segments**, because the network layer imposes a maximum packet size, the maximum transmission unit (MTU). TCP and UDP are commonly categorized as layer 4 protocols. [[src:osi-model#Layer 4: Transport layer]]
- **Session layer.** Creates the setup, controls the connections, and ends the teardown between two or more computers, which is called a "session". Common functions include user logon (establishment) and user logoff (termination). [[src:osi-model#Layer 5: Session layer]]
- **Presentation layer.** Establishes data formatting and data translation into a format specified by the application layer. It handles protocol conversion, data encryption, decryption, compression and decompression. It is sometimes called the syntax layer. [[src:osi-model#Layer 6: Presentation layer]]
- **Application layer.** The layer closest to the end user. Its functions typically include file sharing, message handling, and database access, through protocols such as HTTP, FTP, SMB/CIFS, TFTP, and SMTP. [[src:osi-model#Layer 7: Application layer]]

## The TCP/IP model

The defining specifications of the Internet protocol suite, RFC 1122 and 1123, outline **four abstraction layers**: the link layer, IP layer, transport layer, and application layer. [[src:tcpip-model#Overview]]

| TCP/IP layer | Scope and role | Examples |
|---|---|---|
| Application | Where applications create user data and communicate it to other applications | SMTP, FTP, SSH, HTTP, DHCP |
| Transport | Host-to-host communications, on the local network or remote networks separated by routers | UDP, TCP |
| Internet | Exchanges datagrams across network boundaries; defines the addressing and routing structures | IP |
| Link | Networking methods within the scope of the local network link, where hosts communicate without intervening routers | Ethernet |

[[src:tcpip-model#Key architectural principles]]

The link includes all hosts accessible without traversing a router. [[src:tcpip-model#Link layer]]

The data produced by a layer is encapsulated in a larger container by the layer below it. [[src:nist-sp800-41r1#11]]

### Comparing TCP/IP with OSI

- The Internet application layer maps to the OSI application layer, presentation layer, and most of the session layer.
- The TCP/IP transport layer maps to the OSI transport layer (plus the graceful close function of the OSI session layer).
- The internet layer performs functions as those in a subset of the OSI network layer.
- The link layer corresponds to the OSI data link layer and may include similar functions as the physical layer.

[[src:osi-model#Comparison with TCP/IP model]]

The TCP/IP model does not define separate presentation and session layers; such functions are the realm of libraries and application programming interfaces. [[src:tcpip-model#Application layer]]

## IPv4 addressing and classes

A name indicates what we seek. An address indicates where it is. A route indicates how to get there. [[src:rfc791#2.3 Function Description]]

IPv4 addresses are fixed length of four octets (32 bits). An address begins with a network number, followed by the local address (the "rest" field). [[src:rfc791#2.3 Function Description]] The Internet layer's IPv4 uses a 32-bit address and can identify approximately four billion hosts; IPv6 uses 128-bit addresses. [[src:tcpip-model#Internet layer]]

RFC 791 defines three formats, or **classes**, of address:

| High order bits | Network bits | Host (local) bits | Class |
|---|---|---|---|
| 0 | 7 | 24 | A |
| 10 | 14 | 16 | B |
| 110 | 21 | 8 | C |
| 111 | escape to extended addressing mode | | reserved |

[[src:rfc791#3.2 Discussion]]

The class design allows a small number of networks with a large number of hosts (A), a moderate number of each (B), and a large number of networks with a small number of hosts (C). [[src:rfc791#3.2 Discussion]]

Correction: RFC 4632 describes Class A as "most significant address bits '00'". RFC 791 defines Class A as high order bit zero (a single `0`), with 7 network bits, which gives the 128 possible networks RFC 4632 also states. Use RFC 791's definition. [[src:rfc4632#2 History and Problem Description]]

Class C has 254 end systems (256 combinations minus the reserved all-zeros and all-ones patterns), and Class B allows up to 65534 host addresses. [[src:rfc4632#2 History and Problem Description]]

### Header fields that matter

- **Time to Live (TTL)** indicates the maximum time the datagram is allowed to remain in the internet system. If it contains zero, the datagram must be destroyed. Every module that processes a datagram must decrease it by at least one, so it is an upper bound on datagram lifetime and causes undeliverable datagrams to be discarded.
- **Protocol** indicates the next level protocol used in the data portion of the datagram.

[[src:rfc791#3.1 Internet Header Format]]

IP carries data for many upper layer protocols, each identified by a unique protocol number; for example ICMP and IGMP are protocols 1 and 2. [[src:tcpip-model#Internet layer]]

## Subnetting and CIDR notation

Class A, B and C network assignment was deprecated in favour of classless, hierarchical blocks of IP addresses called **prefixes**. [[src:rfc4632#3 Classless Addressing as a Solution]] The strategy is **Classless Inter-Domain Routing (CIDR)**. [[src:rfc4632#Front matter]]

The ROAD group identified three major problems: exhaustion of the Class B network address space (Class C is too small, Class B too large for most organizations), growth of routing tables in Internet routers, and eventual exhaustion of the 32-bit IPv4 address space. [[src:rfc4632#2 History and Problem Description]]

In **CIDR notation**, a prefix is shown as a 4-octet quantity, just like a traditional IPv4 address, followed by the "/" (slash) character, followed by a decimal value between 0 and 32 that describes the number of significant bits. This makes explicit which bits are the network number (prefix) and which number individual end systems within the site. [[src:rfc4632#3.1 Basic Concept and Prefix Notation]]

For example, the legacy Class B network 172.16.0.0 with network mask 255.255.0.0 is the prefix 172.16.0.0/16: the mask has its most significant 16 bits set to ones and the least significant 16 bits zeros. The legacy Class C network 192.168.99.0 is the prefix 192.168.99.0/24. [[src:rfc4632#3.1 Basic Concept and Prefix Notation]]

Prefixes can describe any power of two-sized block of between one and 2^32 end system addresses. [[src:rfc4632#3.1 Basic Concept and Prefix Notation]]

| Notation | Addresses per block | Note |
|---|---|---|
| /32 | 1 | "host route" |
| /31 | 2 | "p2p link" |
| /30 | 4 | |
| /29 | 8 | |
| /28 | 16 | |
| /27 | 32 | |
| /26 | 64 | |
| /25 | 128 | |
| /24 | 256 | legacy "Class C" |
| /23 | 512 | |
| /22 | 1024 | |
| /16 | 65536 | legacy "Class B" |
| /8 | 16777216 | legacy "Class A" |
| /0 | 4294967296 | "default route" |

[[src:rfc4632#3.1 Basic Concept and Prefix Notation]]

Gap noted: the sources do not define the term "subnet mask" step by step or give a host-count formula. Use the table above (each step of one bit in the prefix halves or doubles the block).

## Private address ranges

IANA has reserved three blocks of IP address space for private internets:

| Range | Prefix | Informal name |
|---|---|---|
| 10.0.0.0 - 10.255.255.255 | 10/8 | 24-bit block |
| 172.16.0.0 - 172.31.255.255 | 172.16/12 | 20-bit block |
| 192.168.0.0 - 192.168.255.255 | 192.168/16 | 16-bit block |

[[src:rfc1918#3 Private Address Space]]

In pre-CIDR terms, the first block is a single class A network number, the second is 16 contiguous class B network numbers, and the third is 256 contiguous class C network numbers. [[src:rfc1918#3 Private Address Space]]

An enterprise can use private addresses without coordination with IANA or a registry. Addresses are unique only within the enterprise. Private hosts can communicate with all hosts inside the enterprise but cannot have IP connectivity to hosts outside it, though they can reach external services via mediating gateways such as application layer gateways. [[src:rfc1918#3 Private Address Space]]

Routing information about private networks shall not be propagated on inter-enterprise links, and packets with private source or destination addresses should not be forwarded across such links. Internet service providers are expected to filter out such routing information. [[src:rfc1918#3 Private Address Space]]

## TCP versus UDP

| | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented | Connectionless |
| Delivery | Provides a reliable byte stream: data arrives in order, duplicate data is discarded, lost or discarded packets are resent | Best-effort, unreliable; delivery and duplicate protection are not guaranteed |
| Other features | Flow control, connection establishment, congestion control | Reliability addressed only through error detection using a checksum |
| Typical use | Ordered reliable delivery of streams of data | Streaming media where on-time arrival is more important than reliability, and simple query/response such as DNS lookups |

[[src:tcpip-model#Transport layer]]

Applications requiring ordered reliable delivery of streams of data should use TCP. UDP provides a procedure for sending messages with a minimum of protocol mechanism; it is transaction oriented. [[src:rfc768#Front matter]]

### TCP reliability

Transmission is made reliable via sequence numbers and acknowledgments. Each octet of data is conceptually assigned a sequence number. Segments carry an acknowledgment number, the sequence number of the next expected data octet. When TCP sends a segment containing data it keeps a copy on a retransmission queue and starts a timer; if the acknowledgment does not arrive before the timer runs out, the segment is retransmitted. [[src:rfc793#2.6 Reliable Communication]]

To govern flow, the receiving TCP reports a **window**: the number of octets, starting with the acknowledgment number, that it is currently prepared to receive. [[src:rfc793#2.6 Reliable Communication]]

### UDP header

The UDP header has four fields: Source Port, Destination Port, Length, and Checksum. Source Port is optional; if not used, zero is inserted. Length counts the header and data, so the minimum value is eight. [[src:rfc768#Front matter]] UDP is protocol 17 when used in the Internet Protocol. [[src:rfc768#28 Aug 1980]]

## The TCP three-way handshake and flags

The **three-way handshake** is the procedure used to establish a TCP connection. It uses the synchronize (**SYN**) control flag and an exchange of three messages. [[src:rfc793#2.7 Connection Establishment and Clearing]] [[src:rfc793#3.4 Establishing a connection]]

1. TCP A sends a SYN segment indicating the sequence number it will start with (the RFC example uses 100).
2. TCP B sends a SYN and acknowledges the SYN it received (SYN,ACK). Its acknowledgment field is 101, acknowledging the SYN that occupied sequence 100.
3. TCP A responds with an empty segment containing an ACK for B's SYN. The connection is established.

[[src:rfc793#3.4 Establishing a connection]]

The ACK does not occupy sequence number space. The principal reason for the handshake is to prevent old duplicate connection initiations from causing confusion; a special control message, reset, has been devised for this. [[src:rfc793#3.4 Establishing a connection]]

The TCP header carries six control bits:

| Flag | Meaning |
|---|---|
| URG | Urgent Pointer field significant |
| ACK | Acknowledgment field significant |
| PSH | Push Function |
| RST | Reset the connection |
| SYN | Synchronize sequence numbers |
| FIN | No more data from sender |

[[src:rfc793#3.1 Header Format]]

If SYN is present, the sequence number is the initial sequence number (ISN) and the first data octet is ISN+1. If ACK is set, the acknowledgment number holds the next sequence number the sender expects to receive. [[src:rfc793#3.1 Header Format]]

Clearing a connection also involves the exchange of segments, in this case carrying the FIN control flag. [[src:rfc793#2.7 Connection Establishment and Clearing]]

## Ports

The transport layer establishes the concept of the **network port**: a numbered logical construct allocated for each of the communication channels an application needs. Many port numbers have been standardized so that clients can address specific services of a server without service discovery. [[src:tcpip-model#Transport layer]]

Applications at a network address are distinguished by their TCP or UDP port. [[src:tcpip-model#Transport layer]] TCP source and destination ports are 16 bits each. [[src:rfc793#3.1 Header Format]]

An internet address concatenated with a port identifier forms a **socket**; a connection is fully specified by the pair of sockets at the ends. [[src:rfc793#2.7 Connection Establishment and Clearing]]

Common services have well-known port numbers reserved by IANA. For example, HTTP uses server port 80 and Telnet uses server port 23. Clients usually use **ephemeral ports**, port numbers assigned only for the duration of the transaction. [[src:tcpip-model#Application layer]]

| Service | Port |
|---|---|
| HTTP | TCP 80 |
| HTTPS (HTTP over TLS) | TCP 443 |
| DNS | UDP and TCP 53 |
| Telnet | 23 |

[[src:rfc9110#4.2 HTTP-Related URI Schemes]] [[src:rfc1035#4.2 Transport]] [[src:tcpip-model#Application layer]]

## DNS

### Names, resolvers and name servers

Domain names provide a mechanism for naming resources. A **resolver** is the local agent that retrieves information associated with a domain name; the user passes a domain name and a query type to it. [[src:rfc1035#2.1 Overview]]

The domain database is distributed among **name servers**. A resolver asks a known name server and receives either the desired information or a referral to another name server. Name servers manage two kinds of data: **zones** (each zone is the complete database for a pruned subtree of the domain space; this data is **authoritative**) and **cached data** acquired by a local resolver, which is eventually discarded by a timeout. [[src:rfc1035#2.1 Overview]]

### Record types

| Type | Value | Meaning |
|---|---|---|
| A | 1 | a host address |
| NS | 2 | an authoritative name server |
| CNAME | 5 | the canonical name for an alias |
| SOA | 6 | marks the start of a zone of authority |
| PTR | 12 | a domain name pointer |
| MX | 15 | mail exchange |
| TXT | 16 | text strings |

[[src:rfc1035#3.2.2 TYPE values]]

- **A** holds a 32 bit Internet address; hosts with multiple Internet addresses have multiple A records. [[src:rfc1035#3.4.1 A RDATA format]]
- **CNAME** holds the canonical or primary name for the owner; the owner name is an alias. [[src:rfc1035#3.3.1 CNAME RDATA format]]
- **MX** holds a 16 bit PREFERENCE (lower values are preferred) and an EXCHANGE host willing to act as a mail exchange. [[src:rfc1035#3.3.9 MX RDATA format]]
- **NS** names a host that should be authoritative for the specified class and domain. [[src:rfc1035#3.3.11 NS RDATA format]]
- **PTR** holds a domain name which points to some other location in the domain space. [[src:rfc1035#3.3.12 PTR RDATA format]]
- **TXT** holds descriptive text. [[src:rfc1035#3.3.14 TXT RDATA format]]

The `IN-ADDR.ARPA` domain maps addresses to names. Address 10.2.0.52 is located at domain name `52.0.2.10.IN-ADDR.ARPA`: the octets are reversed. [[src:rfc1035#3.5 IN-ADDR.ARPA domain]]

Each resource record has a **TTL**, the time interval it may be cached before the source should again be consulted. A zero TTL means the record can only be used for the transaction in progress and should not be cached. [[src:rfc1035#3.2.1 Format]]

Labels are 63 octets or less and names 255 octets or less. Comparisons of domain names are case-insensitive. [[src:rfc1035#2.3.4 Size limits]] [[src:rfc1035#2.3.3 Character Case]]

### The query

All DNS communication uses one message format with five sections: Header, Question, Answer, Authority, Additional. [[src:rfc1035#4.1 Format]]

The question section carries a query domain name (**QNAME**), a query type (**QTYPE**) and a query class (**QCLASS**). The Answer section holds RRs that answer the question, the Authority section holds RRs pointing toward an authoritative name server, and the Additional section holds related RRs that are not strictly answers. [[src:rfc1035#4.1 Format]]

Header flags: **QR** (0 = query, 1 = response); **AA** (the responding server is an authority for the name); **TC** (message truncated); **RD** (Recursion Desired, set in a query); **RA** (Recursion Available, set in a response). The 4 bit **RCODE** in responses includes 0 No error, 1 Format error, 2 Server failure, 3 Name Error (the domain name in the query does not exist), 4 Not Implemented, and 5 Refused. [[src:rfc1035#4.1.1 Header section format]]

### Transport

DNS uses UDP port 53 and TCP port 53. Datagrams are preferred for queries; zone refresh must use virtual circuits (TCP) because it needs reliable transfer. UDP messages are restricted to 512 bytes, and longer messages are truncated with the TC bit set. [[src:rfc1035#4.2 Transport]] [[src:rfc1035#4.2.1 UDP usage]]

## DHCP

The Dynamic Host Configuration Protocol (**DHCP**) provides configuration parameters to Internet hosts. It has a protocol for delivering host-specific configuration from a DHCP server to a host and a mechanism for allocating network addresses to hosts. It is built on a client-server model. [[src:rfc2131#1 Introduction]]

A client can request an address for a period of time called a **lease**; the client may extend it, release it, or ask for an infinite lease for a permanent assignment. [[src:rfc2131#2.2 Dynamic allocation of network addresses]]

### Discover, offer, request, acknowledge

1. The client broadcasts **DHCPDISCOVER** on its local subnet to locate available servers.
2. Each server may respond with **DHCPOFFER**, which includes an available network address in the `yiaddr` field and other parameters.
3. The client chooses one server and broadcasts **DHCPREQUEST**, which includes the `server identifier` option. Servers not selected treat it as a declined offer.
4. The selected server commits the binding and responds with **DHCPACK**, which carries the configuration parameters including the committed address.

[[src:rfc2131#3.1 Client-server interaction - allocating a network address]]

Other messages in the same table:

| Message | Use |
|---|---|
| DHCPNAK | Server to client: the client's notion of its network address is incorrect (e.g. moved subnet) or its lease has expired |
| DHCPDECLINE | Client to server: the network address is already in use |
| DHCPRELEASE | Client to server: relinquishes the address and cancels the remaining lease |
| DHCPINFORM | Client to server: asks only for local configuration parameters; the client already has an externally configured address |

[[src:rfc2131#3.1 Client-server interaction - allocating a network address]]

The client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM unless it knows a server address, and broadcasts DHCPDECLINE; it unicasts DHCPRELEASE. [[src:rfc2131#4.4.4 Use of broadcast and unicast]]

A BOOTP relay agent is an Internet host or router that passes DHCP messages between DHCP clients and servers. [[src:rfc2131#1.5 Terminology]]

Security: DHCP in its current form is quite insecure. Unauthorized DHCP servers may be easily set up and can send incorrect or duplicate IP addresses, incorrect routing information, or incorrect domain nameserver addresses to clients. [[src:rfc2131#7 Security Considerations]]

## HTTP and HTTPS

HTTP is a family of stateless, application-level, request/response protocols. [[src:rfc9110#1.1 Purpose]] It is a client/server protocol operating over a reliable transport- or session-layer connection. Stateless means each request message's semantics can be understood in isolation. [[src:rfc9110#3.3 Connections, Clients, and Servers]] A client sends a request with a method and request target; the server responds with a status code. [[src:rfc9110#3.4 Messages]]

### Methods

| Method | Description |
|---|---|
| GET | Transfer a current representation of the target resource |
| HEAD | Same as GET, but do not transfer the response content |
| POST | Perform resource-specific processing on the request content |
| PUT | Replace all current representations of the target resource with the request content |
| DELETE | Remove all current representations of the target resource |
| CONNECT | Establish a tunnel to the server identified by the target resource |
| OPTIONS | Describe the communication options for the target resource |
| TRACE | Perform a message loop-back test along the path to the target resource |

[[src:rfc9110#9.1 Overview]]

All general-purpose servers MUST support GET and HEAD. Method tokens are case-sensitive and conventionally uppercase. [[src:rfc9110#9.1 Overview]]

Safe methods are essentially read-only: GET, HEAD, OPTIONS and TRACE. [[src:rfc9110#9.2.1 Safe Methods]] Idempotent methods have the same intended effect for multiple identical requests as for one: PUT, DELETE and the safe methods. [[src:rfc9110#9.2.2 Idempotent Methods]]

### Status codes

The first digit of the three-digit status code defines the class:

| Class | Meaning |
|---|---|
| 1xx Informational | The request was received, continuing process |
| 2xx Successful | The request was successfully received, understood, and accepted |
| 3xx Redirection | Further action needs to be taken to complete the request |
| 4xx Client Error | The request contains bad syntax or cannot be fulfilled |
| 5xx Server Error | The server failed to fulfill an apparently valid request |

[[src:rfc9110#15 Status Codes]]

A client must understand the class of any status code and treat an unrecognized code as the x00 code of that class; for example, 471 is treated as 400. [[src:rfc9110#15 Status Codes]]

Common codes:

| Code | Meaning |
|---|---|
| 200 OK | The request has succeeded [[src:rfc9110#15.3 Successful 2xx]] |
| 301 Moved Permanently | The target resource has a new permanent URI [[src:rfc9110#15.4 Redirection 3xx]] |
| 302 Found | The target resource resides temporarily under a different URI [[src:rfc9110#15.4 Redirection 3xx]] |
| 400 Bad Request | Server cannot or will not process the request due to a client error [[src:rfc9110#15.5 Client Error 4xx]] |
| 401 Unauthorized | The request lacks valid authentication credentials [[src:rfc9110#15.5 Client Error 4xx]] |
| 403 Forbidden | The server understood the request but refuses to fulfill it [[src:rfc9110#15.5 Client Error 4xx]] |
| 404 Not Found | The origin server did not find a current representation for the target resource [[src:rfc9110#15.5 Client Error 4xx]] |
| 500 Internal Server Error | The server encountered an unexpected condition [[src:rfc9110#15.6 Server Error 5xx]] |
| 503 Service Unavailable | The server is currently unable to handle the request due to temporary overload or scheduled maintenance [[src:rfc9110#15.6 Server Error 5xx]] |

### What HTTPS adds

The `http` scheme uses TCP port 80 by default. The `https` scheme is for servers capable of establishing a TLS connection secured for HTTP communication; "secured" means the server has been authenticated as acting on behalf of the identified authority and all HTTP communication has confidentiality and integrity protection. The default port is TCP 443. [[src:rfc9110#4.2 HTTP-Related URI Schemes]]

## ARP

The Address Resolution Protocol converts protocol addresses (e.g. IP addresses) to local network addresses (e.g. Ethernet addresses): it translates an address in protocol P's address space into a 48.bit Ethernet address. [[src:rfc826#Front matter]]

How it works:

1. Routing determines the next-hop protocol address. The Address Resolution module looks up the pair in a table.
2. If it is not found, the host broadcasts an ARP request (`ar$op` = REQUEST, value 1) to all stations on the Ethernet cable, giving its own addresses and the target protocol address. The target hardware address is not set because that is what is being determined.
3. The host whose protocol address matches the target merges the sender's address into its table, swaps the fields, sets the opcode to REPLY (value 2), and sends the reply to the requester.

[[src:rfc826#243 Vassar Street]]

For 10Mbit Ethernet the hardware type `ar$hrd` is 1 and the hardware address length `ar$hln` is 6. If a table entry already exists for the pair, the new hardware address supersedes the old one. [[src:rfc826#243 Vassar Street]]

Defender note (from the source's own design): the receiving host puts the sender's address into its table before it looks at the opcode, and any later packet overwrites the old entry. [[src:rfc826#243 Vassar Street]]

## Routing

Internetworking requires sending data from the source network to the destination network. This process is called **routing** and is supported by host addressing and identification using the hierarchical IP addressing system. The internet layer forwards datagrams to an appropriate next-hop router for further relaying. [[src:tcpip-model#Internet layer]]

Gateways implement the internet protocol to forward datagrams between networks. [[src:rfc791#2.4 Gateways]] An internet module in a gateway determines from the internet address that the datagram is to be forwarded to another host in a second network. [[src:rfc791#2.2 Model of Operation]]

Forwarding in the Internet is done on a **longest-match** basis. Routing and forwarding tables must store both prefix and prefix length or mask, since the network mask can no longer be inferred from the initial bit pattern of an address. [[src:rfc4632#5.1 Rules for Route Advertisement]] [[src:rfc4632#5 Routing Implementation Considerations]]

The prefix 0.0.0.0/0 is the "default route". [[src:rfc4632#3.1 Basic Concept and Prefix Notation]]

## Firewalls

### Packet filter

The most basic feature of a firewall is the **packet filter**. These devices, also known as stateless inspection firewalls, do not keep track of the state of each flow of traffic, so they cannot associate multiple requests within a single session. Their access control is governed by a **ruleset**. The most common pure packet filtering device is a network router that employs access control lists. [[src:nist-sp800-41r1#12]]

In their most basic form packet filters operate at the network layer and decide using the source IP address, destination address, the network or transport protocol (TCP, UDP, ICMP), possibly session source and destination ports, and the interface and direction of the packet. [[src:nist-sp800-41r1#12]] [[src:nist-sp800-41r1#13]]

Filtering inbound traffic is **ingress filtering**; filtering outgoing traffic is **egress filtering**. [[src:nist-sp800-41r1#13]]

### Stateful inspection

**Stateful inspection** improves on packet filters by tracking the state of connections and blocking packets that deviate from the expected state, through greater awareness of the transport layer. It keeps track of each connection in a **state table**, whose entries typically include source IP address, destination IP address, port numbers, and connection state information. [[src:nist-sp800-41r1#14]]

If a firewall uses stateful inspection, it first verifies that a packet claiming to be part of an established connection is listed as such in the state table. When internal and external hosts complete the three-way TCP handshake, the state changes to "established" and matching traffic is allowed. [[src:nist-sp800-41r1#14]]

For connectionless UDP, most stateful firewalls track only source and destination IP addresses and ports; a DNS response is allowed only if the firewall has previously seen a corresponding DNS query. The entry is removed after a preconfigured timeout. [[src:nist-sp800-41r1#14]]

## Investigation practice

These are the facts the log-reading questions rely on.

### Subnet worked problems

A prefix such as 198.51.100.0/27 has a block of addresses given by the table in the CIDR section: /25 is 128 addresses, /26 is 64, /27 is 32, /28 is 16. In the table, `x` is the value shifted into the most significant bits of the octet, with the least significant bits zero, so a block begins where its host bits are all zero. [[src:rfc4632#3.1 Basic Concept and Prefix Notation]]

Worked method: take the block size, find the multiple of it at or below the address, and that is the network address. 172.16.9.200/27 has blocks of 32, 200 lies in the block starting at 192, so the network address is 172.16.9.192. Two addresses share a subnet only if they fall in the same block: with /25 blocks of 128, 10.20.30.100 is in 10.20.30.0/25 and 10.20.30.140 is in 10.20.30.128/25. [[src:rfc4632#3.1 Basic Concept and Prefix Notation]]

A block's first address (all host bits zero) and last address (all host bits one) are reserved. RFC 4632 shows this for a Class C: 254 end systems, 256 bit combinations minus the reserved all-zeros and all-ones patterns. A /27 with 32 addresses therefore numbers 30 end systems. [[src:rfc4632#2 History and Problem Description]]

### Naming the service from a port

In a connection table the server side has the well-known port and the client side has an ephemeral port assigned only for the duration of the transaction. HTTP is server port 80 and Telnet is 23. [[src:tcpip-model#Application layer]]

NIST adds: SMTP uses TCP port 25 for sending mail and TCP port 587 for mail submission, most web servers use TCP port 80 but web sites often also use TCP port 8080, and DNS lookups can occur on UDP port 53 or TCP port 53. Application clients typically use any of a wide range of ports. [[src:nist-sp800-41r1#31]]

### Private versus public addresses in a log

The private blocks are 10.0.0.0/8, 172.16.0.0 - 172.31.255.255 and 192.168.0.0/16. Addresses just outside them, such as 172.32.x.x and 192.169.x.x, are not private. Anything else is a public address. [[src:rfc1918#3 Private Address Space]]

Packets with private source or destination addresses should not be forwarded across inter-enterprise links, so a private source address arriving on the WAN interface means the border filter missed it or the address is spoofed. [[src:rfc1918#3 Private Address Space]]

### Reading a DHCP capture

A DHCPNAK from the server means the client's notion of its address is incorrect (for example it moved subnet) or its lease expired. On a DHCPNAK the client restarts the configuration process. A DHCPREQUEST can also confirm a previously allocated address after a reboot. [[src:rfc2131#3.1 Client-server interaction - allocating a network address]]

After the DHCPACK the client should perform a final check such as ARP on the allocated address. If it finds the address already in use it must send DHCPDECLINE and restart configuration. [[src:rfc2131#3.1 Client-server interaction - allocating a network address]]

An unauthorized DHCP server can send incorrect or duplicate IP addresses, incorrect routing information or incorrect domain nameserver addresses. In a capture, an offer from a host that is not the authorized server, carrying an unexpected nameserver, matches that risk. [[src:rfc2131#7 Security Considerations]]

### Following a DNS resolution

A response with RCODE 3 (Name Error) means the domain name in the query does not exist; RCODE 2 is Server failure, 5 is Refused and 1 is Format error. [[src:rfc1035#4.1.1 Header section format]]

To get the name behind an address, query the PTR record under IN-ADDR.ARPA with the octets reversed: 203.0.113.7 becomes 7.113.0.203.IN-ADDR.ARPA. [[src:rfc1035#3.5 IN-ADDR.ARPA domain]]

When an answer holds a CNAME followed by an A record, the CNAME maps the alias to the canonical name and the A record holds the 32 bit Internet address, which is the value to use in an address-based firewall rule. [[src:rfc1035#3.4.1 A RDATA format]] [[src:rfc1035#3.3.1 CNAME RDATA format]]

### Choosing a route

Forwarding uses the longest matching prefix. With 198.51.100.0/24, 198.51.100.128/25 and 0.0.0.0/0, a packet for .200 uses the /25 and a packet for .90 uses the /24, and only traffic matching nothing else uses the default route. [[src:rfc4632#5.1 Rules for Route Advertisement]]

A router that generates an aggregate route must discard packets that match the aggregate but not any of the more-specific routes; the next hop of the aggregate is the null destination. [[src:rfc4632#5.1 Rules for Route Advertisement]]

### TCP and UDP in log lines

If the connection does not exist (CLOSED), a reset is sent in response to any incoming segment except another reset; SYNs addressed to a non-existent connection are rejected this way. A SYN with sequence 100 answered by a reset with ack 101 is therefore a refused connection, not an accepted one. [[src:rfc793#3.4 Establishing a connection]]

A SYN occupies one sequence number, so a SYN,ACK acknowledging 4001 is acknowledging a SYN that carried 4000. [[src:rfc793#3.1 Header Format]]

UDP is connectionless and suits simple query/response such as DNS lookups, so a UDP flow has no handshake to look for. [[src:tcpip-model#Transport layer]] The UDP Length field counts the header and data, so a value of eight means no data; UDP is IP protocol 17. [[src:rfc768#Front matter]]

### Reading a firewall rule set

Generally, all inbound and outbound traffic not expressly permitted by the firewall policy should be blocked; this is deny by default. [[src:nist-sp800-41r1#28]]

Some firewalls check traffic against rules sequentially until a match is found, so an earlier deny can override a later permit that would also match. [[src:nist-sp800-41r1#8]]

A stateful firewall verifies that a packet claiming to be part of an established connection is listed in its state table; a packet with no entry is blocked. [[src:nist-sp800-41r1#14]]
