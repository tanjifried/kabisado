---
title: Packet Analysis with Wireshark
summary: "Level: Intermediate. Packet capture and the libpcap filter language, capture filters versus display filters, display filter fields for http, dns, tcp, ip, udp, arp and icmp, reading the TCP three-way handshake, DNS and HTTP in a capture, following a TCP stream, and the suspicious-traffic clues the sources describe."
---

## Capturing live network data

Capturing live network data is one of the major features of Wireshark. The capture engine can capture from different kinds of network hardware such as Ethernet or 802.11, and can capture from multiple network interfaces simultaneously. It can stop on triggers such as the amount of captured data, elapsed time, or the number of packets, and it can show decoded packets while capturing. [[src:wireshark-user-guide#Capturing packets / 4.1. Introduction]]

Two more engine features matter later. Packets can be filtered to reduce the amount of data captured. Packets can also be saved in multiple files during a long-term capture, optionally rotating through a fixed number of files (a "ringbuffer"). One thing the engine still lacks: stopping the capture, or performing some other action, depending on the captured data. [[src:wireshark-user-guide#Capturing packets / 4.1. Introduction]]

The sources do not define the term "pcap" on its own. They name only the **libpcap filter language** (next section) and refer to the saved packets as a capture file.

## Capture filters

Wireshark supports limiting the packet capture to packets that match a **capture filter**. Capture filters are written in the **libpcap filter language**. You enter the capture filter into the "Filter" field of the Wireshark "Capture Options" dialog box. [[src:wireshark-user-guide#Capture filters / 4.10. Filtering while capturing]]

A capture filter takes the form of a series of primitive expressions connected by conjunctions (and/or) and optionally preceded by not: [[src:wireshark-user-guide#Capture filters / 4.10. Filtering while capturing]]

```
[not] primitive [and|or [not] primitive ...]
```

Two examples from the guide. The first captures telnet traffic to and from the host 10.0.0.5 (two primitives and the `and` conjunction). The second captures all telnet traffic except that from 10.0.0.5. [[src:wireshark-user-guide#Capture filters / 4.10. Filtering while capturing]]

```
tcp port 23 and host 10.0.0.5
tcp port 23 and not src host 10.0.0.5
```

### Capture filter primitives

[[src:wireshark-user-guide#Capture filters / 4.10. Filtering while capturing]]

| Primitive | What it selects |
|---|---|
| `[src\|dst] host <host>` | a host IP address or name; with `src` or `dst`, only source or destination addresses |
| `ether [src\|dst] host <ehost>` | Ethernet host addresses |
| `gateway host <host>` | packets that used the host as a gateway: the Ethernet source or destination was the host but neither IP address was |
| `[src\|dst] net <net> [{mask <mask>}\|{len <len>}]` | network numbers, with an optional netmask or CIDR prefix |
| `[tcp\|udp] [src\|dst] port <port>` | TCP and UDP port numbers; `tcp\|udp` must appear before `src\|dst` |
| `less\|greater <length>` | packets whose length was less than or equal to, or greater than or equal to, the length |
| `ip\|ether proto <protocol>` | the given protocol at the Ethernet layer or the IP layer |
| `ether\|ip broadcast\|multicast` | Ethernet or IP broadcasts or multicasts |

If `src` or `dst` is absent, the address or port can appear on either side. If `tcp` or `udp` is absent from a port primitive, both protocols are selected.

When Wireshark is running remotely (for example over SSH), it tries to detect this from environment variables such as `SSH_CONNECTION` and automatically creates a capture filter that matches aspects of the connection, so the remote session's own traffic is not captured along with the interesting traffic. [[src:wireshark-user-guide#Capture filters / 4.10.1. Automatic Remote Traffic Filtering]]

## Display filters

Wireshark has two filtering languages: capture filters and display filters. Capture filters are used for filtering when capturing packets. **Display filters** are used for filtering which packets are displayed. [[src:wireshark-user-guide#Display filters / 6.3. Filtering Packets While Viewing]]

Display filters let you concentrate on the packets you are interested in while hiding the uninteresting ones. They can select packets based on: [[src:wireshark-user-guide#Display filters / 6.3. Filtering Packets While Viewing]]

- Protocol
- The presence of a field
- The values of fields
- A comparison between fields

To display only packets containing a particular protocol, type the protocol name in the display filter toolbar and press enter. Typing `tcp` hides every packet that does not contain TCP. Protocol and field names are usually in lowercase. [[src:wireshark-user-guide#Display filters / 6.3. Filtering Packets While Viewing]]

```
tcp
```

When using a display filter, all packets remain in the capture file. The display filter only changes the display of the capture file but not its content. The Clear button removes the filter and makes all packets visible again. [[src:wireshark-user-guide#Display filters / 6.3. Filtering Packets While Viewing]]

| | Capture filter | Display filter |
|---|---|---|
| Used | when capturing packets | when viewing: filtering which packets are displayed |
| Language | libpcap filter language | Wireshark display filter language (lowercase protocol and field names) |
| Effect on data | limits which packets are captured | the capture file keeps all packets |

[[src:wireshark-user-guide#Capture filters / 4.10. Filtering while capturing]] [[src:wireshark-user-guide#Display filters / 6.3. Filtering Packets While Viewing]]

The sources used here do not describe display filter operators (for example how to write a value comparison). The reference pages list field names only, so this lesson teaches filters by protocol and field name.

## Protocol filters from the reference

The Display Filter Reference gives each protocol a field name and lists its fields as dotted names such as `http.request`. Each page opens with "Protocol field name:" followed by the protocol filter itself.

### http

The protocol filter is `http`. Useful fields include: [[src:wireshark-display-filters#http / Display Filter Reference: Hypertext Transfer Protocol]]

```
http.request
http.response
http.request.method
http.request.uri
http.host
http.user_agent
http.response.code
http.cookie
http.authorization
```

`http.request` and `http.response` are Boolean fields. `http.request.method` is the Request Method, `http.response.code` is the Status Code (an unsigned integer), and `http.host`, `http.user_agent` and `http.cookie` carry the Host, User-Agent and Cookie header values. [[src:wireshark-display-filters#http / Display Filter Reference: Hypertext Transfer Protocol]]

### dns

The protocol filter is `dns`. Useful fields include: [[src:wireshark-display-filters#dns / Display Filter Reference: Domain Name System]]

```
dns.qry.name
dns.qry.type
dns.flags.response
dns.flags.rcode
dns.id
dns.a
dns.resp.name
dns.response_in
```

`dns.qry.name` is the query Name, `dns.qry.type` the query Type, `dns.flags.response` is a Boolean for the Response flag, `dns.flags.rcode` is the Reply code, `dns.id` is the Transaction ID, `dns.a` is an IPv4 Address in a record, and `dns.response_in` is the frame number of the response. [[src:wireshark-display-filters#dns / Display Filter Reference: Domain Name System]]

### tcp

The protocol filter is `tcp`. Useful fields include: [[src:wireshark-display-filters#tcp / Display Filter Reference: Transmission Control Protocol]]

```
tcp.port
tcp.srcport
tcp.dstport
tcp.flags.syn
tcp.flags.ack
tcp.flags.fin
tcp.flags.reset
tcp.stream
tcp.len
tcp.analysis.retransmission
```

`tcp.port` is "Source or Destination Port", `tcp.srcport` and `tcp.dstport` are one direction each, `tcp.flags.syn`, `tcp.flags.ack`, `tcp.flags.fin` and `tcp.flags.reset` are Boolean flag fields, and `tcp.stream` is the Stream index. [[src:wireshark-display-filters#tcp / Display Filter Reference: Transmission Control Protocol]]

### ip and ip.addr

The protocol filter is `ip` (Internet Protocol Version 4). The field `ip.addr` is "Source or Destination Address", an IPv4 address that matches either side of a packet. `ip.src` is the Source Address, `ip.dst` the Destination Address, and `ip.ttl` the Time to Live. [[src:wireshark-display-filters#ip / Display Filter Reference: Internet Protocol Version 4]]

```
ip
ip.addr
ip.src
ip.dst
ip.ttl
```

### Other protocol filters in the reference

[[src:wireshark-display-filters#udp / Display Filter Reference: User Datagram Protocol]]

- `udp` has `udp.port`, `udp.srcport`, `udp.dstport` and `udp.length`.

[[src:wireshark-display-filters#arp / Display Filter Reference: Address Resolution Protocol]]

- `arp` has `arp.opcode`, `arp.src.hw_mac` (Sender MAC address) and `arp.src.proto_ipv4` (Sender IP address).

[[src:wireshark-display-filters#icmp / Display Filter Reference: Internet Control Message Protocol]]

- `icmp` has `icmp.type` and `icmp.code`.

## Reading a TCP handshake in a capture

The procedures to establish a TCP connection use the synchronize (SYN) control flag and involve an exchange of three messages. This exchange is termed a three-way handshake. [[src:rfc793#2.7 Connection Establishment and Clearing]]

The "three-way handshake" is the procedure used to establish a connection. It is normally initiated by one TCP and responded to by another TCP. In RFC 793's simplest example: [[src:rfc793#3.4 Establishing a connection]]

1. TCP A sends a segment with the SYN flag and sequence number 100.
2. TCP B replies with SYN and ACK, sequence number 300, acknowledging 101.
3. TCP A answers with an empty ACK segment, sequence 101 and acknowledgment 301.

```
TCP A                                          TCP B
SYN-SENT  --> <SEQ=100><CTL=SYN>               --> SYN-RECEIVED
ESTABLISHED <-- <SEQ=300><ACK=101><CTL=SYN,ACK> <-- SYN-RECEIVED
ESTABLISHED --> <SEQ=101><ACK=301><CTL=ACK>     --> ESTABLISHED
```

[[src:rfc793#3.4 Establishing a connection]]

The acknowledgment field in the second message is 101 because TCP B is now expecting to hear sequence 101, acknowledging the SYN which occupied sequence 100. A bare ACK does not occupy sequence number space, so the next segment keeps the same sequence number. [[src:rfc793#3.4 Establishing a connection]]

The ACK control bit means the acknowledgment field is significant; once a connection is established the acknowledgment field is always sent. SYN means "Synchronize sequence numbers". [[src:rfc793#3.1 Header Format]]

In Wireshark the matching fields are `tcp.flags.syn` and `tcp.flags.ack`. A segment with only the SYN flag is the first step; a segment with both SYN and ACK is the second; a segment with ACK is the third. To follow one connection's packets, `tcp.stream` identifies the stream. [[src:wireshark-display-filters#tcp / Display Filter Reference: Transmission Control Protocol]]

### Reset (RST)

RST means "Reset the connection". [[src:rfc793#3.1 Header Format]] In RFC 793's recovery example, an old duplicate SYN reaches TCP B, TCP B answers normally, TCP A detects that the ACK field is incorrect and returns a RST, and TCP B returns to the LISTEN state. [[src:rfc793#3.4 Establishing a connection]] A reset also tells a TCP that something is wrong on a half-open connection: if the connection no longer exists at the other site, an attempt to send data on it results in the sender receiving a reset message, and it is expected to abort the connection. [[src:rfc793#3.4 Establishing a connection]] In a capture, the matching field is `tcp.flags.reset`.

## Reading DNS in a capture

All communications inside the domain protocol are carried in a single format called a message. It has five sections: Header, Question, Answer, Authority and Additional. The header is always present; it specifies whether the message is a query or a response. [[src:rfc1035#4.1 Format]]

Header fields that matter in a capture: [[src:rfc1035#4.1.1 Header section format]]

- **ID**: a 16 bit identifier assigned by the program that generates any kind of query. It is copied to the corresponding reply and lets the requester match replies to outstanding queries. (Wireshark: `dns.id`, "Transaction ID".)
- **QR**: a one bit field that specifies whether the message is a query (0) or a response (1). (Wireshark: `dns.flags.response`.)
- **RCODE**: a 4 bit response code. 0 is no error; 3 is Name Error, meaning the domain name referenced in the query does not exist; 5 is Refused, meaning the name server refuses the operation for policy reasons. (Wireshark: `dns.flags.rcode`.)

The question section carries the parameters of what is being asked: **QNAME** (a domain name as a sequence of labels), **QTYPE** (the type of the query) and **QCLASS** (the class, for example IN for the Internet). [[src:rfc1035#4.1.2 Question section format]] In Wireshark these appear as `dns.qry.name` and `dns.qry.type`.

Resource records in the answer section hold the data. An A record carries a 32 bit Internet address, and hosts with multiple Internet addresses have multiple A records. [[src:rfc1035#3.4.1 A RDATA format]] A CNAME record gives the canonical name for an alias. [[src:rfc1035#3.2.2 TYPE values]]

Transport: messages sent using UDP use server port 53. UDP messages are restricted to 512 bytes; longer messages are truncated and the TC bit is set. [[src:rfc1035#4.2.1 UDP usage]] Messages over TCP also use server port 53, with a two byte length prefix. [[src:rfc1035#4.2.2 TCP usage]]

## Reading HTTP in a capture

RFC 9110 gives a typical exchange for a GET request. The client request is a request line followed by header fields; the server response is a status line followed by header fields and content. [[src:rfc9110#3.9 Example Message Exchange]]

```
GET /hello.txt HTTP/1.1
User-Agent: curl/7.64.1
Host: www.example.com
Accept-Language: en, mi

HTTP/1.1 200 OK
Server: Apache
Content-Length: 51
Content-Type: text/plain
```

[[src:rfc9110#3.9 Example Message Exchange]]

In Wireshark the request line corresponds to `http.request` (method in `http.request.method`) and the header values to `http.host` and `http.user_agent`; the status line corresponds to `http.response` with the code in `http.response.code`. [[src:wireshark-display-filters#http / Display Filter Reference: Hypertext Transfer Protocol]]

The GET method requests transfer of a current selected representation for the target resource. [[src:rfc9110#9.3.1 GET]] The POST method requests that the target resource process the representation enclosed in the request according to the resource's own specific semantics, for example providing a block of data such as the fields entered into an HTML form. [[src:rfc9110#9.3.3 POST]]

Status codes: the 2xx class indicates that the request was successfully received, understood and accepted, and 200 (OK) indicates that the request has succeeded. [[src:rfc9110#15.3 Successful 2xx]] The 4xx class indicates that the client seems to have erred; 401 (Unauthorized) indicates the request lacks valid authentication credentials for the target resource. [[src:rfc9110#15.5 Client Error 4xx]]

## Following a TCP stream

It can be very helpful to see a protocol the way the application layer sees it. To filter to a particular stream, select a packet of the stream in the packet list and choose the item under Analyze, then Follow (or in the context menu). Wireshark sets an appropriate display filter and shows a dialog with the stream data laid out. [[src:wireshark-user-guide#Following streams / 7.2. Following Protocol Streams]]

Following a protocol stream applies a display filter that selects all the packets in the current stream. Wireshark can follow many protocols, including TCP, UDP, TLS, HTTP, HTTP/2 and QUIC. [[src:wireshark-user-guide#Following streams / 7.2. Following Protocol Streams]]

The stream content is displayed in the same sequence as it appeared on the network. Non-printable characters are replaced by dots. Traffic from the client to the server is colored red, and traffic from the server to the client is colored blue. The content is not updated during a live capture; reopen the dialog to get the latest. [[src:wireshark-user-guide#Following streams / 7.2. Following Protocol Streams]]

Dialog actions: "Filter out this stream" applies a display filter removing the current stream from the display; "Back" closes the dialog and restores the previous display filter; "Close" closes it, leaving the current display filter in effect. [[src:wireshark-user-guide#Following streams / 7.2. Following Protocol Streams]]

Formats: **ASCII** is best for ASCII based protocols such as HTTP; **HEX Dump** shows all the data and is best used with binary protocols; **Raw** loads the unaltered stream data into another program; other formats are C Arrays, EBCDIC, UTF-8, UTF-16 and YAML. [[src:wireshark-user-guide#Following streams / 7.2. Following Protocol Streams]]

## Spotting suspicious traffic

The sources do not contain a list of suspicious patterns. They do describe several clues an analyst can act on, listed here as stated.

- **Credentials in a stream.** The guide's own motivation for following streams is "looking for passwords in a Telnet stream". Telnet traffic can be isolated by its port with the capture filter `tcp port 23`, then read with Follow TCP Stream in the ASCII view. [[src:wireshark-user-guide#Following streams / 7.2. Following Protocol Streams]] [[src:wireshark-user-guide#Capture filters / 4.10. Filtering while capturing]]
- **HTTP credentials.** The Authorization header field carries a user agent's credentials, usually after a 401 (Unauthorized) response. RFC 9110 notes that transmitting credentials in header fields has significant security considerations for the confidentiality of the underlying connection. In a capture, the field is `http.authorization`. [[src:rfc9110#11.6.2 Authorization]] [[src:rfc9110#11.4 Credentials]]
- **Resets.** A RST in a capture means a TCP is told to abort or return to LISTEN; RFC 793 says half-open connections are expected to be unusual. Filter with `tcp.flags.reset`. [[src:rfc793#3.4 Establishing a connection]]
- **Names that do not exist.** A DNS response with RCODE 3 (Name Error) means the queried domain name does not exist; RCODE 5 means the server refused for policy reasons. Filter with `dns.flags.rcode`. [[src:rfc1035#4.1.1 Header section format]]
- **Retransmissions.** The reference lists `tcp.analysis.retransmission` ("This frame is a (suspected) retransmission") among the TCP analysis flags. [[src:wireshark-display-filters#tcp / Display Filter Reference: Transmission Control Protocol]]

Data exfiltration patterns are not stated in any of these sources, so they are not taught here.
