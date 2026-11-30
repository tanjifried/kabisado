# Wireshark User's Guide (selected chapters)

- Source: https://www.wireshark.org/docs/wsug_html_chunked/ChapterCapture.html
- Source: https://www.wireshark.org/docs/wsug_html_chunked/ChCapCaptureFilterSection.html
- Source: https://www.wireshark.org/docs/wsug_html_chunked/ChWorkDisplayFilterSection.html
- Source: https://www.wireshark.org/docs/wsug_html_chunked/ChAdvFollowStreamSection.html
- Accessed: 2026-11-30
- Licence or terms: GNU General Public License, version 2 (stated in the Wireshark User’s Guide)


## Capturing packets / Overview

Chapter 4. Capturing Live Network Data

Chapter 4. Capturing Live Network Data

Prev   Next

Chapter 4. Capturing Live Network Data

Table of Contents

4.1. Introduction

4.2. Prerequisites

4.3. Start Capturing

4.4. The “Capture” Section Of The Welcome Screen

4.5. The “Capture Options” Dialog Box

4.6. The “Manage Interfaces” Dialog Box

4.7. The “Compiled Filter Output” Dialog Box

4.8. Capture files and file modes

4.9. Link-layer header type

4.10. Filtering while capturing

4.10.1. Automatic Remote Traffic Filtering

4.11. While a Capture is running …​

4.11.1. Stop the running capture

4.11.2. Restart a running capture

## Capturing packets / 4.1. Introduction

Capturing live network data is one of the major features of Wireshark.

The Wireshark capture engine provides the following features:

-
Capture from different kinds of network hardware such as Ethernet or 802.11.

-
Simultaneously capture from multiple network interfaces.

-
Stop the capture on different triggers such as the amount of captured data,
elapsed time, or the number of packets.

-
Simultaneously show decoded packets while Wireshark is capturing.

-
Filter packets, reducing the amount of data to be captured. See
Section 4.10, “Filtering while capturing”.

-
Save packets in multiple files while doing a long-term capture, optionally
rotating through a fixed number of files (a “ringbuffer”). See
Section 4.8, “Capture files and file modes”.

The capture engine still lacks the following feature(s):

-
Stop capturing (or perform some other action) depending on the captured data.

Prev   Next

3.22. The Statusbar Home 4.2. Prerequisites

## Capture filters / Overview

4.10. Filtering while capturing

4.10. Filtering while capturing

Prev Chapter 4. Capturing Live Network Data Next

## Capture filters / 4.10. Filtering while capturing

Wireshark supports limiting the packet capture to packets that match a
capture filter. Wireshark capture filters are written in
libpcap filter language. Below is a brief overview of the libpcap filter
language’s syntax. Complete documentation can be found at
the pcap-filter man page. You can find
many Capture Filter examples at https://wiki.wireshark.org/CaptureFilters.

You enter the capture filter into the “Filter” field of the Wireshark
“Capture Options” dialog box, as shown in Figure 4.3, “The “Capture Options” input tab”.

A capture filter takes the form of a series of primitive expressions connected
by conjunctions (and/or) and optionally preceded by not:

[not] primitive [and|or [not] primitive ...]

An example is shown in Example 4.1, “A capture filter for telnet that captures traffic to and from a particular host”.

Example 4.1. A capture filter for telnet that captures traffic to and from a particular host

tcp port 23 and host 10.0.0.5

This example captures telnet traffic to and from the host 10.0.0.5, and shows
how to use two primitives and the and conjunction. Another example is shown
in Example 4.2, “Capturing all telnet traffic not from 10.0.0.5”, and shows how to capture all telnet traffic except that
from 10.0.0.5.

Example 4.2. Capturing all telnet traffic not from 10.0.0.5

tcp port 23 and not src host 10.0.0.5

A primitive is simply one of the following: [src|dst] host <host>

This primitive allows you to filter on a host IP address or name. You can
optionally precede the primitive with the keyword src|dst to specify that you
are only interested in source or destination addresses. If these are not
present, packets where the specified address appears as either the source or the
destination address will be selected.

ether [src|dst] host <ehost>

This primitive allows you to filter on Ethernet host addresses. You can
optionally include the keyword src|dst between the keywords ether and host
to specify that you are only interested in source or destination addresses. If
these are not present, packets where the specified address appears in either the
source or destination address will be selected.

gateway host <host>

This primitive allows you to filter on packets that used host as a gateway.
That is, where the Ethernet source or destination was host but neither the
source nor destination IP address was host.

[src|dst] net <net> [{mask <mask>}|{len <len>}]

This primitive allows you to filter on network numbers. You can optionally
precede this primitive with the keyword src|dst to specify that you are only
interested in a source or destination network. If neither of these are present,
packets will be selected that have the specified network in either the source or
destination address. In addition, you can specify either the netmask or the CIDR
prefix for the network if they are different from your own.

