# Volatility 3 documentation (memory forensics concepts)

- Source: https://volatility3.readthedocs.io/en/latest/basics.html
- Source: https://volatility3.readthedocs.io/en/latest/getting-started-linux-tutorial.html
- Accessed: 2026-11-30
- Licence or terms: none stated (Volatility 3 is published under the Volatility Software License; check the project repository)


## Basics / Overview

Volatility 3 Basics — Volatility 3 2.28.3 documentation

-

- Volatility 3 Basics

-
 View page source

Volatility 3 Basics

Volatility splits memory analysis down to several components. The main ones are:

-
Memory layers

-
Templates and Objects

-
Symbol Tables

Volatility 3 stores all of these within a Context,
which acts as a container for all the various layers and tables necessary to conduct memory analysis.

## Basics / Memory layers

A memory layer is a body of data that can be accessed by requesting data at a specific address. At its lowest level
this data is stored on a physical medium (RAM) and very early computers addressed locations in memory directly. However,
as the size of memory increased and it became more difficult to manage memory most architectures moved to a “paged” model
of memory, where the available memory is cut into specific fixed-sized pages. To help further, programs can ask for any address
and the processor will look up their (virtual) address in a map, to find out where the (physical) address that it lives at is,
in the actual memory of the system.

Volatility can work with these layers as long as it knows the map (so, for example that virtual address 1 looks up at physical
address 9). The automagic that runs at the start of every volatility session often locates the kernel’s memory map, and creates
a kernel virtual layer, which allows for kernel addresses to be looked up and the correct data returned. There can, however, be
several maps, and in general there is a different map for each process (although a portion of the operating system’s memory is
usually mapped to the same location across all processes). The maps may take the same address but point to a different part of
physical memory. It also means that two processes could theoretically share memory, both having a virtual address mapped to the
same physical address. See the worked example below for more information.

To translate an address on a layer, call layer.mapping(offset, length, ignore_errors) and it will return a list of chunks without overlap, in order,
for the requested range. If a portion cannot be mapped, an exception will be thrown unless ignore_errors is true. Each
chunk will contain the original offset of the chunk, the translated offset, the original size and the translated size of
the chunk, as well as the lower layer the chunk lives within.

## Basics / Worked example

The operating system and two programs may all appear to have access to all of physical memory, but actually the maps they each have
mean they each see something different:

Memory mapping example

Operating system map Physical Memory
1 -> 9 1 - Free
2 -> 3 2 - OS.4, Process 1.4, Process 2.4
3 -> 7 3 - OS.2
4 -> 2 4 - Free
 5 - Free
Process 1 map 6 - Process 1.2, Process 2.3
1 -> 12 7 - OS.3
2 -> 6 8 - Process1.3
3 -> 8 9 - OS.1
4 -> 2 10 - Process2.1
 11 - Free
Process 2 map 12 - Process1.1
1 -> 10 13 - Free
2 -> 15 14 - Free
3 -> 6 15 - Process2.2
4 -> 2 16 - Free

In this example, part of the operating system is visible across all processes (although not all processes can write to the memory, there
is a permissions model for Intel addressing which is not discussed further here).

In Volatility 3 mappings are represented by a directed graph of layers, whose end nodes are
DataLayers and whose internal nodes are TranslationLayers.
In this way, a raw memory image in the LiME file format and a page file can be combined to form a single Intel virtual
memory layer. When requesting addresses from the Intel layer, it will use the Intel memory mapping algorithm, along
with the address of the directory table base or page table map, to translate that
address into a physical address, which will then either be directed towards the swap layer or the LiME layer. Should it
be directed towards the LiME layer, the LiME file format algorithm will translate the new address to determine where
within the file the data is stored. When the layer.read()
method is called, the translation is done automatically and the correct data gathered and combined.

Note

Volatility 2 had a similar concept, called address spaces, but these could only stack linearly one on top of another.

The list of layers supported by Volatility can be determined by running the frameworkinfo plugin.

## Basics / Templates and Objects

