---
title: Introduction to memory forensics
summary: Why memory matters in investigations, how memory is acquired versus analysed, and a tour of the Volatility plugins the presenter demonstrates (imageinfo and profiles, pslist, psscan, pstree, procdump, memdump, netscan, registry plugins, imagecopy, timeliner), with the Volatility 3 equivalents.
---

## Why memory matters

Everything done on a computer passes through memory at some point: every file opened, every program launched and every piece of data typed in. If the contents of memory are dumped to disk, a range of tools can analyse them and pull out valuable artifacts. The presenter calls memory forensics probably the most important advancement in digital forensics since the field began. [[src:memory-video#00:01]]

Memory has no organised file system like ext4, NTFS or APFS, which disk forensics relies on. Instead, analysis tools use plugins that parse the contents of a memory dump file and extract artifacts of interest. The command line (bash, cmd.exe or PowerShell) is the investigator's friend here. [[src:memory-video#02:12]] [[src:memory-video#02:23]]

## Tools for analysing memory

- **Volatility**: the main command-line framework, used exclusively in this demonstration.
- **Redline**: a free Windows memory analysis tool from FireEye.
- **Rekall**: Google's fork of the Volatility project, and a key component of the Google Rapid Response (GRR) project. [[src:memory-video#00:24]]

Redline offers a higher-level, point-and-shoot approach. Volatility gives more in-depth analysis. [[src:memory-video#02:05]]

**Correction:** the video presents these as the current tools. Redline is no longer maintained and Rekall has been abandoned, so Volatility (now Volatility 3) is the framework to use today.

## Acquisition versus analysis

Volatility is **not** a memory acquisition tool. A memory image is acquired with something else: FTK Imager, DumpIt, Belkasoft Live RAM Capturer, WinPmem, or many other tools. The presenter used FTK Imager for the demonstration image (a Windows 10 lab VM). Acquiring memory needs administrative privileges on the workstation, which is one reason not to give an enterprise's general users local admin rights. [[src:memory-video#00:50]] [[src:memory-video#01:09]]

| Step | Purpose | Tools named |
|---|---|---|
| Acquisition | Dump live RAM to a file | FTK Imager, DumpIt, Belkasoft Live RAM Capturer, WinPmem |
| Analysis | Parse the dump and extract artifacts | Volatility, Redline, Rekall |

[[src:memory-video#00:56]]

The presenter ran Volatility from a CI Linux VM, using the copy bundled with the Kali rolling release. The SANS SIFT workstation is equally capable. Running Volatility with no options showed version 2.6, which at the time was the newest version supporting Windows 10 and Windows Server 2016. [[src:memory-video#01:24]] [[src:memory-video#01:42]]

**Correction:** Volatility 2.6 is a Python 2 tool and is long out of date. Volatility 3 (command `vol`, or `python3 vol.py`) is the maintained version and supports current Windows releases. The commands below are Volatility 2.6 syntax, each followed by its Volatility 3 equivalent.

## Identifying the image: imageinfo, KDBG and profiles

Before any other plugin can work, Volatility 2 needs a **profile**, the description of the operating system the memory came from. The `imageinfo` plugin makes a best guess at the right profile. It searches for the **KDBG** (kernel debugger block), a structure in memory the Windows kernel uses for debugging. Analysing it reveals which operating system the memory came from. [[src:memory-video#02:58]]

This is critical for plugins like `pslist`, which locate the **EPROCESS** blocks, the memory data blocks associated with Windows processes. With the wrong profile you get unexpected results or none at all. `imageinfo` takes several minutes. [[src:memory-video#03:17]]

In the demo, `imageinfo` suggested four profiles: three Windows 10 and one Windows Server 2016. The presenter knew the build was Redstone 1 (the Anniversary Update, build 14393), so the correct profile was Windows 10 x64 14393. [[src:memory-video#03:36]] [[src:memory-video#04:05]]

```
volatility -f memdump.mem imageinfo
volatility -f memdump.mem --profile=Win10x64_14393 pslist
volatility -h
```

Every later plugin is run with `-f` (the memory file), `--profile=` and the plugin name. `-h` lists the default plugins that come with Volatility; the presenter notes there are many more, and third-party ones can be added. [[src:memory-video#04:46]]

**Correction:** Volatility 3 has no profiles and no `imageinfo`. It identifies the operating system from symbol tables (downloaded automatically for Windows), so you run plugins directly. The nearest equivalent to `imageinfo` is `windows.info`. Plugin names are prefixed with the OS: `vol -f memdump.mem windows.info`, `vol -f memdump.mem windows.pslist`, and `vol -h` lists the plugins.

## Processes: pslist, psscan and list versus scan

`pslist` shows the running processes found in the memory image. This is valuable when looking for malware or anything odd on the system. [[src:memory-video#05:22]]

Several plugins come in a **list** version and a **scan** version. In general, list gives a more cursory view, and scan gives a more in-depth view. [[src:memory-video#05:54]]

`psscan` is like `pslist` but can find additional processes that `pslist` misses. Both can also show exited processes: in the demo, `smss.exe` had an exit time, meaning it was not running when the memory was captured, while another `smss.exe` with a different PID was. On the demo image, `psscan` found about 15 more processes than `pslist`. [[src:memory-video#06:07]] [[src:memory-video#06:27]] [[src:memory-video#08:54]]

| Plugin | View | Finds |
|---|---|---|
| `pslist` | Cursory | Running processes |
| `psscan` | In-depth | The same, plus additional processes `pslist` may miss |

[[src:memory-video#06:04]]

Note: the presenter does not spell out why `psscan` finds more. It scans the memory itself rather than following the kernel's linked list of processes, which is why it can also catch processes that have been unlinked or hidden.

**Correction:** the Volatility 3 equivalents are `windows.pslist` and `windows.psscan`.

## Spotting a bad svchost.exe

`svchost.exe` is one of the most common Windows processes, and malware often uses that name, or a misspelling such as `scvhost.exe`, to hide. A genuine `svchost.exe` always has `services.exe` as its parent process, and never anything else. If its parent were `explorer.exe`, that would be a red flag. It also normally runs with certain switches, and if they are missing that can be a red flag too. (The caption is garbled here; the switch on a genuine `svchost.exe` is `-k`.) [[src:memory-video#07:08]]

Redline has a built-in **MRI**, the Malware Risk Index (not magnetic resonance imaging). It scores items from 0 to 100, and the higher the score the riskier the item. An `svchost.exe` without `services.exe` as its parent would be flagged in red with a score probably in the 90s. [[src:memory-video#08:05]]

## Process hierarchy: pstree

`pstree` prints a hierarchy of parent and child processes. A single dot marks the root (parent), two dots a child beneath it, three dots a child of that, and so on. [[src:memory-video#09:09]] [[src:memory-video#09:32]]

To check `svchost.exe`, find `services.exe` in the tree and note its PID. In the demo it was 636, and every `svchost.exe` had a PPID (parent PID) of 636, showing they live under `services.exe`. [[src:memory-video#09:09]]

**Correction:** the Volatility 3 equivalent is `windows.pstree`.

## Commands typed by an attacker: cmdscan and consoles

Two plugins, not run in the demo but very important, recover what an attacker typed at the Windows command line: `cmdscan` (command scan) and `consoles`. `consoles` collects the whole screen buffer, input and output. If an attacker typed `dir`, `cmdscan` shows the command, while `consoles` also shows the full directory listing the attacker saw. [[src:memory-video#10:12]] [[src:memory-video#11:07]]

**Correction:** newer Volatility 3 releases have `windows.cmdscan` and `windows.consoles`; if your release lacks them, check `vol -h`. `windows.cmdline` is a different plugin that shows each process's launch command line, not what was typed.

## Dumping a suspect process: procdump

For the demo, the presenter pretends the `svchost.exe` with PID 3960 is evil: it descends from `explorer.exe` instead of `services.exe`, and runs from a directory other than `Windows\System32`. [[src:memory-video#11:44]]

`procdump` writes the process's executable to disk. The `-p` option gives the PID and `--dump-dir` gives the output directory:

```
volatility -f memdump.mem --profile=Win10x64_14393 procdump -p 3960 --dump-dir=.
file executable.3960.exe
```

Running `file` on the result confirmed a PE32+ executable for x86-64 Windows, the actual process pulled out of memory. If it were malware you could run `strings` on it, hash it and search VirusTotal, or upload it to a malware analysis site. [[src:memory-video#12:07]] [[src:memory-video#13:15]]

**Correction:** in Volatility 3, use `windows.pslist --pid 3960 --dump` (the output directory is set with the global `-o` option).

## Dumping a process's memory: memdump

`memdump` dumps the memory associated with a process (here PID 3960) instead of the executable itself, writing a file such as `3960.dmp`. You can run `strings` on it or inspect the memory for further indicators of compromise. The presenter's team recently used this when looking for EternalBlue (MS17-010) and evidence of WannaCry. [[src:memory-video#13:15]] [[src:memory-video#14:14]]

| Plugin | Dumps |
|---|---|
| `procdump` | The process's executable (a PE file) |
| `memdump` | The memory the process was using |
| `dumpfiles` | Cached files out of memory |

[[src:memory-video#14:41]]

**Correction:** in Volatility 3, process memory is dumped with `windows.memmap --pid 3960 --dump`.

## Dumping files: dumpfiles

`dumpfiles` dumps all files available out of memory, in particular cached files, since frequently run programs are often cached in memory. It can take a while and returns many items. It needs no PID, but is given a dump directory the same way as `procdump`. [[src:memory-video#14:41]] [[src:memory-video#14:59]]

**Correction:** the Volatility 3 equivalent is `windows.dumpfiles`.

## Kernel modules and drivers: modscan

`modscan` shows kernel modules (drivers, in Windows terms), including unloaded ones and drivers hidden or unlinked by rootkits. Its output lists offset, name, base, size and file. Running it is a good way to find evil. [[src:memory-video#15:19]] [[src:memory-video#16:19]]

A process running with no mapped file on disk, one that exists only in memory, can be a red flag. It may indicate process injection or something else suspicious. [[src:memory-video#15:53]]

**Correction:** the Volatility 3 equivalent is `windows.modscan`.

## Network connections: netscan

For network connections, `netscan` is the plugin for newer versions of Windows. It shows listening and established connections, and also connections that occurred in the past, for both TCP and UDP. Closed connections that already happened, established ones active when memory was captured, and listeners all appear. [[src:memory-video#17:00]] [[src:memory-video#18:19]]

This helps investigators spot beaconing malware or data exfiltration. The output includes the PID that owns each connection. A suspicious listening connection can therefore be traced to its process, which can then be dumped with `procdump` or `memdump`. [[src:memory-video#17:34]] [[src:memory-video#18:19]]

The presenter piped output to `head -n 20` to limit it, and mentions a Python script of their own that finds public IP addresses in the output (ignoring RFC 1918 private ranges such as 192.168.x.x) and performs GeoIP lookups. [[src:memory-video#17:00]] [[src:memory-video#18:05]]

The plugins `connections`, `connscan`, `sockets` and `sockscan` also show network information, but only for Windows XP and Windows Server 2003. [[src:memory-video#16:48]] [[src:memory-video#19:20]]

**Correction:** the Volatility 3 equivalent is `windows.netscan`. `windows.netstat` is also available for newer Windows. The XP-era plugins have no Volatility 3 equivalents.

## Registry analysis in memory

Registry forensics is not limited to disk. Artifacts such as UserAssist (evidence of GUI application execution), ShellBags (Windows Explorer paths viewed in the GUI) and ShimCache can be run with RegRipper against registry hives from disk, and can also be extracted from memory. [[src:memory-video#19:20]]

Volatility 2.6 has the plugins `hivelist`, `hivescan`, `hivedump`, `userassist`, `shellbags` and `shimcache`. `-h` shows them, for example `userassist` prints UserAssist registry keys and information. [[src:memory-video#20:20]]

**Correction:** in Volatility 3 the registry plugins live under `windows.registry`, for example `windows.registry.hivelist`, `windows.registry.hivescan` and `windows.registry.userassist`. `windows.registry.printkey` reads keys. `windows.shimcachemem` reads the ShimCache from memory in newer releases. This lesson could not confirm Volatility 3 equivalents for `hivedump` or `shellbags`, so do not assume they exist; check `vol -h` for your release.

## Converting other formats: imagecopy and hiberfil.sys

`imagecopy` (not to be confused with `imageinfo`) converts an existing address space, such as a hibernation file, a crash dump or a VMware snapshot, into a raw memory image. Volatility can then be run on it as if it were a normal memory dump. [[src:memory-video#20:53]]

`hiberfil.sys` is the Windows hibernation file: a compressed copy of memory saved to disk. It is extremely important in investigations, so grab it off the disk if you find one. Run `imagecopy` on it and then use all the plugins above. [[src:memory-video#21:12]] [[src:memory-video#21:24]]

**Correction:** Volatility 3 has no `imagecopy` plugin that this lesson could confirm, and which of these formats (hibernation file, crash dump, VMware snapshot) a given release reads directly was not verified here. Treat `imagecopy` as the Volatility 2 route, and check the Volatility 3 documentation for your release before relying on a particular file type.

## Timelines: timeliner

`timeliner` extracts timestamped artifacts from memory. Its output can be fed into a super timeline built with Plaso (`log2timeline`), which combines what happened on disk with what is in memory. [[src:memory-video#21:49]] [[src:memory-video#22:05]]

**Correction:** Volatility 3 provides `timeliner.Timeliner`.

## Summary of plugins

| Volatility 2.6 | Volatility 3 | Use |
|---|---|---|
| `imageinfo` | `windows.info` | Suggest a profile (not needed in Vol3) |
| `pslist` | `windows.pslist` | Running processes |
| `psscan` | `windows.psscan` | In-depth scan, extra and exited processes |
| `pstree` | `windows.pstree` | Parent and child hierarchy |
| `cmdscan` / `consoles` | `windows.cmdscan` / `windows.consoles` (newer releases) | Commands typed, plus screen output |
| `procdump` | `windows.pslist --pid N --dump` | Dump a process's executable |
| `memdump` | `windows.memmap --pid N --dump` | Dump a process's memory |
| `dumpfiles` | `windows.dumpfiles` | Dump cached files |
| `modscan` | `windows.modscan` | Kernel drivers, unloaded or hidden |
| `netscan` | `windows.netscan` | Network connections |
| `hivelist`, `hivescan`, `userassist` | `windows.registry.hivelist`, `windows.registry.hivescan`, `windows.registry.userassist` | Registry data |
| `shimcache` | `windows.shimcachemem` (newer releases) | ShimCache from memory |
| `imagecopy` | (no confirmed equivalent) | Convert hiberfil, crash dump or snapshot to raw |
| `timeliner` | `timeliner.Timeliner` | Timestamped artifacts for a super timeline |

[[src:memory-video#20:20]]
