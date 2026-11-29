# Wikipedia: Indicator of compromise

- Source: https://en.wikipedia.org/wiki/Indicator_of_compromise
- Accessed: 2026-11-30
- Licence or terms: CC BY-SA 4.0


## Overview

Indicator of compromise - Wikipedia

Jump to content

From Wikipedia, the free encyclopedia

Indication of a computer intrusion

In cybersecurity and computer forensics, an indicator of compromise (IoC) is a technical artifact or observable event on a computer network or system that suggests a cyberattack is imminent or in progress, or that a compromise may already have occurred.[1]

## Types of indicators

[edit]

Common IoCs include virus signatures, suspicious IP addresses, checksums or hashes of malware files, and malicious URLs or domain names associated with botnet command-and-control servers. The subject line of a malicious email message can also serve as an indicator.[1] RFC 9424 lists further examples tied to internet protocols, which become indicators when linked to malicious activity. These include Server Name Indication values and certificate details in TLS traffic, as well as code-signing certificates in binaries. Attack tools such as Mimikatz can also serve as indicators through their code structure and execution characteristics, as can attack techniques such as Kerberos "Golden Tickets" that leave traces in network traffic or system artefacts.[2] Once IoCs are identified through incident response or forensic analysis, they can be used for early detection of future attacks with intrusion detection systems and antivirus software.

Indicator types are sometimes arranged in a "Pyramid of Pain", ranked by how much difficulty an attacker faces in altering the behaviour that generates each one. File hash values form the base, followed by IP addresses, domain names, network and host artefacts, and tools, with tactics, techniques and procedures (TTPs) at the top. Hashes are exact and simple to deploy but can be defeated with trivial changes such as recompiling code, whereas TTPs take defenders considerable effort to identify but are central to an attacker's methods and costly for them to change.[2]

## Uses

[edit]

According to RFC 9424, IoCs are used across several layers of defence. Firewalls, intrusion detection systems and intrusion prevention systems use them to identify and block threats on networks. Antivirus and endpoint detection and response products distribute them to the endpoints they protect. SIEM platforms compare them with logs gathered from network, endpoint and application sources. Defenders can also check newly acquired indicators against historical data, such as logged DNS queries or the hashes of email attachments, to uncover past compromises. The document describes IoCs as inexpensive and easy to deploy, which makes them useful to smaller organisations without large security teams. A single indicator shared through established channels can protect many organisations at once.[2]

NIST Special Publication 800-150 lists further uses. These include searching for matching records during an incident investigation, giving extra information to security operations center analysts, educating staff about threats and spotting trends that suggest security controls need to change. How an organisation uses an indicator depends heavily on how far it trusts the source. Indicators from a trusted source may be deployed straight away, while those from an untrusted one may need independent validation or testing first. Tolerance for disruption also matters. Some organisations accept occasionally blocking benign activity, whereas others that put service availability first may only monitor possibly malicious activity.[1]

RFC 9424 also highlights network-level indicators, such as domain names and IP addresses, as one layer of a defence-in-depth approach that combines network and endpoint defences. Endpoint security products cannot always be kept up to date. In some environments they cannot be installed at all. Network indicators can instead be enforced centrally at choke points such as proxies and gateways, giving broad coverage without updating every endpoint. This makes them suited to settings where endpoint security cannot be ensured, such as bring your own device arrangements, Internet of things devices and legacy systems. They can also reveal an attack in network traffic coming from a compromised endpoint even when the compromise itself goes unnoticed.[2]

## Automation and sharing

[edit]

Several standards and initiatives aim to automate IoC processing and sharing:

- The Incident Object Description Exchange Format (IODEF) standardizes how incident information is described and exchanged.[3] Its second version was published as RFC 7970 in November 2016 and is one of the formats RFC 9424 names for packaging indicators for sharing.[2]

- Structured Threat Information Expression (STIX) is used to represent cyber threat information.[4]

- OpenIOC is another standardized format in which large numbers of IoCs can be packaged together for sharing.[2]

- The MISP core format, associated with the Malware Information Sharing Platform (MISP), is a further standardized format for packaging indicators. Indicators can also be distributed through MISP itself.[2]

- Structured feeds implementing Trusted Automated Exchange of Intelligence Information (TAXII) can distribute indicators packaged in these formats.[2]

