---
title: OSINT and Domain Investigation
summary: "Level: Intermediate. WHOIS (protocol, query format, reading a response), DNS enumeration (resource record format, record types, QTYPEs, reading dig-style answers, AXFR zone transfers and when they are refused), IP reputation (DNSBL queries, reverse DNS, forward-confirmed names), file metadata with ExifTool (reading, GPS, scrubbing, comparing), and indicators of compromise."
---

## WHOIS

**WHOIS** is a TCP-based transaction-oriented query/response protocol that is widely used to provide information services to Internet users. It was originally used to provide "white pages" services and information about registered domain names. The protocol delivers its content in a human-readable format. [[src:rfc3912#1 Introduction]]

### The query format

A WHOIS server listens on TCP port 43 for requests from WHOIS clients. The client makes a text request, then the server replies with text content. All requests are terminated with ASCII CR and then ASCII LF. The response might contain more than one line, so a CR or LF in the reply does not mark its end. The server closes its connection as soon as the output is finished, and the closed TCP connection tells the client that the response has been received. [[src:rfc3912#2 Protocol Specification]]

The exchange on the wire, for a request about "Smith" sent to a server such as whois.nic.mil:

1. The client opens a TCP connection (SYN, SYN+ACK).
2. The client sends the query text, for example `Smith<CR><LF>`.
3. The server sends the answer text, one or more lines.
4. The server closes the connection (FIN).

[[src:rfc3912#3 Protocol Example]]

### Limits of WHOIS

The WHOIS protocol has no provisions for strong security: it lacks mechanisms for access control, integrity, and confidentiality. WHOIS-based services should only be used for information which is non-sensitive and intended to be accessible to everyone. [[src:rfc3912#5 Security Considerations]]

## DNS resource records

All answer, authority and additional sections share one format: a variable number of resource records (RRs). Each RR has the fields NAME, TYPE, CLASS, TTL, RDLENGTH and RDATA. [[src:rfc1035#4.1.3 Resource record format]]

| Field | Meaning |
|---|---|
| NAME | a domain name to which this resource record pertains |
| TYPE | two octets containing one of the RR type codes; specifies the meaning of the data in RDATA |
| CLASS | two octets which specify the class of the data in the RDATA field |
| TTL | the time interval (in seconds) that the resource record may be cached before it should be discarded; zero means the RR can only be used for the transaction in progress |
| RDLENGTH | an unsigned 16 bit integer that specifies the length in octets of the RDATA field |
| RDATA | a variable length string of octets that describes the resource; its format varies according to the TYPE and CLASS |

[[src:rfc1035#4.1.3 Resource record format]]

Note: the RFC's other description of the RR format (section 3.2.1) calls TTL a 32 bit signed integer, while section 4.1.3 calls it unsigned. This lesson follows 4.1.3 and does not rely on signedness. [[src:rfc1035#3.2.1 Format]]

### Record types an investigator reads

| TYPE | Meaning in the source |
|---|---|
| A | a host address |
| NS | an authoritative name server |
| CNAME | the canonical name for an alias |
| SOA | marks the start of a zone of authority |
| PTR | a domain name pointer |
| MX | mail exchange |
| TXT | text strings |

[[src:rfc1035#3.2.2 TYPE values]]

- **A**: ADDRESS is a 32 bit Internet address. Hosts that have multiple Internet addresses will have multiple A records. [[src:rfc1035#3.4.1 A RDATA format]]
- **NS**: NSDNAME is a host which should be authoritative for the specified class and domain. The NS RR states that the named host should be expected to have a zone starting at the owner name. [[src:rfc1035#3.3.11 NS RDATA format]]
- **CNAME**: specifies the canonical or primary name for the owner; the owner name is an alias. [[src:rfc1035#3.3.1 CNAME RDATA format]]
- **MX**: PREFERENCE is a 16 bit integer giving the preference among RRs at the same owner, and lower values are preferred. EXCHANGE is a host willing to act as a mail exchange for the owner name. [[src:rfc1035#3.3.9 MX RDATA format]]
- **TXT**: holds one or more character-strings of descriptive text. The semantics of the text depends on the domain where it is found. [[src:rfc1035#3.3.14 TXT RDATA format]]
- **PTR**: PTRDNAME is a domain name which points to some location in the domain name space. These RRs are used in special domains, for example IN-ADDR.ARPA. [[src:rfc1035#3.3.12 PTR RDATA format]]
- **SOA**: RDATA carries MNAME, RNAME, SERIAL, REFRESH, RETRY, EXPIRE and MINIMUM. [[src:rfc1035#3.3.13 SOA RDATA format]]

### QTYPE: what a query asks for

QTYPE fields appear in the question part of a query. QTYPEs are a superset of TYPEs, hence all TYPEs are valid QTYPEs. The additional QTYPEs are: [[src:rfc1035#3.2.3 QTYPE values]]

| QTYPE | Meaning |
|---|---|
| AXFR (252) | A request for a transfer of an entire zone |
| MAILB (253) | A request for mailbox-related records (MB, MG or MR) |
| MAILA (254) | A request for mail agent RRs (Obsolete - see MX) |
| * (255) | A request for all records |

[[src:rfc1035#3.2.3 QTYPE values]]

## Zone transfer (AXFR)

An AXFR session consists of an AXFR query message and the sequence of AXFR response messages returned for it. The AXFR client is the sender of the query and the AXFR server is the responder. [[src:rfc5936#2 AXFR Messages]]

The Question section of an AXFR query contains a single entry: QNAME is the name of the zone requested, QTYPE is AXFR (= 252), the pseudo-RR type for zone transfer, and QCLASS is the class of the zone requested. [[src:rfc5936#2.1.2 Question Section]]

### Transport

AXFR sessions are currently restricted to TCP. RFC 1034 is quoted: "Because accuracy is essential, TCP or some other reliable protocol must be used for AXFR requests." [[src:rfc5936#4 Transport]]

### The response

In an AXFR response that transfers the zone's contents, the first message MUST begin with the SOA resource record of the zone and the last message MUST conclude with the same SOA record. Intermediate messages MUST NOT contain the SOA record. The zone contents are treated as an unordered set of RRs: clients MUST accept any ordering and grouping of the non-SOA RRs, and MUST ignore duplicate RRs. [[src:rfc5936#2.2 AXFR Response]]

To indicate an error, the AXFR server sends a single DNS message with the response code set to the appropriate value. That message terminates the AXFR session. [[src:rfc5936#2.2 AXFR Response]]

### When a transfer is refused

A zone administrator has the option to restrict AXFR access to a zone, for example to keep the bulk version of the zone concealed or to prevent the servers from handling the load of serving AXFR. A DNS implementation SHOULD provide means to restrict AXFR sessions to specific clients, and a general-purpose implementation SHOULD NOT have a default policy for AXFR requests to be "open to all". [[src:rfc5936#5 Authorization]]

In the DNS header, RCODE 5 is **Refused**: the name server refuses to perform the specified operation for policy reasons. The source's examples are a server that does not wish to provide the information to a particular requester, or does not wish to perform a particular operation (for example a zone transfer) for particular data. [[src:rfc1035#4.1.1 Header section format]]

If a server is not authoritative for the queried zone, it SHOULD set the response code to NotAuth(9). [[src:rfc5936#2.2.1 Header Values]]

## File metadata with ExifTool

**exiftool** is a command-line application to "read and write meta information in files". Metadata is read from source files and printed in readable form to the console. [[src:exiftool-docs#Overview]]

The meta information formats it lists include EXIF, GPS, IPTC, XMP, MakerNotes, Photoshop IRB and ICC Profile (all read, write and create). [[src:exiftool-docs#Overview]]

### Reading

The synopsis for reading is `exiftool [OPTIONS] [-TAG...] [--TAG...] FILE...`. [[src:exiftool-docs#Reading]] If no tags are specified, all available information is extracted. `-TAG` extracts a tag and `--TAG` excludes it. [[src:exiftool-docs#Tag operations]]

The documented example `exiftool -a -u -g1 a.jpg` prints all meta information in an image, including duplicate and unknown tags, sorted by group (for family 1). Other examples: `exiftool -common dir` prints common meta information for all images in dir, and `exiftool -s -ImageSize -ExposureTime b.jpg` prints tag names and values for two tags. [[src:exiftool-docs#Advanced formatting feature]]

- `-a` allows duplicate tag names to be extracted; by default duplicates are suppressed when reading. [[src:exiftool-docs#Processing control]]
- `-u` extracts the values of unknown tags. [[src:exiftool-docs#Processing control]]
- `-g` organizes output by tag group. [[src:exiftool-docs#Input-output text formatting]]

### Geotagging and the diff option

`-geotag TRKFILE` geotags images from the specified GPS track log file. Writing the Geotime value writes tags such as GPSLatitude, GPSLongitude and GPSAltitude where the destination format supports them. `-diff FILE2` compares metadata in FILE with FILE2. [[src:exiftool-docs#Special features]]

### Deleting metadata

`-TAG=` writes a new value for a tag, or deletes the tag if no VALUE is given (for example `-comment=`). A tag name of All is often used when deleting all metadata (that is, `-All=`). [[src:exiftool-docs#Tag operations]]

Excluding a tag from being copied (`--TAG`) is not the same as deleting a tag (`-TAG=`): deleting removes a pre-existing tag from the image. Individual tags may be recovered after a group delete with `-tagsFromFile`, for example `-all= -tagsfromfile @ -artist`. [[src:exiftool-docs#Tag operations]]

ExifTool alone may not be used to securely edit metadata in PDF files, because changes to PDF files are reversible: the original information is never actually deleted from the file. [[src:exiftool-docs#Tag operations]]

### The _original copies

By default, when writing, the original files are preserved with `_original` appended to their names, so verify the new files before erasing the originals. [[src:exiftool-docs#Overview]] `-restore_original` restores files from their `_original` copies, and `-delete_original` deletes the `_original` copies (it prompts for confirmation unless a trailing `!` is used). [[src:exiftool-docs#Utilities]]

## Indicators of compromise

An **indicator of compromise (IoC)** is a technical artifact or observable event on a computer network or system that suggests a cyberattack is imminent or in progress, or that a compromise may already have occurred. [[src:wiki-ioc#Overview]]

Common IoCs include virus signatures, suspicious IP addresses, checksums or hashes of malware files, and malicious URLs or domain names associated with botnet command-and-control servers. [[src:wiki-ioc#Types of indicators]]

## Investigation practice

These are the facts you need when the competition hands you an artifact instead of a question.

### Reading a WHOIS response

The protocol only defines how the exchange works: a text request to TCP port 43, a text reply, and the server closing the connection. [[src:rfc3912#2 Protocol Specification]] What the fields say (registrar, dates, registrant, name servers) is data that the service returned, not something the protocol vouches for: WHOIS lacks mechanisms for access control, integrity, and confidentiality. Record a WHOIS response as a lead and corroborate it before writing it up as fact. [[src:rfc3912#5 Security Considerations]]

The WHOIS protocol has no mechanism for indicating the character set in use. Garbled or question-mark characters in a reply are therefore a known interoperability problem, not evidence that the reply was altered. [[src:rfc3912#4 Internationalisation]]

If `whois` hangs from a locked-down network, check that TCP port 43 is allowed outbound. [[src:rfc3912#2 Protocol Specification]]

### Reading a dig-style answer

Each line of an answer is a resource record with a NAME, a TTL in seconds, a CLASS (IN is the Internet), a TYPE and RDATA. [[src:rfc1035#4.1.3 Resource record format]] [[src:rfc1035#3.2.4 CLASS values]]

- The **A** record gives the host address, which is what you add to a block list. [[src:rfc1035#3.4.1 A RDATA format]]
- **MX** records name mail hosts, and lower PREFERENCE values are preferred, so PREFERENCE 10 is tried before 20. [[src:rfc1035#3.3.9 MX RDATA format]]
- **NS** records name the hosts that should be authoritative for the zone, and **SOA** marks the start of the zone of authority. [[src:rfc1035#3.2.2 TYPE values]]
- **TXT** holds descriptive text whose meaning depends on the domain where it is found. [[src:rfc1035#3.3.14 TXT RDATA format]]
- A **CNAME** says the owner name is an alias and gives the canonical name. The address belongs to the canonical name, so follow the alias to the A record. [[src:rfc1035#3.3.1 CNAME RDATA format]]
- All TYPEs are valid QTYPEs, so asking for `NS`, `MX` or `SOA` is a valid question. The extra QTYPEs are AXFR (a transfer of an entire zone) and `*` (all records). [[src:rfc1035#3.2.3 QTYPE values]]

### What an open zone transfer exposes

An AXFR returns the zone's resource records as a bulk copy, framed by the zone's SOA record at the start and again at the end. [[src:rfc5936#2.2 AXFR Response]] The first message begins with the SOA and the last concludes with the same SOA, so seeing the SOA twice is normal.

A zone administrator can restrict AXFR, for example to keep the bulk version of the zone concealed or to prevent the servers from handling the load of serving AXFR. An implementation SHOULD provide means to restrict AXFR sessions to specific clients, including IP addresses and ranges, and a general-purpose implementation is RECOMMENDED to implement access controls based on TSIG and/or SIG(0). It SHOULD NOT default to "open to all". [[src:rfc5936#5 Authorization]] A restricted server answers an unauthorised requester with RCODE 5, Refused, which is the result a defender wants to see from outside hosts. [[src:rfc1035#4.1.1 Header section format]]

### IP reputation with a DNSBL

A DNS blocklist (DNSBL) lets a mail server check through a DNS query whether a sending host's IP address is blacklisted. A DNSBL is a software mechanism rather than a specific list or policy, and lists use a wide array of criteria for listing addresses. [[src:wiki-ip-reputation#DNSBL / Overview]]

To check a client such as 192.168.42.23 against dnsbl.example.net: [[src:wiki-ip-reputation#DNSBL / DNSBL queries]]

1. Reverse the order of the octets: 23.42.168.192.
2. Append the DNSBL's domain name: 23.42.168.192.dnsbl.example.net.
3. Look the name up as an "A" record. An address means the client is listed; "NXDOMAIN" means it is not.
4. Optionally, if listed, look up the name as a TXT record for the reason.

The same construction is in the RFC: the entry's name is created by reversing the order of the octets and appending the domain name of the DNSxL, so 192.0.2.99 on bad.example.com is 99.2.0.192.bad.example.com. [[src:rfc5782#2.1 IP Address DNSxL]] Applying it, 203.0.113.7 on bl.example.org is 7.113.0.203.bl.example.org.

Reading the answer: most DNSBLs return an address in 127.0.0.0/8, and 127.0.0.2 indicates a generic listing. [[src:wiki-ip-reputation#DNSBL / DNSBL queries]] The A record's contents MUST NOT be used as an IP address. The TXT record describes the reason an address is listed and is often used as the text of an SMTP error response, so a rejection message that quotes a reason usually comes from the TXT record. If an address is not listed, there MUST NOT be any records for it. [[src:rfc5782#2.1 IP Address DNSxL]]

Mail servers can block on a DNSBL listing, or feed the listing into a scoring system alongside other rules. [[src:wiki-ip-reputation#DNSBL / Usage]]

### Reverse DNS

A reverse DNS lookup uses PTR records to find the domain name associated with an IP address. Not all IP addresses have a reverse entry. [[src:wiki-ip-reputation#Reverse DNS / Overview]]

For IPv4, the four octets are written in reverse order followed by `.in-addr.arpa`: looking up 8.8.4.4 means querying the PTR record at 4.4.8.8.in-addr.arpa. If the A record for the resulting name points back to the original address, the name is said to be forward-confirmed. [[src:wiki-ip-reputation#Reverse DNS / IPv4 reverse resolution]] The RFC example is 10.2.0.52 at 52.0.2.10.IN-ADDR.ARPA. [[src:rfc1035#3.5 IN-ADDR.ARPA domain]]

Compared with a DNSBL lookup, reverse DNS uses the PTR record type and the special in-addr.arpa domain, while a DNSBL lookup uses the A record type and a forward domain. [[src:wiki-ip-reputation#DNSBL / DNSBL queries]]

Uses to remember when reading logs: checking whether a reverse name looks dynamic (owners of such addresses typically assign generic names such as "1-2-3-4-dynamic-ip.example.com", and some anti-spam filters assume mail from them is likely spam), and forward-confirmed reverse DNS, which shows a valid relationship between the owner of a domain name and the owner of the server and is strong enough to be used for whitelisting, because spammers and phishers usually cannot achieve forward validation. [[src:wiki-ip-reputation#Reverse DNS / Uses]]

### Reading ExifTool output

ExifTool reads metadata from the source file and prints it to the console, so whatever is embedded in a file travels with it. [[src:exiftool-docs#Overview]] By default descriptions are shown instead of tag names; `-s` shows the tag names, and `-TAG` extracts a named tag such as `-CreateDate`. [[src:exiftool-docs#Tag operations]] The tag names that carry position are GPSLatitude, GPSLongitude and GPSAltitude. [[src:exiftool-docs#Special features]]

A tag that is not printed is not in the file as it is now. Tags can be deleted (`-TAG=`, or `-All=` for all metadata), so absence of GPS tags does not tell you where a photo was taken. [[src:exiftool-docs#Tag operations]]

### Scrubbing before publishing

By default the original files are preserved with `_original` appended to their names. Verify that the new files are OK before erasing the originals, and do not publish the folder while `_original` copies, which still hold the old metadata, are in it. [[src:exiftool-docs#Overview]] `-delete_original` deletes the `_original` copies and prompts for confirmation unless a trailing `!` is used. [[src:exiftool-docs#Utilities]]

For PDF files, ExifTool's changes are reversible because the original information is never actually deleted from the file, so ExifTool alone may not be used to securely edit metadata in PDF files. [[src:exiftool-docs#Tag operations]]