[tcp|udp] [src|dst] port <port>

This primitive allows you to filter on TCP and UDP port numbers. You can
optionally precede this primitive with the keywords src|dst and tcp|udp
which allow you to specify that you are only interested in source or destination
ports and TCP or UDP packets respectively. The keywords tcp|udp must appear
before src|dst.

If these are not specified, packets will be selected for both the TCP and UDP
protocols and when the specified address appears in either the source or
destination port field.

less|greater <length>

This primitive allows you to filter on packets whose length was less than or
equal to the specified length, or greater than or equal to the specified length,
respectively.

ip|ether proto <protocol>

This primitive allows you to filter on the specified protocol at either the
Ethernet layer or the IP layer.

ether|ip broadcast|multicast

This primitive allows you to filter on either Ethernet or IP broadcasts or
multicasts.

<expr> relop <expr>

This primitive allows you to create complex filter expressions that select bytes or ranges of bytes in packets.
Please see the pcap-filter man page at https://www.tcpdump.org/manpages/pcap-filter.7.html for more details.

## Capture filters / 4.10.1. Automatic Remote Traffic Filtering

If Wireshark is running remotely (using e.g., SSH, an exported X11 window, a
terminal server, …​), the remote content has to be transported over the
network, adding a lot of (usually unimportant) packets to the actually
interesting traffic.

To avoid this, Wireshark tries to figure out if it’s remotely connected (by
looking at some specific environment variables) and automatically creates a
capture filter that matches aspects of the connection.

The following environment variables are analyzed:

SSH_CONNECTION (ssh)

<remote IP> <remote port> <local IP> <local port>

SSH_CLIENT (ssh)

<remote IP> <remote port> <local port>

REMOTEHOST (tcsh, others?)

<remote name>

DISPLAY (x11)

[remote name]:<display num>

SESSIONNAME (terminal server)

<remote name>

On Windows it asks the operating system if it’s running in a Remote Desktop Services environment.

Prev Up Next

4.9. Link-layer header type Home 4.11. While a Capture is running …​

## Display filters / Overview

6.3. Filtering Packets While Viewing

6.3. Filtering Packets While Viewing

Prev Chapter 6. Working With Captured Packets Next

## Display filters / 6.3. Filtering Packets While Viewing

Wireshark has two filtering languages: capture filters and display filters.
Capture filters are used for filtering
when capturing packets and are discussed in Section 4.10, “Filtering while capturing”.
Display filters are used for filtering
which packets are displayed and are discussed below.
For more information about display filter syntax, see the
wireshark-filter(4) man page.

Display filters allow you to concentrate on the packets you are interested in
while hiding the currently uninteresting ones. They allow you to only display packets
based on:

-
Protocol

-
The presence of a field

-
The values of fields

-
A comparison between fields

-
…​ and a lot more!

To only display packets containing a particular protocol, type the protocol name
in the display filter toolbar of the Wireshark
window and press enter to apply the filter. Figure 6.8, “Filtering on the TCP protocol” shows an
example of what happens when you type tcp in the display filter toolbar.

Note

Protocol and field names are usually in lowercase.

Note

Don’t forget to press enter or click on the apply display filter button after entering the filter
expression.

Figure 6.8. Filtering on the TCP protocol

As you may have noticed, only packets containing the TCP protocol are now displayed,
so packets 1-10 are hidden and packet number 11
is the first packet displayed.

Note

When using a display filter, all packets remain in the capture file. The display
filter only changes the display of the capture file but not its content!

To remove the filter, click on the Clear button to the right of the
display filter field. All packets will become visible again.

Display filters can be very powerful and are discussed in further detail in
Section 6.4, “Building Display Filter Expressions”

It’s also possible to create display filters with the
Display Filter Expression dialog box. More information about
the Display Filter Expression dialog box is available in
Section 6.5, “The “Display Filter Expression” Dialog Box”.

Prev Up Next

6.2. Pop-up Menus Home 6.4. Building Display Filter Expressions

## Following streams / Overview

7.2. Following Protocol Streams

7.2. Following Protocol Streams

Prev Chapter 7. Advanced Topics Next

## Following streams / 7.2. Following Protocol Streams

It can be very helpful to see a protocol in the way that the application
layer sees it. Perhaps you are looking for passwords in a Telnet stream,
or you are trying to make sense of a data stream. Maybe you just need a
display filter to show only the packets in a TLS or SSL stream. If so,
Wireshark’s ability to follow protocol streams will be useful to you.

To filter to a particular stream,
select a packet in the packet list of the stream/connection you are
interested in and then select the menu item you want under Analyze → Follow
(or in the context menu in the packet list). Wireshark will set an
appropriate display filter and display a dialog box with the data from the
stream laid out, as shown in Figure 7.1, “The “Follow TCP Stream” dialog box”.

