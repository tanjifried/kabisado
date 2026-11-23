---
title: Setting up Wireshark
summary: Profiles, the pane layout and packet diagram, the delta time column, time display formats, coloring rules (the TCP SYN rule), filter buttons, display filters and adding or removing columns.
---

## Why setup matters

Wireshark looks daunting when you first open a trace file, so the presenter starts with a few setup tricks. Settings are personal: a friend of the presenter from Sharkfest often says "my way or the highway", meaning your configuration is good if it suits your own troubleshooting style, so nobody can call it wrong (the presenter paints SYN packets bright green, someone else might choose brown). [[src:wireshark-video#00:08]] [[src:wireshark-video#08:36]]

## Profiles

A **profile** is a set of configurations or settings. The current profile is shown in the **lower right-hand corner** of the window, and the start state is the `default` profile. [[src:wireshark-video#00:32]] [[src:wireshark-video#00:37]]

The presenter compares it to the memory buttons on a car seat: each driver presses a button and seat, wheel and mirrors adjust to them. In the same way, troubleshooting TCP might need one set of columns, coloring rules and filters, while VoIP, TLS or QUIC needs another. A profile saves **filter buttons, coloring and even dissectors** (not every profile needs every dissector). [[src:wireshark-video#00:46]] [[src:wireshark-video#01:15]] [[src:wireshark-video#01:37]]

If you stay on `default`, everything you change is saved to that profile. To make a new one, right-click the profile name in the lower right, create a new profile, name it (the presenter uses "Wireshark master class") and press OK. The new name then shows in the lower right. [[src:wireshark-video#01:54]] [[src:wireshark-video#02:01]] [[src:wireshark-video#02:21]]

| Step | Action |
|---|---|
| 1 | Right-click the profile name in the lower right |
| 2 | Choose to create a new profile |
| 3 | Type a name |
| 4 | Press OK |

[[src:wireshark-video#02:03]]

## First tweaks to the window

The default columns are frame number, time, source and destination address, protocol, length and info. Two quick fixes: the **magnifying glass** in the toolbar makes the text bigger, and the **column adjuster** (the little button at the right of the packet list) resizes the columns so nothing overlaps. [[src:wireshark-video#02:28]] [[src:wireshark-video#02:39]] [[src:wireshark-video#02:50]]

## Preferences and pane layout

**Preferences** is where you set up the layout, the columns, the buttons and some protocol customization. On Windows open the **Edit** menu and choose Preferences; on a Mac use **Wireshark > Preferences**. [[src:wireshark-video#03:26]] [[src:wireshark-video#03:41]] [[src:wireshark-video#03:49]]

Under **Layout** you choose how the packet list, packet details and packet bytes panes are arranged, for example all stacked on top of each other (which may suit a very large monitor) or side by side. When reading protocols you mostly look at header values on the left of the details pane, leaving white space on the right, so the presenter puts **packet bytes in the pane on the right** (pane 3). [[src:wireshark-video#03:56]] [[src:wireshark-video#03:59]] [[src:wireshark-video#04:07]] [[src:wireshark-video#05:46]]

## Packet diagram

In a recent Wireshark release (the presenter runs 3.4.x), any pane can be set to **packet diagram**. It shows the frame and packet layout of the selected packet. For packet 1, which is encapsulated as Ethernet, IP and TCP, the diagram shows the Ethernet framing (a **6-byte destination, a 6-byte source and an EtherType**) followed by the IP header fields. Right-click the diagram and choose **Show Field Values** to fill in the values from the packet itself. It is a good way to visualize a protocol's header structure. [[src:wireshark-video#04:16]] [[src:wireshark-video#04:26]] [[src:wireshark-video#04:42]] [[src:wireshark-video#05:03]] [[src:wireshark-video#05:13]] [[src:wireshark-video#05:22]]

## The delta time column

Every packet analyst should know how to add a **delta time column**. The **delta time** is the amount of time between displayed packets, which is very useful when troubleshooting. To add it manually: Preferences > Columns, press the plus button, name the column (the presenter uses "delta"), set the type to **Delta time displayed**, and drag it next to the time column. [[src:wireshark-video#05:57]] [[src:wireshark-video#06:06]] [[src:wireshark-video#06:11]] [[src:wireshark-video#06:17]] [[src:wireshark-video#06:26]] [[src:wireshark-video#06:37]]

| Step | Action |
|---|---|
| 1 | Open Preferences and go to Columns |
| 2 | Press the plus button |
| 3 | Name the column and set its type to Delta time displayed |
| 4 | Drag it next to the time column and press OK |

[[src:wireshark-video#06:11]]

## Time display format

The time column is adjustable. Go to **View > Time Display Format** to choose how it is shown: a running total (**seconds since beginning of capture**, the presenter's usual start), the **time of day**, year-month-day plus time of day, or **UTC time**. Time of day is taken from the analyst's own system clock, so if a client in New York sends a trace and it says 3:00 for them, it reads noon for the presenter. That is one reason to use UTC. [[src:wireshark-video#06:26]] [[src:wireshark-video#06:55]] [[src:wireshark-video#07:05]] [[src:wireshark-video#07:17]] [[src:wireshark-video#07:25]] [[src:wireshark-video#07:36]]

## Coloring rules

The **intelligent scroll bar** on the right of the packet list gives an overview of the trace. In this trace it is mostly beige and light blue because there are few TCP errors. **Black lines with red letters are TCP errors.** [[src:wireshark-video#07:53]] [[src:wireshark-video#08:06]] [[src:wireshark-video#08:11]]

Open **View > Coloring Rules** to see the standard rules that come with the default profile. The button at the top enables or disables coloring altogether, and some people delete the defaults or turn coloring off. The plus button adds a rule. [[src:wireshark-video#09:05]] [[src:wireshark-video#09:11]] [[src:wireshark-video#09:20]] [[src:wireshark-video#09:24]]

### The TCP SYN rule

The presenter creates a rule named `TCP SYN` with the filter:

```
tcp.flags.syn == 1
```

so that any packet with the SYN flag is colored, **both the SYN and the SYN/ACK**: the client trying to connect and the server's response. Then pick a background color (bright green here). [[src:wireshark-video#09:28]] [[src:wireshark-video#09:37]] [[src:wireshark-video#09:41]] [[src:wireshark-video#10:32]]

If you wanted only the SYN and not the SYN/ACK, you could instead match the whole flags field:

```
tcp.flags == 0x002
```

That colors only the SYN. The presenter prefers `tcp.flags.syn == 1`. [[src:wireshark-video#09:59]] [[src:wireshark-video#10:01]] [[src:wireshark-video#10:08]]

### Rule order and refreshing

Rules are applied in order. The presenter drags the SYN rule **below the Bad TCP rule**, so the first SYN is bright green but a retransmitted SYN follows the bad TCP rules (black and red) and still shows as an error. [[src:wireshark-video#10:49]] [[src:wireshark-video#10:55]] [[src:wireshark-video#11:01]] [[src:wireshark-video#11:10]]

After adding a rule, the first packet may still be white. A **refresh**, which the presenter calls "another pass", reruns the trace through the enabled rules so everything is colored correctly. The same approach works for other rules, such as the TLS handshake, FINs or resets. [[src:wireshark-video#11:21]] [[src:wireshark-video#11:28]] [[src:wireshark-video#11:42]]

## Display filters and filter buttons

You do not have to remember display filter syntax. Select a packet that has the field you want, expand the details pane (here TCP > Flags > Syn), right-click the field and choose **Prepare as Filter > Selected**. The display filter bar fills in with `tcp.flags.syn == 1`, and applying it shows just the two packets with the SYN bit set. [[src:wireshark-video#12:25]] [[src:wireshark-video#12:37]] [[src:wireshark-video#12:44]] [[src:wireshark-video#12:49]] [[src:wireshark-video#12:56]] [[src:wireshark-video#13:00]]

| Step | Action |
|---|---|
| 1 | Select a packet that has the field |
| 2 | Right-click the field in the details pane |
| 3 | Choose Prepare as Filter, then Selected |
| 4 | Apply the filter in the display filter bar |

[[src:wireshark-video#12:25]]

To save it, click the **plus button** at the right of the filter bar, give the **filter button** a label (`TCP SYN`) and the same filter, and press OK. The button then appears on the right of the bar, and one click shows only those packets. You can have many buttons for the things you look for most. Buttons are saved in the profile. [[src:wireshark-video#13:12]] [[src:wireshark-video#13:14]] [[src:wireshark-video#13:26]] [[src:wireshark-video#13:31]] [[src:wireshark-video#13:42]]

| Step | Action |
|---|---|
| 1 | Prepare and apply the filter |
| 2 | Click the plus button on the filter bar |
| 3 | Enter a label and the filter |
| 4 | Press OK, then click the new button when needed |

[[src:wireshark-video#13:12]]

## Adding and removing columns

Adding a column the long way is Preferences > Columns. The usual way is to **right-click a field in the details pane and choose Apply as Column**. [[src:wireshark-video#14:04]] [[src:wireshark-video#14:19]] [[src:wireshark-video#14:25]]

The presenter adds **TCP segment length** next to the default frame length. It shows how much data the packet actually carries in its payload, in bytes, which is often what the presenter is looking for. [[src:wireshark-video#14:30]] [[src:wireshark-video#14:36]] [[src:wireshark-video#14:44]]

To get rid of a column, right-click its header. Unchecking it hides it, or **Remove Column** removes it from the profile completely. The presenter removed the frame length column this way. [[src:wireshark-video#14:58]] [[src:wireshark-video#15:00]] [[src:wireshark-video#15:04]] [[src:wireshark-video#15:10]]

## Recap

The lesson covered screen layout (including swapping packet bytes for the header-values diagram), filter buttons, coloring rules, adding and removing columns, a custom delta time column and simple display filters. [[src:wireshark-video#15:19]] [[src:wireshark-video#15:26]] [[src:wireshark-video#15:33]]