Once we can address contiguous chunks of memory with a means to translate a virtual address (as seen by the programs)
into the actual data used by the processor, we can start pulling out
Objects by taking a
Template and constructing
it on the memory layer at a specific offset. A Template contains
all the information you can know about the structure of the object without actually being populated by any data.
As such a Template can tell you the size of a structure and its
members, how far into the structure a particular member lives and potentially what various values in that field would
mean, but not what resides in a particular member.

Using a Template on a memory layer at a particular offset, an
Object can be constructed. In Volatility 3, once an
Object has been created, the data has been read from the
layer and is not read again. An object allows its members to be interrogated and in particular allows pointers to be
followed, providing easy access to the data contained in the object.

Note

Volatility 2 would re-read the data which was useful for live memory forensics but quite inefficient for the
more common static memory analysis typically conducted. Volatility 3 requires that objects be manually reconstructed
if the data may have changed. Volatility 3 also constructs actual Python integers and floats whereas Volatility 2
created proxy objects which would sometimes cause problems with type checking.

## Basics / Symbol Tables

Most compiled programs know of their own templates, and define the structure (and location within the program) of these
templates as a Symbol. A
Symbol is often an address and a template and can
be used to refer to either independently. Lookup tables of these symbols are often produced as debugging information
alongside the compilation of the program. Volatility 3 provides access to these through a
SymbolTable, many of which can be collected
within a Context as a SymbolSpace.
A Context can store only one SymbolSpace
at a time, although a SymbolSpace can store as
many SymbolTable items as necessary.

Volatility 3 uses the de facto naming convention for symbols of module!symbol to refer to them. It reads them from its
own JSON formatted file, which acts as a common intermediary between Windows PDB files, Linux DWARF files, other symbol
formats and the internal Python format that Volatility 3 uses to represent
a Template or
a Symbol.

Note

Volatility 2’s name for a SymbolSpace was a profile, but it could
not differentiate between symbols from different modules and required special handling for 32-bit programs that
used Wow64 on Windows. This meant that all symbols lived in a single namespace with the possibility of symbol name
collisions. It read the symbols using a format called vtypes, written in Python code directly.
This made it less transferable or able to be used by other software.

## Basics / Plugins

A plugin acts as a means of requesting data from the user interface (and so the user) and then using it to carry out a
specific form of analysis on the Context
(containing whatever symbol tables and memory layers it may). The means of communication between the user interface and
the library is the configuration tree, which is used by components within the Context
to store configurable data. After the plugin has been run, it then returns the results in a specific format known as a
TreeGrid. This ensures that the data can be handled by consumers of
the library, without knowing exactly what the data is or how it’s formatted.

## Basics / Output Renderers

User interfaces can choose how best to present the output of the results to their users. The library always responds from
every plugin with a TreeGrid, and the user interface can then determine how
best to display it. For the Command Line Interface, that might be via text output as a table, or it might output to an
SQLite database or a CSV file. For a web interface, the best output is probably as JSON where it could be displayed as
a table, or inserted into a database like Elastic Search and trawled using an existing frontend such as Kibana.

The renderers only need to know how to process very basic types (booleans, strings, integers, bytes) and a few additional specific
ones (disassembly and various absent values).

Renderers can also be added to volatility automatically. There is an additional arrow/parquet format renderer available (but requires
the pyarrow dependency to be installed), but this is not shipped with the EXE version because it doubles the size of the executable.

## Basics / Configuration Tree

The configuration tree acts as the interface between the calling program and Volatility 3 library. Elements of the
library (such as a Plugin,
a TranslationLayer,
an Automagic, etc.) can use the configuration
tree to inform the calling program of the options they require and/or optionally support, and allows the calling program
to provide that information when the library is then called.

## Basics / Automagic

There are certain setup tasks that establish the context in a way favorable to a plugin before it runs, removing
several tasks that are repetitive and also easy to get wrong. These are called
Automagic, since they do things like magically
taking a raw memory image and automatically providing the plugin with an appropriate Intel translation layer and an
accurate symbol table without either the plugin or the calling program having to specify all the necessary details. Automagics are a core component which consumers of the library can call or not at their discretion.