Tip

Following a protocol stream applies a display filter which selects all
the packets in the current stream. Some people open the “Follow TCP
Stream” dialog and immediately close it as a quick way to isolate a
particular stream. Closing the dialog with the “Back” button will reset
the display filter if this behavior is not desired.

Wireshark supports following the streams of many different protocols, including
TCP, UDP, DCCP, TLS, HTTP, HTTP/2, QUIC, WebSocket, SIP, and USB CDC.
The dialog for following TCP streams is covered in detail here;
most other supported protocols will show dialogs which are very similar.

Note

If the type of stream you wish to follow is disabled or missing from the menu,
Wireshark did not find the respective protocol in the currently selected packet.

Tip

To follow TLS or SSL streams, see the wiki page on
TLS for instructions
on providing TLS keys.

Figure 7.1. The “Follow TCP Stream” dialog box

The stream content is displayed in the same sequence as it appeared on the
network. Non-printable characters are replaced by dots.
Traffic from the client to the server is colored red, while traffic
from the server to the client is
colored blue. These colors are defined by the active theme, which you can
select by opening Edit → Preferences and choosing a theme under
Appearance → Theme.

The stream content won’t be updated while doing a live capture. To get the
latest content you’ll have to reopen the dialog.

You can choose from the following actions:

Help

Show this help.

Filter out this stream

Apply a display filter removing the current
stream data from the display.

Print

Print the stream data in the currently selected format.

Save as…​

Save the stream data in the currently selected format.

Back

Close this dialog box and restore the previous display filter.

Close

Close this dialog box, leaving the current display filter in
effect.

By default, Wireshark displays both client and server data. You can select the
Entire conversation to switch between both, client to server, or
server to client data.

You can choose to view the data in one of the following formats:

ASCII

In this view you see the data from each direction in ASCII.
Obviously best for ASCII based protocols, e.g., HTTP.

C Arrays

This allows you to import the stream data into your own C
program.

EBCDIC

For the big-iron freaks out there.

HEX Dump

This allows you to see all the data. This will require a lot of
screen space and is best used with binary protocols.

UTF-8

Like ASCII, but decode the data as UTF-8.

UTF-16

Like ASCII, but decode the data as UTF-16.

YAML

This allows you to load the stream as YAML.

The YAML output is divided into 2 main sections:

-
The peers section where for each peer you found the peer index, the host address and the port number.

-
The packets section where for each packet you found the packet number in the original capture, the peer index,
the packet index for this peer, the timestamp in seconds and the data in base64 encoding.

Example 7.1. Follow Stream YAML output

peers:
 - peer: 0
 host: 127.0.0.1
 port: 54048
 - peer: 1
 host: 127.0.10.1
 port: 5000
packets:
 - packet: 1
 peer: 0
 index: 0
 timestamp: 1599485409.693955274
 data: !!binary |
 aGVsbG8K
 - packet: 3
 peer: 1
 index: 0
 timestamp: 1599485423.885866692
 data: !!binary |
 Ym9uam91cgo=

The same example but in old YAML format (before version 3.5):

# Packet 1
peer0_0: !!binary |
 aGVsbG8K
# Packet 3
peer1_0: !!binary |
 Ym9uam91cgo=

How the old format data can be found in the new format:

New YAML formatOld YAML format

...
packets:
 - packet: AAA
 peer: BBB
 index: CCC
 data: !!binary |
 DDD

# Packet AAA
peerBBB_CCC !!binary |
 DDD

AAA: packet number in the original capture
BBB: peer index
CCC: packet index for this peer
DDD: data in base64 encoding

Raw

This allows you to load the unaltered stream data into a different
program for further examination. The display will show the data as strings
of hex characters with each frame on a separate line, but “Save As”
will result in a binary file without any added line separators.

You can optionally show the delta time each time the direction changes (turns) or for every packet or event.

You can switch between streams using the “Stream” selector.

You can search for text by entering it in the “Find” entry box and
pressing Find Next.

Figure 7.2. The “Follow HTTP/2 Stream” dialog box

The HTTP/2 Stream dialog is similar to the "Follow TCP Stream" dialog, except
for an additional "Substream" dialog field. HTTP/2 Streams are identified by
a HTTP/2 Stream Index (field name http2.streamid) which are unique within a
TCP connection. The “Stream” selector determines the TCP connection whereas the
“Substream” selector is used to pick the HTTP/2 Stream ID.

The QUIC protocol is similar, the first number selects the QUIC connection number
while the "Substream" field selects the QUIC Stream ID.

Figure 7.3. The “Follow SIP Call” dialog box

The SIP call is shown with same dialog, just filter is based on sip.Call-ID
field. Count of streams is fixed to 0 and the field is disabled.

Prev Up Next

Chapter 7. Advanced Topics Home 7.3. Show Packet Bytes
