---
title: OSINT and Domain Investigation
summary: "Level: Intermediate. WHOIS (protocol and query format), DNS enumeration (resource record format, record types, QTYPEs, AXFR zone transfers and when they are refused), file metadata with ExifTool (reading, GPS, deleting, comparing), and indicators of compromise."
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

## Not covered in the current sources

IP reputation is not defined in the sources assigned to this lesson, so it is not taught here.