Note

Volatility 2 used to do this as well, but it wasn’t a particularly modular mechanism, and was used only for
stacking address spaces (rather than identifying profiles), and it couldn’t really be disabled/configured easily.

## Linux Tutorial / Overview

Linux Tutorial — Volatility 3 2.28.3 documentation

-

- Linux Tutorial

-
 View page source

Linux Tutorial

This guide will give you a brief overview of how volatility3 works as well as a demonstration of several of the plugins available in the suite.

## Linux Tutorial / Acquiring memory

Volatility3 does not provide the ability to acquire memory. Below is an example of a tool that can be used to acquire memory on Linux systems:

-
AVML - Acquire Volatile Memory for Linux

Other tools may exist, but please verify their maintenance status and compatibility with volatility3 before use.

## Linux Tutorial / Procedure to create symbol tables for Linux

It is recommended to first check the repository volatility3-symbols for pre-generated JSON.xz symbol table files.
This repository provides files organized by kernel version for popular Linux distributions such as Debian, Ubuntu, and AlmaLinux.

If you cannot find a suitable symbol table for your kernel version there, please refer to Mac or Linux symbol tables to create one manually.

After creating the file, place it under the directory volatility3/symbols.
Volatility3 will automatically detect and use symbol tables from this location.

## Linux Tutorial / Listing plugins

Volatility3 currently supports over 40 Linux-specific plugins covering a wide range of forensic analysis needs, such as process enumeration, memory-mapped file inspection, loaded modules, and kernel tracing features.

Some representative plugins include:

-
linux.pslist: Lists running processes with their PIDs and PPIDs.

-
linux.bash: Recovers bash command history from memory.

-
linux.lsmod: Displays loaded kernel modules.

-
linux.kmsg: Reads messages from the kernel log buffer.

-
linux.elfs: Lists all memory-mapped ELF files.

-
linux.check_creds: Checks for suspicious credential structures.

-
linux.vmayarascan: Scans process memory using YARA signatures.

For a full list of supported plugins, run the following command:

$ python3 vol.py --help | grep -i linux.

Note

You can also filter and inspect available plugins using more sophisticated patterns or tools like grep, awk, or simply explore the source under volatility3/framework/plugins/linux.

## Linux Tutorial / Using plugins

The following is the syntax to run the volatility CLI.

$ python3 vol.py -f <path to memory image> <plugin_name> <plugin_option>

## Linux Tutorial / banners

In this example we will be using a memory dump from the Insomni’hack teaser 2020 CTF Challenge called Getdents. We will limit the discussion to memory forensics with volatility 3 and not extend it to other parts of the challenge.
Thanks go to stuxnet for providing this memory dump and writeup.

$ python3 vol.py -f memory.vmem banners

 Volatility 3 Framework 2.26.0

 Progress: 100.00 PDB scanning finished
 Offset Banner

 0x141c1390 Linux version 4.15.0-42-generic (buildd@lgw01-amd64-023) (gcc version 7.3.0 (Ubuntu 7.3.0-16ubuntu3)) #45-Ubuntu SMP Thu Nov 15 19:32:57 UTC 2018 (Ubuntu 4.15.0-42.45-generic 4.15.18)
 0x63a00160 Linux version 4.15.0-72-generic (buildd@lcy01-amd64-026) (gcc version 7.4.0 (Ubuntu 7.4.0-1ubuntu1~18.04.1)) #81-Ubuntu SMP Tue Nov 26 12:20:02 UTC 2019 (Ubuntu 4.15.0-72.81-generic 4.15.18)
 0x6455c4d4 Linux version 4.15.0-72-generic (buildd@lcy01-amd64-026) (gcc version 7.4.0 (Ubuntu 7.4.0-1ubuntu1~18.04.1)) #81-Ubuntu SMP Tue Nov 26 12:20:02 UTC 2019 (Ubuntu 4.15.0-72.81-generic 4.15.18)
 0x6e1e055f Linux version 4.15.0-72-generic (buildd@lcy01-amd64-026) (gcc version 7.4.0 (Ubuntu 7.4.0-1ubuntu1~18.04.1)) #81-Ubuntu SMP Tue Nov 26 12:20:02 UTC 2019 (Ubuntu 4.15.0-72.81-generic 4.15.18)
 0x7fde0010 Linux version 4.15.0-72-generic (buildd@lcy01-amd64-026) (gcc version 7.4.0 (Ubuntu 7.4.0-1ubuntu1~18.04.1)) #81-Ubuntu SMP Tue Nov 26 12:20:02 UTC 2019 (Ubuntu 4.15.0-72.81-generic 4.15.18)

