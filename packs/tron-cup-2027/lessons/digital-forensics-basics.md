---
title: Digital Forensics Basics
summary: "Level: Advanced. File signatures (magic numbers) and identifying a file type from them, the file and strings commands, Autopsy cases, data sources, ingest modules, timeline and file type identification, file metadata, memory forensics with Volatility 3, the NIST SP 800-86 forensic process, and investigation practice: spotting extension mismatches from hex dumps and `file` output, reading `strings` and ExifTool output, verifying images with digests, order of volatility, suspicious processes in Volatility output, and choosing between Autopsy ingest modules and the Timeline."
---

## File signatures (magic numbers)

A **file signature** is data used to identify or verify the content of a file. Such signatures are also known as **magic numbers** or **magic bytes** and are usually inserted at the beginning of the file. [[src:wiki-file-signatures#Overview]]

The signature list gives each signature as hex bytes, how it looks as text, the offset where it sits, the usual extension and a description. Examples, all at offset 0:

| Hex signature | As text | Extension | Description |
|---|---|---|---|
| `89 50 4E 47 0D 0A 1A 0A` | `‰PNG␍␊␚␊` | png | Image encoded in the Portable Network Graphics format |
| `25 50 44 46 2D` | `%PDF-` | pdf | PDF document |
| `7F 45 4C 46` | `␡ELF` | elf, o, so and others | Executable and Linkable Format |
| `50 4B 03 04` | `PK␃␄` | zip | zip file format and formats based on it, such as EPUB, JAR, ODF, OOXML (empty and spanned archives use `50 4B 05 06` and `50 4B 07 08`) |
| `4D 5A` | `MZ` | exe, dll, mui | Windows executable family |
| `47 49 46 38 39 61` | `GIF89a` | gif | Graphics Interchange Format |

[[src:wiki-file-signatures#Overview]]

The source describes the list as a dynamic list that may never be complete. [[src:wiki-file-signatures#Overview]]

### Why extensions are not enough

Users can assign any file extension to any type of file, such as naming a text file `mysong.mp3` or omitting an extension, so analysts should not assume that extensions are accurate. [[src:nist-sp800-86#43]]

Analysts can identify the type of data in many files by looking at their **file headers**. A file header contains identifying information about a file and possibly metadata about its contents, and it contains a file signature. The example in the guide has the header `FF D8`, which indicates a JPEG file. [[src:nist-sp800-86#43]]

Recommendation: analysts should rely on file headers, not file extensions, to identify file content types. People can alter file headers to conceal the actual file type, but this is much less common than altering file extensions. [[src:nist-sp800-86#47]]

## The `file` command

`file` determines file type. It tests each argument in an attempt to classify it. There are three sets of tests, performed in this order: **filesystem tests**, **magic tests**, and **language tests**. The first test that succeeds causes the file type to be printed. [[src:man-file#DESCRIPTION top]]

- Filesystem tests are based on the return from a `stat(2)` system call: is the file empty, or some sort of special file (sockets, symbolic links, named pipes). [[src:man-file#DESCRIPTION top]]
- Magic tests check for files with data in particular fixed formats. A "magic number" is stored in a particular place near the beginning of the file. The concept has been applied by extension to data files: any file with some invariant identifier at a small fixed offset can usually be described this way. [[src:man-file#DESCRIPTION top]]
- Language tests look for particular strings that can appear anywhere in the first few blocks of a file (for example `struct` indicates a C program). They are less reliable than the other two groups, so they are performed last. [[src:man-file#DESCRIPTION top]]

The type printed usually contains one of the words **text**, **executable**, or **data** (meaning anything else, usually binary or non-printable). A file that cannot be identified is simply said to be "data". [[src:man-file#DESCRIPTION top]]

Selected options:

| Option | Effect |
|---|---|
| `-b`, `--brief` | Do not prepend filenames to output lines |
| `-i`, `--mime` | Output mime type strings rather than human-readable ones, for example `text/plain; charset=us-ascii` rather than "ASCII text" |
| `-z`, `--uncompress` | Try to look inside compressed files |
| `-s`, `--special-files` | Also read block or character special files; useful for determining the filesystem types of the data in raw disk partitions |
| `-k`, `--keep-going` | Do not stop at the first match |

[[src:man-file#OPTIONS top]]

Example from the man page: `file -s /dev/hda` reports `x86 boot sector`, and `/dev/hda1` reports `Linux/i386 ext2 filesystem`. [[src:man-file#EXAMPLES top]]

## The `strings` command

`strings` prints the sequences of printable characters in files. For each file, GNU strings prints the printable character sequences that are at least 4 characters long (or the number given with options) and are followed by an unprintable character. It is mainly useful for determining the contents of non-text files. [[src:man-strings#NAME top]] [[src:man-strings#DESCRIPTION top]]

| Option | Effect |
|---|---|
| `-n min-len`, `-min-len`, `--bytes=min-len` | Print sequences at least min-len characters long (default 4) |
| `-t radix` | Print the offset within the file before each string: `o` octal, `x` hexadecimal, `d` decimal |
| `-e encoding` | Select the character encoding: `s` single-7-bit-byte (default), `S` single-8-bit-byte, `b` 16-bit bigendian, `l` 16-bit littleendian, `B` 32-bit bigendian, `L` 32-bit littleendian; useful for finding wide character strings |
| `-a`, `--all` | Scan the whole file, regardless of what sections it contains |
| `-d`, `--data` | Only print strings from initialized, loaded data sections |
| `-f` | Print the name of the file before each string |

[[src:man-strings#OPTIONS top]]

## Autopsy

Autopsy is described as a "graphical digital forensics platform for The Sleuth Kit and other tools". [[src:autopsy-docs#Cases / Overview]]

### Cases

You need to create a **case** before you can analyze data in Autopsy. A case can contain one or more data sources (disk images, disk devices, logical files), from multiple drives in one computer or from multiple computers. Each case has its own directory, named from the case name, holding configuration files, a database, reports and other files that modules generate. The main case configuration file has an `.aut` extension. [[src:autopsy-docs#Cases / Table of Contents]]

### Data sources

A **data source** is the thing you want to analyze: a disk image, some logical files, a local disk, and so on. You must open a case before adding one. [[src:autopsy-docs#Data Sources / Table of Contents]]

| Data source type | Description |
|---|---|
| Disk Image or VM File | A byte-for-byte copy of a hard drive or media card, or a virtual machine image |
| Local Disk | Local storage device (local drive, USB-attached drive, etc.) |
| Logical Files | Local files or folders |
| Unallocated Space Image Files | Any type of file that does not contain a file system but you want to run through ingest |
| Autopsy Logical Imager Results | The results from running the logical imager |
| XRY Text Export | The results from exporting text files from XRY |

[[src:autopsy-docs#Data Sources / Table of Contents]]

The data source must remain accessible for the duration of the analysis because the case holds a reference to it; it is not copied into the case folder. [[src:autopsy-docs#Data Sources / Table of Contents]]

### Ingest modules

**Ingest modules** analyze the data in a data source. They perform all of the analysis of the files and parse their contents. Examples include hash calculation and lookup, keyword searching and web artifact extraction. Right after you add a data source you are shown a dialog to configure the ingest modules to run; they then run in the background and give real-time results. [[src:autopsy-docs#Ingest Modules / Table of Contents]]

Ingest can also be started by right-clicking a data source and choosing "Run Ingest Modules". Running tasks can be cancelled by the user. Modules that post results to the Blackboard show them in the "Results" area of the tree. [[src:autopsy-docs#Ingest Modules / Table of Contents]]

### File type identification

The File Type ID module identifies files based on their internal signatures and does not rely on file extensions. Autopsy uses the Tika library for its primary file ID detection, and this can be customized with user-defined rules. Many other modules depend on its results, for example the Extension Mismatch Detector Module and the Keyword Search Module. [[src:autopsy-docs#File Types / Overview]]

Results appear under Views, File Types, By MIME Type. There are no run-time settings: all user-defined and Tika rules are always applied. [[src:autopsy-docs#File Types / Seeing Results]] [[src:autopsy-docs#File Types / Ingest Settings]]

### Timeline

The timeline tool is organized around **events**. An event has a timestamp, a type and a description. Event types include File System (Modified, Access, Created, Changed), Web Activity and Miscellaneous. [[src:autopsy-docs#Timeline / Events]]

There are three visualization types: [[src:autopsy-docs#Timeline / Visualization Types]]

- **Counts View**: a stacked bar chart showing how much activity occurred in a given time frame; it does not show specific events. It is the view timeline opens in.
- **Details View**: individual or groups of related events along the x-axis; use it after Counts View to learn what happened before or after a given event.
- **List View**: all events in the order they occurred.

The timeline can help answer questions such as when major web activity occurred or when external devices were plugged in. [[src:autopsy-docs#Timeline / Table of Contents]]

## File metadata

Metadata is data about data; for filesystems, metadata is data that provides information about a file's contents. [[src:nist-sp800-86#41]]

File metadata provides details about any given file. A graphic's metadata might give the creation date, copyright information, description and creator. Metadata for digital camera graphics might include the camera make and model and F-stop, flash and aperture settings. Word processing metadata could specify the author and when and by whom edits were last performed. Special utilities can extract metadata from files. Only certain graphics files include metadata: JPEG-format graphics might, bitmap-format graphics cannot. [[src:nist-sp800-86#46]]

The most commonly used file timestamps are the **MAC times**: [[src:nist-sp800-86#41]]

- **Modification time**: the last time a file was changed in any way.
- **Access time**: the last time any access was performed on a file (viewed, opened, printed).
- **Creation time**: generally when the file was created; when a file is copied to a system, the creation time becomes the time it was copied, while the modification time remains intact.

If file times are essential, bit stream imaging should be used to collect data, because it preserves file times. [[src:nist-sp800-86#41]]

## Memory forensics with Volatility 3

Volatility 3 does not provide the ability to acquire memory. The Linux tutorial gives AVML (Acquire Volatile Memory for Linux) as an example of a tool that can acquire memory on Linux systems. [[src:volatility-docs#Linux Tutorial / Acquiring memory]]

The command syntax is `python3 vol.py -f <path to memory image> <plugin_name> <plugin_option>`. [[src:volatility-docs#Linux Tutorial / Using plugins]]

Volatility splits memory analysis into memory layers, templates and objects, and symbol tables, all stored within a **Context**, a container for the layers and tables needed for analysis. [[src:volatility-docs#Basics / Overview]]

- A **memory layer** is a body of data that can be accessed by requesting data at a specific address. Programs use virtual addresses that the processor looks up in a map to find the physical address. In general there is a different map for each process. [[src:volatility-docs#Basics / Memory layers]]
- A **Template** contains all the information you can know about the structure of an object without being populated by any data (its size, its members, how far into the structure a member lives). An **Object** is built by using a Template on a memory layer at a particular offset; once created, its data has been read from the layer and is not read again. [[src:volatility-docs#Basics / Templates and Objects]]
- A **Symbol** is often an address and a template. Volatility 3 reads symbols through a SymbolTable, uses the naming convention `module!symbol`, and reads them from its own JSON formatted file, which acts as an intermediary between Windows PDB files, Linux DWARF files and other formats. [[src:volatility-docs#Basics / Symbol Tables]]
- A **plugin** requests data from the user interface and uses it to carry out a specific form of analysis on the Context. Results are returned in a specific format, a **TreeGrid**, so consumers can handle the data without knowing its format. [[src:volatility-docs#Basics / Plugins]] [[src:volatility-docs#Basics / Output Renderers]]
- **Automagic** refers to setup tasks that establish the context in a way favorable to a plugin before it runs, for example taking a raw memory image and automatically providing an appropriate Intel translation layer and an accurate symbol table. [[src:volatility-docs#Basics / Automagic]]

For Linux, symbol tables can be found pre-generated in the volatility3-symbols repository, or created and placed under `volatility3/symbols`, where Volatility 3 detects them automatically. The `banners` plugin helps identify the kernel version and distribution from a memory dump. [[src:volatility-docs#Linux Tutorial / Procedure to create symbol tables for Linux]] [[src:volatility-docs#Linux Tutorial / banners]]

Representative Linux plugins: [[src:volatility-docs#Linux Tutorial / Listing plugins]]

| Plugin | Purpose |
|---|---|
| `linux.pslist` | Lists running processes with their PIDs and PPIDs |
| `linux.bash` | Recovers bash command history from memory |
| `linux.lsmod` | Displays loaded kernel modules |
| `linux.kmsg` | Reads messages from the kernel log buffer |
| `linux.elfs` | Lists all memory-mapped ELF files |
| `linux.check_creds` | Checks for suspicious credential structures |
| `linux.vmayarascan` | Scans process memory using YARA signatures |

Other plugins in the tutorial: `linux.boottime` gives the system boot time and is useful for establishing a timeline [[src:volatility-docs#Linux Tutorial / linux.boottime]]; `linux.pstree` presents the process hierarchy as a tree, helping to spot unexpected parent-child relationships [[src:volatility-docs#Linux Tutorial / linux.pstree]]; `linux.ip.Addr` and `linux.ip.Link` show network interface information [[src:volatility-docs#Linux Tutorial / linux.ip.Addr and linux.ip.Link]].

`linux.malfind` scans process memory for suspicious executable regions that may indicate code injection or malicious payloads. Key indicators: an anonymous mapping (not backed by a file) with `rwx` protection, unusual disassembly patterns such as repetitive `add` instructions or `nop`, and the process context. The tutorial says to use this plugin early in an investigation to flag processes for deeper inspection. [[src:volatility-docs#Linux Tutorial / linux.malfind]]

## The forensic process (NIST SP 800-86)

The forensic process comprises these basic phases: [[src:nist-sp800-86#16]]

1. **Collection**: identify, label, record and acquire data from the possible sources of relevant data, following guidelines and procedures that preserve the integrity of the data. It is typically done in a timely manner because dynamic data such as current network connections can be lost.
2. **Examination**: forensically process large amounts of collected data using a combination of automated and manual methods to assess and extract data of particular interest, while preserving the integrity of the data.
3. **Analysis**: analyze the results of the examination, using legally justifiable methods and techniques, to derive useful information that addresses the questions that were the impetus for the collection and examination.
4. **Reporting**: report the results of the analysis, which may include describing the actions used, determining what other actions need to be performed, and recommending improvements to policies, guidelines, procedures and tools.

The process transforms media into evidence: examination turns collected data into a format forensic tools can process, analysis turns data into information, and reporting uses the information, for example as evidence or actionable information. [[src:nist-sp800-86#25]] [[src:nist-sp800-86#26]]

### Collection

Data acquisition uses a three-step process: develop a plan to acquire the data, acquire the data, and verify the integrity of the acquired data. The plan prioritizes sources by likely value, volatility and the amount of effort required. [[src:nist-sp800-86#27]]

Integrity verification typically computes the message digest of the original and copied data and compares the digests to make sure they are the same. [[src:nist-sp800-86#28]]

If evidence may be needed for legal or internal disciplinary proceedings, a clearly defined **chain of custody** should be followed to avoid allegations of mishandling or tampering of evidence. It involves keeping a log of every person who had physical custody of the evidence, documenting their actions and at what time, storing the evidence securely, making a copy and performing examination and analysis using only the copied evidence, and verifying the integrity of the original and copied evidence. [[src:nist-sp800-86#28]]

### Examination

Examination assesses and extracts the relevant pieces of information from the collected data. Text and pattern searches can identify pertinent data, and a tool that determines the type of contents of each data file can identify files that merit further study or exclude files of no interest. [[src:nist-sp800-86#30]]

### Analysis

Analysis studies the extracted data to draw conclusions. It should include identifying people, places, items and events, and determining how they are related. It often correlates data among multiple sources (for example IDS log to host, host audit logs to a user account), and comparing system characteristics to known baselines can identify changes. [[src:nist-sp800-86#30]]

### Reporting

Reporting is the process of preparing and presenting the information resulting from the analysis phase. Factors include alternative explanations, audience consideration (law enforcement needs highly detailed reports, senior management might want a high-level overview) and actionable information. [[src:nist-sp800-86#30]] [[src:nist-sp800-86#31]]

### Working copies

During data collection the analyst should make multiple copies of the relevant files or filesystems, typically a master copy and a working copy, so the working copy can be used without affecting the originals. [[src:nist-sp800-86#37]]

## Investigation practice

Each item below is the fact an investigation question relies on. Read the artifact first, then match it to the fact.

### Hex dumps and `file` output that contradict a name

In a hex dump such as `xxd`, the first bytes at offset 0 are the signature and the right-hand column shows them as text. `4D 5A` (`MZ`) at the start of `invoice.pdf` is the Windows executable family signature, while a PDF starts with `25 50 44 46 2D` (`%PDF-`); `7F 45 4C 46` is ELF; JPEG files start with `FF D8 FF`. [[src:wiki-file-signatures#Overview]]

The zip signature `50 4B 03 04` (`PK`) covers formats based on zip, including docx, xlsx, jar, apk and epub, so `PK` at the start of an `.xlsx` or `.docx` is expected, but `PK` at the start of a `.pdf` is a mismatch. [[src:wiki-file-signatures#Overview]]

Rely on file headers, not file extensions, to identify content types. [[src:nist-sp800-86#47]]

`file` ignores the name and applies filesystem, magic and language tests. The printed type usually contains **text**, **executable** or **data**. An `executable` result on a document name is a mismatch. `data` means the file could not be identified (anything else, usually binary or non-printable), which is not a statement that it is harmless. A filesystem test reports an empty file as `empty`. [[src:man-file#DESCRIPTION top]] [[src:man-file#EXAMPLES top]]

### Reading `strings` output

`strings` prints printable character sequences (default minimum 4) and is mainly useful for determining the contents of non-text files. It only shows what is stored in the file; it does not run the program. A URL, an IP address or a shell command inside a binary is a lead to record and check. [[src:man-strings#DESCRIPTION top]]

`-t x` prints each string's offset in hexadecimal. `-e l` (16-bit littleendian) and `-e b` find wide character strings such as UTF-16, which the default single-byte search misses, so a `grep` for a URL can return nothing even though one is present. [[src:man-strings#OPTIONS top]]

### ExifTool on a recovered photo

`-G` prints the group name for each tag and `-s` prints tag names. A tag can be requested with its group, such as `-EXIF:CreateDate`, and `-GPS:All` (a group name plus `All`) extracts all tags of the GPS group. [[src:exiftool-docs#Input-output text formatting]] [[src:exiftool-docs#Tag operations]]

GPS tags include GPSLatitude, GPSLongitude and GPSDateTime. Options such as `-geotag` and `-tagsFromFile` write or copy tags, so they are not used on an evidence file. [[src:exiftool-docs#Special features]] [[src:exiftool-docs#Other]]

Metadata for digital camera graphics might include the camera make and model and the F-stop, flash and aperture settings. Only certain graphics files include metadata: JPEG-format graphics might, bitmap-format graphics cannot, so a bitmap with no Make, Model or GPS tags is expected, not proof that metadata was stripped. [[src:nist-sp800-86#46]]

### Hashing evidence before and after acquisition

After a backup or imaging, verify that the copied data is an exact duplicate of the original. A message digest is a hash that uniquely identifies data, and changing a single bit in the data causes a completely different digest, so any difference between two digests means the data differs. The two most commonly used algorithms are MD5 and SHA-1. [[src:nist-sp800-86#40]]

For a bit stream image: compute and record the digest of the original media before the image is made; after imaging, compute the digest of the copy and compare it with the original digest; compute the digest of the original again to verify that the imaging process did not alter the original media; document all results. [[src:nist-sp800-86#40]]

The digests should be stored on read-only or write-once media or printed, and then secured. [[src:nist-sp800-86#41]]

### Order of volatility

The plan for acquiring data prioritizes sources by likely value, volatility and the amount of effort required. In many cases, acquiring volatile data should be given priority over non-volatile data, but non-volatile data may also be somewhat dynamic, for example log files that are overwritten as new events occur. [[src:nist-sp800-86#27]]

Powering off a system or even disconnecting it from a network can eliminate the opportunity to collect volatile data. [[src:nist-sp800-86#53]]

Because volatile data changes over time, order matters. Analysts should first collect network connections and login sessions, because connections can time out and the list of users varies. The recommended order, first to last, is: network connections, login sessions, contents of memory, running processes, open files, network configuration, operating system time. [[src:nist-sp800-86#56]]

### Suspicious processes in Volatility output

`linux.pslist` lists active processes with PID, PPID, COMM and user and group identifiers; follow PPID values to walk up to a process's ancestors. [[src:volatility-docs#Linux Tutorial / linux.pslist]]

`linux.pstree` shows parent-child relationships and helps identify orphaned child processes, injected children under legitimate parents, and long chains of shell execution. Unexpected parent-child relationships are the thing to inspect. [[src:volatility-docs#Linux Tutorial / linux.pstree]]

In `linux.malfind` output, the key indicators are an anonymous mapping (not backed by a file) with `rwx` protection, which is often used for injected code and is uncommon for legitimate regions, and repetitive `add` instructions or `nop` in the disassembly. Consider the process context: a system service that should not have dynamic executable memory may be compromised. [[src:volatility-docs#Linux Tutorial / linux.malfind]]

### Autopsy: ingest modules versus the Timeline

Ingest modules analyze the data in a data source (hash calculation and lookup, keyword searching, web artifact extraction) and run in the background after you add a data source. The File Type ID module identifies files by signature, and the Extension Mismatch Detector depends on its results. [[src:autopsy-docs#Ingest Modules / Table of Contents]] [[src:autopsy-docs#File Types / Overview]]

The Timeline answers when-questions, such as when major web activity occurred or when external devices were plugged in. Open it in the Counts View to see how much activity occurred in a time frame (it does not show specific events), then use the Details View for that period to see which specific events happened or what occurred before or after a given event. [[src:autopsy-docs#Timeline / Table of Contents]] [[src:autopsy-docs#Timeline / Visualization Types]]

A case must be created before a data source is added, and the ingest configuration dialog appears immediately after you add one. [[src:autopsy-docs#Cases / Table of Contents]] [[src:autopsy-docs#Ingest Modules / Table of Contents]]
