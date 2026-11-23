---
title: IP addresses, subnet masks and gateways
summary: What an IP address is, how to find yours (ipconfig, ifconfig), octets, the subnet mask and the 255 shortcut, network and host portions, the default gateway and DHCP, and the reserved network, broadcast and router addresses that decide how many hosts a network can use.
---

## What an IP address is for

An IP (Internet Protocol) address works like a phone number for a device. People text each other with phone numbers; devices talk to each other with IP addresses. Without one, a device cannot communicate, and it cannot connect to the internet either. The presenter's examples include phones, watches, light bulbs and ovens. [[src:ip-video#00:03]] [[src:ip-video#01:39]]

Any device that wants to talk to another device needs an IP address. Even the device playing a YouTube video has one, because it is talking to YouTube and YouTube is talking back. [[src:ip-video#02:12]]

IP addressing and subnetting are a required skill across IT: networking, ethical hacking, security and cloud work all involve them. [[src:ip-video#00:41]]

## Finding your IP address

| Device | How to find it |
|---|---|
| Windows | Open `cmd` (Command Prompt) and run `ipconfig` |
| Mac or Linux | Open Terminal and run `ifconfig` |
| Phone or other device | Settings, then Wi-Fi info, then the network interface details |

[[src:ip-video#02:29]]

In the Windows output the address appears on a line labelled **IPv4 address**. The presenter says to ignore the "v4" for now. [[src:ip-video#02:57]]

```
ipconfig      (Windows, in cmd)
ifconfig      (Mac and Linux, in Terminal)
```

[[src:ip-video#02:38]]

## What an address looks like

An IP address is a group of numbers separated by three dots, for example `192.168.1.37`. Each number can be anything from 0 to 255, so `10.3.2.1` and `1.2.3.4` are both possible addresses. [[src:ip-video#03:06]] [[src:ip-video#04:37]]

Beside the IP address, the output also shows two companions: the **subnet mask** (called **netmask** on Mac and Linux) and the **default gateway** (also called the **default router**, or just **router**). [[src:ip-video#03:19]]

## How a device gets its address: the router and DHCP

At home and at work, a router hands out addresses. Every time a device connects to the network, the router assigns it an IP address. The mechanism that makes this work is **DHCP**. The presenter's takeaway: the router gives your devices their IP addresses. [[src:ip-video#04:05]] [[src:ip-video#04:15]]

Most home networks start with `192.168.1` because the router decided it, and it tells devices so through the subnet mask. [[src:ip-video#04:51]] [[src:ip-video#05:04]]

## Octets and the subnet mask

The subnet mask looks like an IP address: four numbers separated by three dots, such as `255.255.255.0`. Its numbers line up with the IP address one to one: first with first, second with second, and so on. Each of the four dot-separated sections is called an **octet**. The presenter promises to explain the name later. [[src:ip-video#05:27]] [[src:ip-video#05:44]]

The subnet mask tells every device what the IP addresses in the network start with. [[src:ip-video#14:39]]

## The 255 shortcut

The shortcut: when an octet of the subnet mask is **255**, the matching octet of the IP address is locked and always stays the same on that network. A **0** in the mask means that octet can change, and it can be any value from 0 to 255 depending on the device. [[src:ip-video#05:40]] [[src:ip-video#06:47]]

With a mask of `255.255.255.0`, the first three octets of the address (`192.168.1`) are locked, so every device on the network has an address starting `192.168.1`. Only the last octet differs from device to device. [[src:ip-video#06:10]] [[src:ip-video#06:32]]

Worked example, mask `255.255.255.0`, device address `192.168.1.37`:

```
IP address   192 . 168 . 1   . 37
subnet mask  255 . 255 . 255 . 0
             locked (stays 192.168.1)   free (changes per device)
```

[[src:ip-video#06:47]]

## Network portion and host portion

The part of the address that stays the same is the **network portion**. The part that changes depending on which device it is assigned to is the **host portion**. In networking, any device on a network (a phone, a watch, a laptop) is called a **host**. [[src:ip-video#06:58]] [[src:ip-video#07:04]] [[src:ip-video#07:08]]

| Address `192.168.1.37`, mask `255.255.255.0` | Value |
|---|---|
| Network portion | `192.168.1` |
| Host portion | `37` |

[[src:ip-video#06:58]]

To split any address on this kind of network, line the mask up under it. Every octet with 255 is network portion, and the octet with 0 is host portion.

```
IP address   10 . 20 . 30 . 40
subnet mask  255 . 255 . 255 . 0
network portion: 10.20.30      host portion: 40
```

[[src:ip-video#06:47]]

## The street analogy

Think of an IP address as a home address. The street is the **network portion**; the house number is the **host portion**. On Privet Drive, a house at number 4 and a neighbour at number 6 share the street and differ only in number. [[src:ip-video#07:32]] [[src:ip-video#08:04]] [[src:ip-video#08:55]]

Sending something to a neighbour on the same street needs no delivery service: just walk over and hand it over. Devices do the same: a phone sharing a picture with a computer sees the same network portion (`192.168.1`) and sends it directly. [[src:ip-video#08:36]] [[src:ip-video#09:12]]

If the recipient is on another street, you need help from a delivery company. [[src:ip-video#09:35]]

## The default gateway

A device whose target is on a different network (for example `netflix.com`) is not in the same "neighborhood", so it asks for help. That helper is the **default gateway**, also called the **default router** or just **router**. The default gateway knows how to reach the other network and takes it from there. [[src:ip-video#09:55]] [[src:ip-video#10:08]]

The default gateway is the same router that hands out the IP addresses. [[src:ip-video#10:36]]

The decision process a device follows:

1. Look at its own IP address and the subnet mask.
2. Work out its own network (for example `192.168.1`).
3. Notice the destination is not on that network.
4. Send the traffic to the default gateway.
5. The default gateway forwards it toward the destination.

Whenever a device wants to talk to something outside its network, it must go through its router, the default gateway. [[src:ip-video#10:16]] [[src:ip-video#10:28]] [[src:ip-video#10:54]]

## How many addresses can you use?

With the mask `255.255.255.0`, the last octet can be 0 to 255, which gives **256** addresses in total including 0. But not all of them can be given to devices. [[src:ip-video#11:46]] [[src:ip-video#12:03]]

Two addresses are always reserved:

| Reserved address | Example | Meaning |
|---|---|---|
| **Network address** | `192.168.1.0` | The first address in the network |
| **Broadcast address** | `192.168.1.255` | The last address in the network. Anything sent to it is delivered to everyone on the network |

[[src:ip-video#12:23]] [[src:ip-video#12:41]] [[src:ip-video#12:54]]

For the network `192.168.1`, the network address is `192.168.1.0` (host part at its lowest, 0) and the broadcast address is `192.168.1.255` (host part at its highest, 255). Neither can be given to a device. For a network `10.20.30`, they would be `10.20.30.0` and `10.20.30.255`. [[src:ip-video#12:41]]

A third address is taken by the router (the default gateway), because every network needs one. [[src:ip-video#13:14]]

So 256 minus 3 leaves the usable host addresses: the total of 256, minus the network address, the broadcast address and the router. [[src:ip-video#13:24]]

**Correction:** the presenter says this leaves 250 usable addresses. 256 minus 3 is **253**.

## Recap

- An IP address is the "phone number" a device needs to talk to other devices, on the local network or outside it. [[src:ip-video#14:03]]
- The subnet mask (netmask) says what the addresses in the network start with. The 255 shortcut shows which octets are locked. [[src:ip-video#14:33]]
- The default gateway (default router, router) hands out addresses and lets devices reach outside their network. [[src:ip-video#14:52]]