The above command helps us identify the kernel version and distribution from the memory dump.
Using this information, follow the instructions in Procedure to create symbol tables for Linux to generate the required ISF file.
Once created, place the file under the volatility3/symbols directory so that Volatility3 can recognize it automatically.

## Linux Tutorial / linux.boottime

This plugin provides the system boot time extracted from memory.
It is useful for establishing a timeline, particularly when analyzing incident response scenarios or determining system uptime.

$ python3 vol.py -f memory.vmem linux.boottime

 Volatility 3 Framework 2.26.0
 Progress: 100.00 Stacking attempts finished

 TIME NS Boot Time

 - 2022-02-10 06:50:16.450008 UTC

This timestamp can serve as a reference point for correlating system events, such as process start times, logs, or malicious activity.

## Linux Tutorial / linux.pslist

This plugin lists active processes by walking the task list from memory.
It provides detailed metadata for each process, including identifiers and user/group information.

$ python3 vol.py -f memory.vmem linux.pslist

 Volatility 3 Framework 2.26.0
 Progress: 100.00 Stacking attempts finished
 OFFSET (V) PID TID PPID COMM UID GID EUID EGID CREATION TIME File output

 0x8ca6db1aac80 1 1 0 systemd 0 0 0 0 2022-02-10 06:50:16.364213 UTC Disabled
 0x8ca6db1a9640 2 2 0 kthreadd 0 0 0 0 2022-02-10 06:50:16.364213 UTC Disabled
 0x8ca6db1ac2c0 3 3 2 rcu_gp 0 0 0 0 2022-02-10 06:50:16.372213 UTC Disabled
 ...

This detailed view allows investigators to correlate user privileges, startup times, and relationships between processes more precisely than before.

## Linux Tutorial / linux.pstree

This plugin presents the process hierarchy as a tree, clearly showing parent-child relationships between processes.

$ python3 vol.py -f memory.vmem linux.pstree

 Volatility 3 Framework 2.26.0
 Progress: 100.00 Stacking attempts finished
 OFFSET (V) PID TID PPID COMM

 0x8ca6db1aac80 1 1 0 systemd
 * 0x8ca6db3342c0 278 278 1 systemd-journal
 * 0x8ca6d005ac80 315 315 1 systemd-udevd
 * 0x8ca6d0eac2c0 478 478 1 systemd-resolve
 * ...
 *** 0x8ca67108c2c0 1507 1507 1438 gdm-x-session
 **** 0x8ca671215900 1527 1527 1507 Xorg
 **** 0x8ca671210000 1608 1608 1507 gnome-session-b
 ***** 0x8ca66fba42c0 1765 1765 1608 ssh-agent

It helps identify unusual or suspicious process structures such as orphaned child processes, injected children under legitimate parents, or long chains of shell execution.
The tree view is particularly useful for spotting anomalies in process launch sequences or privilege escalations by inspecting unexpected parent-child relationships.

## Linux Tutorial / linux.bash

Now to find the commands that were run in the bash shell by using linux.bash.

