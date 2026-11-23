---
title: The OSI model
summary: The Open Systems Interconnection reference model, its seven layers from physical to application (names, numbers, nicknames, devices and protocols at each), real-world examples for every layer, and a Wireshark decode of one HTTPS frame mapped onto the layers.
---

## What the OSI model is

The OSI model is the Open Systems Interconnection reference model. IT people use it to describe the process that data follows as it traverses a network. [[src:osi-video#00:09]]

It is only a broad overview of how data moves through our systems, not a detailed description of that data. [[src:osi-video#00:17]]

It is not the OSI protocol suite. Most protocols in use today are based on TCP/IP, but the OSI model can be applied to many different protocols and works well with the TCP/IP protocols. [[src:osi-video#00:34]]

Many different protocols can operate at a single layer, so any one layer may hold tens or even hundreds of them. [[src:osi-video#00:49]]

## A common language

Knowing the model lets IT people talk in a way everyone understands, whether they work inside the same company or at a different organization. Saying "OSI layer 7" or "OSI layer 4" tells everyone what is meant and how it affects the operation of the network. [[src:osi-video#01:04]]

## The seven layers and a mnemonic

Counting from the top (layer 7) down to the bottom (layer 1): [[src:osi-video#01:28]]

| Layer | Name |
|---|---|
| 7 | Application |
| 6 | Presentation |
| 5 | Session |
| 4 | Transport |
| 3 | Network |
| 2 | Data link |
| 1 | Physical |

Many mnemonics exist. Taking the first letter of each layer from the top gives the phrase the presenter uses: **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing (Application, Presentation, Session, Transport, Network, Data link, Physical). [[src:osi-video#01:53]] [[src:osi-video#02:00]]

## Layer 1: Physical

Layer 1 is the physical layer, because it describes the physical signals sent through the cables and fibers of the network. There are not many protocols here, since the job is just getting a signal from one part of the network to another. [[src:osi-video#02:16]]

A "physical layer problem" means a layer 1 problem: a bad cable, a bad fiber, or interference on a wireless network. [[src:osi-video#02:38]]

Layer 1 troubleshooting is mostly running loopback tests, testing cables and fibers, and checking adapter cards and other devices to confirm a signal really gets across. [[src:osi-video#02:57]] [[src:osi-video#03:06]]

## Layer 2: Data link

Layer 2 is the data link layer, the fundamental layer for communication between two devices on the network. [[src:osi-video#03:13]]

It is often called the **MAC address layer**, because the data link control (DLC) layer is commonly associated with the network cards in our devices, usually Ethernet or wireless adapters. The physical address of that device is the data link control address, or MAC address. [[src:osi-video#03:22]]

Here MAC does not mean an operating system. It stands for **Media Access Control**, the hardware address of that adapter card. [[src:osi-video#03:45]]

Switches decide where to forward traffic from the destination MAC address, so layer 2 is also called the **switching layer**. A MAC address problem, a switch that cannot operate, or anything else tied to this hardware address is a layer 2 issue. [[src:osi-video#04:01]]

## Layer 3: Network

Layer 3 is the network layer, often called the **routing layer**. Routers use it to decide how to forward traffic, and they look specifically at the destination IP address to work out the next hop. [[src:osi-video#04:25]]

This is also the layer where a frame can be fragmented into smaller pieces when it must cross a network that needs smaller frames than the local one, and the pieces are put back together on the other side. [[src:osi-video#04:48]]

**Correction:** the presenter says "frames", but IP fragmentation cuts up IP packets, not Ethernet frames.

A problem with IP addressing, subnet masks, anything related to an IP address, or routing is probably a layer 3 problem. [[src:osi-video#05:07]]

## Layer 4: Transport

Layer 4 is the transport layer, which moves information from one device to another. The presenter also calls it the **post office layer**, because it is responsible for getting the "letter" from one side of the network to the other. [[src:osi-video#05:19]]

The protocols that operate here are **TCP** (Transmission Control Protocol) and **UDP** (User Datagram Protocol). Both are commonly responsible for getting everything inside our IP packets from one device to the other. [[src:osi-video#05:39]]

In many cases this means taking a large amount of data, splitting it into smaller pieces to cross the network, and putting the pieces back together on the other side. [[src:osi-video#06:00]]

## Layer 5: Session

Before information is sent, a session may need to be created so the receiving device can accept the data. Layer 5 is the session layer, and it provides communication management between point A and point B. [[src:osi-video#06:14]]

Starting a session, stopping it, or restarting it is associated with layer 5. If an application uses some kind of control protocol, or information is tunneled inside existing data, it is probably using layer 5. [[src:osi-video#06:28]] [[src:osi-video#06:37]]

## Layer 6: Presentation

Layer 6 puts the data into a format that we will eventually see with our eyes. It covers character encoding and application encryption and decryption, and it is often combined with, and discussed alongside, the application layer at layer 7. [[src:osi-video#06:46]]

The presentation layer is the one commonly working just before the data appears on our screen. [[src:osi-video#07:08]]

## Layer 7: Application

Layer 7 is the top layer, the application layer. It is the layer we see on screen: any time we interact with an application, we are operating at layer 7. [[src:osi-video#07:16]]

Common layer 7 protocols include HTTP, HTTPS, FTP, DNS and POP3, plus thousands of other application protocols. [[src:osi-video#07:29]]

## Real-world examples for each layer

| Layer | What belongs there |
|---|---|
| 1 Physical | cables, fiber-optic connections, the signal crossing them, a wireless network [[src:osi-video#07:52]] |
| 2 Data link | Ethernet frames, MAC addresses, and extended unique identifiers (EUI), such as EUI-48 and EUI-64 addresses; the switching process [[src:osi-video#08:05]] [[src:osi-video#08:22]] |
| 3 Network | IP addresses, subnet masks, and the way routers forward traffic [[src:osi-video#08:31]] |
| 4 Transport | TCP ports and UDP ports [[src:osi-video#08:43]] |
| 5 Session | control protocols that start and end sessions, and protocols that tunnel traffic [[src:osi-video#08:52]] |
| 6 Presentation | encryption of application data, for example SSL or TLS on a website connection [[src:osi-video#09:01]] [[src:osi-video#09:09]] |
| 7 Application | the application itself, anything seen on screen, and messages from the application [[src:osi-video#09:22]] |

**Correction:** the presenter names SSL or TLS together. SSL is the old, deprecated predecessor; modern web connections use TLS.

## Decoding a capture in Wireshark

To see the layers for real, capture data on the network and open it in Wireshark. The presenter's protocol decode has three windows showing different views of the same data. [[src:osi-video#09:37]] [[src:osi-video#09:51]]

- The **top** window is a frame-by-frame breakdown (the presenter highlights frame 88).
- The **middle** window gives the detail of what is inside that one frame.
- The **bottom** window shows the data itself in hexadecimal and ASCII. [[src:osi-video#09:54]] [[src:osi-video#10:12]]

The middle window for frame 88 has five lines, where the decode separates the individual protocols inside the single Ethernet frame. [[src:osi-video#10:19]] [[src:osi-video#10:30]]

1. **Frame 88**: 2005 bytes on the wire and 2005 bytes captured by Wireshark. This line best matches layer 1, the physical layer. [[src:osi-video#10:39]] [[src:osi-video#10:48]]
2. **Ethernet II**: the source and destination MAC addresses. Everything on this line is layer 2, the data link layer. [[src:osi-video#10:56]]
3. **Internet Protocol (IP)**: the source and destination IP addresses, with a DNS resolution shown for the address. IP sits squarely at layer 3, the network layer. [[src:osi-video#11:14]] [[src:osi-video#11:24]] [[src:osi-video#11:30]]
4. **TCP**: the source and destination TCP port numbers, which is layer 4, the transport layer. Because the destination port is 443, Wireshark has already filled in that the traffic is HTTPS over an encrypted channel. [[src:osi-video#12:00]] [[src:osi-video#12:05]]
5. **Secure Sockets Layer**: effectively encapsulates the top three layers, so SSL and everything beneath it refers to layer 5 (session), layer 6 (presentation) and layer 7 (application). [[src:osi-video#12:14]] [[src:osi-video#12:19]]

### The whole decode by layer

| Layer | What the decode showed |
|---|---|
| 1 Physical | electrical signals |
| 2 Data link | Ethernet frame information |
| 3 Network | IP addresses |
| 4 Transport | TCP encapsulation with TCP port numbers |
| 5 Session | linked the presentation information to the transport |
| 6 Presentation | SSL or TLS encryption and decryption |
| 7 Application | the Google Mail front end, sending and receiving email at mail.google.com |

[[src:osi-video#12:32]] [[src:osi-video#13:02]] [[src:osi-video#13:09]]

This very broad model fits practically any communication on the network, so IT professionals can say "a layer 1 physical problem" or "a layer 7 application problem" and everyone knows exactly what is meant. [[src:osi-video#13:16]] [[src:osi-video#13:29]]