RFC 9424 regards automating the ingestion, processing, assessment and deployment of indicators as essential for handling them at scale. Manual processing and searching, it says, works only for small volumes or occasional cases. Automation also makes it easier to correlate detections across different log sources, times and locations. It can reduce confidence in an indicator gradually as the indicator becomes less specific, whereas manual approaches usually just include or exclude it.[2] NIST Special Publication 800-150, published in 2016, described the extraction of indicators as still largely manual and saw clear incentives to automate it. Automation, it says, lets analysts focus on interpreting information rather than on routine data manipulation.[1] The publication favours standard data formats for time-critical exchanges, such as setting up a firewall automatically to block certain traffic, because they reduce the need for human assistance. Unstructured formats such as text documents or email, it says, suit high-level threat reports meant for people rather than machines. It also cautions that adopting particular formats and protocols can demand significant time and resources. The value of that investment can be much reduced if sharing partners require different formats.[1]

Known indicators are often exchanged within the cybersecurity industry, commonly using the Traffic Light Protocol (TLP) to indicate how information may be shared.[5] RFC 9424 describes the labels as ranging from TLP:CLEAR, under which recipients may share with anyone, through TLP:GREEN (within the sharing community) and the two TLP:AMBER labels (within the recipient's organisation, sometimes extended to its clients), to TLP:RED, which bars sharing beyond the original exchange.[2]
Other frameworks and standards are also used to support secure information sharing.[6][7][8][9][10][11]

NIST Special Publication 800-150 notes that shared indicators can themselves be sensitive. Some, such as file hashes, network port numbers and registry key values, contain little or no personally identifiable information. Network indicators tend to be more sensitive in aggregate, because the relationships between network entities they reveal may allow others to infer users' identities or the security tools an organisation relies on. Before network indicators are shared, the publication recommends anonymising or sanitising any that contain the IP or MAC addresses of target systems, or that could reveal the structure of internal networks.[1]

NIST Special Publication 800-150 also recommends that organisations producing indicators attach metadata giving context for each one, such as how it should be used and interpreted and how it relates to other indicators. This metadata may also record sensitivity markings and provenance, for example the tool used to collect the data and who collected it. Producers should be able to publish and update indicators along with their metadata. They should also be able to retract submissions that prove incorrect or were shared by mistake. The publication further recommends a feedback channel through which sharing partners can report errors, suggest improvements or ask for more information. It regards such feedback as important to the quality of indicators circulating in a community.[1]

## Indicator lifecycle

[edit]

RFC 9424, an informational document published by the Internet Engineering Task Force in 2023, describes a lifecycle in which indicators are discovered, assessed, shared and deployed. Indicators are found by manual investigation or automated analysis, either by extracting them from logs that record protocol traffic, code execution or system activity, or by analysing attacker tools and behaviour. Defenders weigh each indicator according to its source, freshness, confidence level and the threat it is linked to; an indicator passed on without context, such as the threat actor behind it or its role in an attack, is of little use for network defence. When a deployed indicator is detected, typical responses are logging the event, raising an alert or blocking the activity. Indicators that are no longer relevant, for example because the attacker has changed tactics or a defender has remediated the threat, are retired to reduce false positives.[2]

NIST Special Publication 800-150 describes ideal indicators as timely, relevant, accurate, specific and actionable. A timely indicator reaches recipients quickly enough to leave them time to prepare a response. A relevant one applies to the recipient's operating environment and the threats it faces. Accurate indicators are correct, complete and unambiguous. Specific indicators describe observable events clearly enough to detect threats while limiting false positives and false negatives. Actionable ones come with enough information and context for the recipient to work out a suitable response. The publication notes that in practice an indicator may show only some of these qualities.[1]

NIST Special Publication 800-150 describes the consumption of indicators from external feeds as a process that often involves several steps. Recipients first check the integrity and provenance of the content, for example through digital signatures or cryptographic hashes. They then decrypt and decompress it where needed. Next they extract the indicators that interest them and prioritise them by factors such as relative importance and the perceived value of the source. Reviewing each indicator's metadata shows its security designation and handling requirements. The publication encourages automating these steps where feasible so that indicators become available sooner with less manual effort. It adds that recipients should still prioritise and categorise indicators that arrive informally, such as by email.[1]

## Limitations

[edit]

RFC 9424 notes that every type of indicator involves a trade-off between the risk of false positives and the risk of missing attacks. Indicators that are cheap for an attacker to change are described as "fragile". For example, hashes of phishing attachments are often altered from one campaign to the next. More specific indicators tend to be more fragile. Broader ones, such as tool fingerprints or some network artefacts, last longer but are more likely to match benign software as well, and combining several low-specificity indicators can raise confidence in a detection. Precision also depends on context. An IP address assigned by a cloud-hosting provider, or one belonging to a legitimate web server the attacker has compromised, is a weaker indicator than one tied to infrastructure the attacker owns. Wider use of cloud services, proxies, VPNs and carrier-grade NAT is also making IP addresses less specific. The document further observes that sharers sometimes strip context from indicators because of privacy concerns, which can greatly reduce their usefulness to recipients.[2]

## Examples

[edit]

RFC 9424 gives several examples of indicators in use. In one, investigations by the UK's National Cyber Security Centre (NCSC) working with industry produced a set of indicators linked to the intrusion set known as APT33. The set comprised 9 hashes and email subject lines, 5 IP addresses and 7 domain names. It was shared with public and private sector organisations so that network defenders could look for the indicators in their own networks and block them to prevent future attacks. A joint advisory issued in November 2021 by the Federal Bureau of Investigation, the Cybersecurity and Infrastructure Security Agency, the Australian Cyber Security Centre and the NCSC shared further indicators for the group, including 8 hashes of malicious executables and 3 IP addresses.[2]

Another case study in the document concerns Cobalt Strike, a commercial attack framework built for penetration testing. Its network traffic can easily be reshaped to blend in with legitimate traffic. Even so, defenders have developed ways to fingerprint Cobalt Strike command-and-control servers from how they respond to particular requests. This lets them identify the servers, download their beacon configurations and extract the associated IP addresses and domain names as indicators. The authors report that these indicators must be refreshed regularly because they are easy to change. In their experience of protecting public sector organisations, though, the indicators have been effective in disrupting threat actors who use Cobalt Strike. They can also be checked against historical data for signs of past compromise.[2]

The document also cites the NCSC's Protective DNS service, a free DNS filtering service for UK public sector organisations, as an example of network-level indicators adding a layer of defence. Malicious domains can be added to the service straight away, protecting the more than 925 public sector bodies that use it. In 2021 it blocked more than 160 million of the 602 billion DNS queries made by the organisations signed up to it.[2]

## See also

[edit]

- Mandiant

- Malware

- Malware Information Sharing Platform

## References

[edit]

- 1 2 3 4 5 6 7 8 9 Johnson, Chris; Badger, Lee; Waltermire, David; Snyder, Julie; Skorupka, Clem (October 2016). Guide to Cyber Threat Information Sharing (PDF) (Report). National Institute of Standards and Technology. doi:10.6028/NIST.SP.800-150. NIST Special Publication 800-150. Retrieved 18 October 2026.

- 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 Paine, Kirsty; Whitehouse, Ollie; Sellwood, James; Shaw, Andrew (August 2023). "RFC 9424: Indicators of Compromise (IoCs) and Their Role in Attack Defence". Internet Engineering Task Force. Retrieved 18 October 2026.

- ↑ "The Incident Object Description Exchange Format". IETF. December 2007. Retrieved 5 June 2019.

- ↑ "Introduction to STIX". OASIS. Retrieved 5 June 2019.

- ↑ "FIRST announces Traffic Light Protocol (TLP) version 1.0". Forum of Incident Response and Security Teams. Retrieved 31 December 2019.

- ↑ Luiijf, Eric; Kernkamp, Allard (March 2015). "Sharing Cyber Security Information" (PDF). Toegepast Natuurwetenschappelijk Onderzoek. Retrieved 31 December 2019.

- ↑ Stikvoort, Don (11 November 2009). "ISTLP – Information Sharing Traffic Light Protocol" (PDF). National Infrastructure Security Co-ordination Centre. Archived from the original (PDF) on 25 October 2016. Retrieved 31 December 2019.

- ↑ "Development of Policies for Protection of Critical Information Infrastructures" (PDF). Organisation for Economic Co-operation and Development. Retrieved 31 December 2019.

- ↑ "ISO/IEC 27010:2015". International Organization for Standardization / International Electrotechnical Commission. November 2015. Retrieved 31 December 2019.

- ↑ "Traffic Light Protocol (TLP) Definitions and Usage". United States Department of Homeland Security. Retrieved 31 December 2019.

- ↑ "Traffic Light Protocol". Centre for Critical Infrastructure Protection. Archived from the original on 5 February 2013. Retrieved 31 December 2019.

Retrieved from "https://en.wikipedia.org/w/index.php?title=Indicator_of_compromise&oldid=1384040528"

Categories:

- Computer forensics

- Indicators

Hidden categories:

- Articles with short description

- Short description is different from Wikidata

Indicator of compromise

Add topic