$ python3 vol.py -f memory.vmem linux.bash

 Volatility 3 Framework 2.26.0
 Progress: 100.00 Stacking attempts finished
 PID Process CommandTime Command

 1733 bash 2020-01-16 14:00:36.000000 sudo reboot
 1733 bash 2020-01-16 14:00:36.000000 AWAVH��
 1733 bash 2020-01-16 14:00:36.000000 sudo apt upgrade
 1733 bash 2020-01-16 14:00:36.000000 sudo apt upgrade
 1733 bash 2020-01-16 14:00:36.000000 sudo reboot
 1733 bash 2020-01-16 14:00:36.000000 uname -a
 1733 bash 2020-01-16 14:00:41.000000 chmod +x meterpreter
 1733 bash 2020-01-16 14:00:42.000000 sudo ./meterpreter

## Linux Tutorial / linux.ip.Addr and linux.ip.Link

Network configuration is an essential aspect of memory forensics.
Analyzing the network interfaces and their IP assignments can reveal active connections, misconfigured settings, or even artifacts of malicious activity.

Volatility3 provides the following two plugins to examine this information:

linux.ip.Addr displays IP-related metadata for each interface, including IPv4/IPv6 addresses, MAC, scope, and interface status.

$ python3 vol.py -f memory.vmem linux.ip.Addr

 NetNS Index Interface MAC Promiscuous IP Prefix Scope Type State
 4026531992 2 enp0s3 08:00:27:8a:4d:eb False 10.0.2.15 24 global UP
 ...

linux.ip.Link shows lower-level link information such as MTU, Qdisc, and interface flags.

$ python3 vol.py -f memory.vmem linux.ip.Link

 NS Interface MAC State MTU Qdisc Qlen Flags
 4026531992 enp0s3 08:00:27:8a:4d:eb UP 1500 fq_codel 1000 BROADCAST,LOWER_UP,MULTICAST,UP

Together, these plugins help investigators assess the system’s network exposure and identify anomalies such as multiple network namespaces, unexpected IP addresses, or active interfaces in promiscuous mode.

## Linux Tutorial / linux.malfind

This plugin scans process memory for suspicious executable regions that may indicate code injection or malicious payloads.
It is particularly useful for detecting fileless malware, injected shellcode, or unpacked runtime payloads that do not correspond to legitimate binary files on disk.

$ python3 vol.py -f memory.vmem linux.malfind

 Volatility 3 Framework 2.26.0
 Progress: 100.00 Stacking attempts finished
 PID Process Start End Path Protection Hexdump Disasm

 540 networkd-dispat 0x7f1506482000 0x7f1506483000 Anonymous Mapping rwx
 00 00 00 00 00 00 00 00 43 00 00 00 00 00 00 00 ........C.......
 4c 8d 15 f9 ff ff ff ff 25 03 00 00 00 0f 1f 00 L.......%.......
 ...
 0x7f1506482000: add byte ptr [rax], al
 0x7f1506482002: add byte ptr [rax], al
 ...
 0x7f1506482013: stc

In this output:

-
PID / Process: Identifies the target process (in this case, networkd-dispat, PID 540)

-
Start / End: The memory address range of the suspicious region

-
Path: Indicates that the region is an anonymous memory mapping (i.e., not backed by a file)

-
Protection: The region is marked rwx (read-write-execute), which is uncommon for legitimate memory regions

-
Disasm: Shows the disassembled machine code found in that memory region

Key indicators to focus on:

-
Anonymous Mapping + rwx: Memory that is not backed by a file and has execute permissions is often used for injected code

-
Disassembly patterns: Repetitive add instructions, nop, or unusual instruction sequences can be artifacts of shellcode, packer stubs, or JIT-compiled code

-
Process context: The suspicious memory is found in networkd-dispat, a system service — if this service is not expected to have dynamic executable memory regions, it may be compromised

Use this plugin early in an investigation to flag processes for deeper inspection.

## Linux Tutorial / Further Exploration and Contribution

This guide has introduced several key Linux plugins available in Volatility 3 for memory forensics.
However, many more plugins are available, covering topics such as kernel modules, page cache analysis, tracing frameworks, and malware detection.

If you identify gaps in plugin functionality or wish to extend support for a specific analysis use case, you are encouraged to contribute new plugins or enhancements.
Your insights can help shape the future of Linux memory forensics.
