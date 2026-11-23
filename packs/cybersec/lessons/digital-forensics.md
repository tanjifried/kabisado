---
title: A practical intro to digital forensics
summary: Locard's exchange principle, digital artifacts as witnesses, imaging, hashing and working on copies, then a simulated insider-threat case walked through with KAPE triage, Registry Explorer (SAM, NTUSER.DAT), LNK, jump lists, Prefetch, the USN journal and Zone.Identifier.
---

> **Note:** the source for this lesson is a machine transcript (Whisper speech-to-text, no captions exist). Tool and artifact names that were misheard have been written with their correct, well-known spelling (for example KAPE, SDelete, `OpenSavePidlMRU`, PECmd, MFTECmd). Where the machine transcript was garbled (the speaker's "refer URL" is the `ReferrerUrl` field; "aaa, bcdg" in the USN journal is read as the repeated-letter names aaa, bbb and so on to z), the reading is an interpretation, not a quote. Paths such as `C:\Windows\Prefetch` and `Software\Microsoft\Office\16.0\Word\File MRU` are spoken in the video as the presenter browses to them.

## Every interaction leaves a trace

Each time someone uses a phone, tablet, laptop or computer, they leave evidence behind. The presenter lists: program execution, file downloads, file and folder opening, physical location, browser usage (history, saved web forms), live chat sessions and emails found in active memory, and USB or other removable devices plugged in. All of it comes back to one fundamental forensic principle: **every interaction leaves a trace**. [[src:forensics-video#00:00]] [[src:forensics-video#00:45]]

## Locard's exchange principle

- Dr. Edmund Locard was a pioneer of modern forensic science, called the Sherlock Holmes of France in the early 20th century.
- **Locard's exchange principle** is the basis of essentially all forensic work: when any two objects come into contact, there is always a transfer of material between them (skin cells, fingerprints, dust, hair fibers), even if it is invisible to the naked eye.
- In the physical world, a suspect leaves shoe prints at a scene or carries away carpet fibers on their clothes. Whatever a criminal leaves, even unconsciously, is a silent witness against them. [[src:forensics-video#01:08]] [[src:forensics-video#02:09]]

The principle was coined long before computers, but it applies just as strongly to digital forensics. The exchange still happens; it just looks different. Instead of hair and fingerprints we have **digital artifacts**. [[src:forensics-video#02:33]]

## Digital artifacts are witnesses

Digital artifacts are individual witnesses that an examiner can interrogate, or interview, to piece together the story of what happened on a system. Examples named: registry keys updated, modified or deleted; system logs; **Prefetch** files (evidence of program execution); browser caching; shell items (shellbags) and link files; cloud databases; memory dumps; network connections. [[src:forensics-video#02:45]] [[src:forensics-video#03:09]]

Each witness tells only a fragment, and alone may look insignificant. The examiner **correlates** the artifacts, **validates** them against each other and uses the evidence to tell a story. The presenter cites sources that digital evidence appears in nearly 90% of crimes. This is the foundation of digital forensics and incident response (DFIR). [[src:forensics-video#03:40]] [[src:forensics-video#03:55]]

## Anti-forensics leaves its own traces

Threat actors, including an insider threat stealing classified data or intellectual property, cannot interact with a system without leaving evidence. Attempts to cover tracks create their own artifacts:

| Anti-forensic technique | What it leaves behind |
|---|---|
| Log clearing | Big gaping holes and gaps in a log file |
| File wiping or registry clearing tools | Very obvious indicators, if you know what to look for |
| Time stomping | Altered metadata that can be detected by digging into the system forensically |

[[src:forensics-video#04:10]]

## Case study: the BTK killer

Dennis Rader (the BTK killer) evaded law enforcement for decades. Rader was not caught by a fingerprint or DNA but by digital trace evidence. Rader asked investigators whether a floppy disk could be traced; police answered in a newspaper classified ad that it could not, so Rader mailed one. Forensic analysis of the disk found metadata, unknown to Rader, in a **deleted Microsoft Word document** still stored on it. The metadata referenced the church Rader was associated with and Rader's first name as the author. That single artifact, although circumstantial, exposed Rader's identity and focused police on the right suspect. [[src:forensics-video#04:54]] [[src:forensics-video#05:11]] [[src:forensics-video#06:11]]

## Forensically sound handling: imaging, copies and hashes

Physical evidence can be contaminated, degraded or mishandled, so law enforcement relies on packaging, acquisition procedures and **chain of custody** documentation to prove nothing changed between seizure and court. Examining physical evidence can itself alter it, and some tests are destructive, giving investigators only one chance. [[src:forensics-video#06:41]] [[src:forensics-video#07:12]]

Digital evidence still needs proper handling and chain of custody, but once data is acquired properly by creating a **forensic image**, all later analysis is **non-destructive**, because the examiner never works on the original media, only on an **exact bit-for-bit copy**. [[src:forensics-video#07:37]]

At imaging time a unique **hash value** is generated: a cryptographic fingerprint that acts as digital DNA. If even one bit changes, the hash is completely different. While the hash stays consistent, evidence integrity can be proven years later, however many times the image was examined. [[src:forensics-video#08:01]] [[src:forensics-video#08:13]]

There is no such thing as a full forensic analysis: there are too many witnesses. The examiner picks and chooses, validates and correlates, and can return to the evidence later to answer further questions or revalidate. [[src:forensics-video#08:38]] [[src:forensics-video#09:13]]

## The scenario: a simulated insider threat

The demo runs on a test bench machine. A user (named Andrew in the registry later, [[src:forensics-video#24:17]]) logs in, and the presenter notes that even signing in should be documented: knowing when a suspect last signed in puts us in the time range where relevant artifacts sit. [[src:forensics-video#09:34]]

**What the user does, in order:**

1. Log in with username and password.
2. Open the Windows Run dialog (Windows key + R) and type `cmd` to launch a command prompt.
3. Reopen Run and paste a URL, which launches the default browser (Edge).
4. Download a sample Word document, standing in for a classified document an insider should not copy out of the environment.
5. Open Word for the first time, browse to `Downloads` and open the file. Word opens it in Protected View; click **Enable Editing**.
6. Make a small edit, **Save As** over the same file, close and reopen Word, then accept the banner offering to return to the previous position.
7. Open Notepad from Run and open a hidden file, `Secret.txt`, under the user's `AppData\Local`.
8. Download SDelete, extract it, open an administrator command prompt and wipe `Secret.txt` with 26 passes.

[[src:forensics-video#09:34]] [[src:forensics-video#10:13]] [[src:forensics-video#11:14]] [[src:forensics-video#12:34]] [[src:forensics-video#16:22]] [[src:forensics-video#17:23]] [[src:forensics-video#19:44]]

### Run dialog, Protected View and the Windows common dialog

Windows remembers the last programs run from the Run dialog (a dropdown shows the history). This is stored in a registry artifact called **RunMRU**. Run can launch programs and also open URLs and other network resources. [[src:forensics-video#10:13]] [[src:forensics-video#11:14]]

Word opened the file in **Protected View** because it was downloaded from the web and the system knows that. Clicking Enable Editing leaves a registry trace and makes it a trusted document. [[src:forensics-video#12:34]] [[src:forensics-video#13:18]]

The **Windows common dialog box** (Browse, Open, Save As) is a pre-built, standardized dialog Windows gives any application for opening and saving files. It looks like Explorer, opens in a default folder, and its file-name dropdown lists previously saved documents. Windows remembering these things is a side effect that helps forensics. [[src:forensics-video#14:21]] [[src:forensics-video#15:21]]

### Type paths and SDelete

A useful artifact tracks what is typed into Explorer's location bar: **TypedPaths**. It can prove file or folder knowledge, opening a command prompt, or accessing an FTP server or network share. The presenter found that in recent Windows versions the key is sadly no longer being updated. Typing `cmd` into the location bar opens a command prompt at that location. [[src:forensics-video#18:38]] [[src:forensics-video#19:25]]

**SDelete** is a Sysinternals (Microsoft) command-line utility that securely deletes files, or frees disk space, by overwriting the data so it cannot be recovered. Often used in a malicious context. It needs an administrator command prompt; the demo runs `sdelete64.exe` with passes set to 26 against `Secret.txt`. More passes make more interesting artifacts. [[src:forensics-video#17:23]] [[src:forensics-video#18:08]] [[src:forensics-video#19:44]]

## Triage collection and the analysis machine

Acting as incident responders, the presenter collects a quick **triage image** of the important artifacts with **KAPE** (Kroll Artifact Parser and Extractor). It targets specific files, logs and registry hives and runs quickly, the whole point of live triage compared with capturing a full disk image. The output is a container file. [[src:forensics-video#20:43]] [[src:forensics-video#21:15]]

The image is then moved to an **analysis machine**. Never do analysis on the evidence or target machine. [[src:forensics-video#21:38]]

**Analysis workflow in the demo:** the presenter forms a mental timeline and investigative questions, not a full analysis. The artifacts are examined in this order: SAM hive (last login) → `NTUSER.DAT` (RunMRU, RecentDocs, Word File MRU, Trust Records, Reading Locations, ComDlg32) → LNK files → Prefetch (with PECmd) → USN journal (with MFTECmd and Timeline Explorer). [[src:forensics-video#21:56]] [[src:forensics-video#22:27]]

## Registry Explorer and the SAM hive

**Registry Explorer** is Eric Zimmerman's registry viewer. Load a hive with File, Load Hive. Core system hives are under `Windows\System32\Config`. The **SAM** hive, at `SAM\Domains\Account\Users`, lists local user accounts in a cryptic format; Registry Explorer's built-in **user accounts plugin** rolls them into columns, including **last login time**, group membership, account creation time and user identifier. Here Andrew's last login was 2026-02-11 23:55:26 UTC. The aim is not to master the tool but to know these artifacts exist. [[src:forensics-video#22:27]] [[src:forensics-video#23:28]] [[src:forensics-video#24:31]]

## NTUSER.DAT: dirty hives and bookmarks

File and folder access and program execution live in the per-user hive, `NTUSER.DAT`, at `C:\Users\<user>\NTUSER.DAT`. Registry Explorer may warn of a **dirty hive**: Windows writes transaction log files alongside the hive to buffer changes before they are committed. Supply the log files so the tool replays them, save the **clean hive** (the demo uses the desktop), and load that. [[src:forensics-video#24:31]] [[src:forensics-video#25:31]]

Registry Explorer's **bookmarks** at the top list many common registry locations for an investigation and jump straight to them, saving manual browsing of keys. [[src:forensics-video#25:47]]

### RunMRU

The **RunMRU** key stores the most recently used commands typed in the Run dialog. The demo shows `notepad`, the URL and `cmd`. The MRU list gives the order, and the key's last written time is attributed to the most recent entry (notepad), telling us when it was last executed from Run. [[src:forensics-video#26:00]] [[src:forensics-video#26:32]]

### RecentDocs

**RecentDocs** stores a history of recently opened files. Subkeys correspond to file extensions (docx, txt, zip) and folders, each with an MRU list value recording the order of access. The main key tracks about 150 recent files; extension subkeys keep about 20 each. Registry Explorer rolls them up and, sorted by opened-on date, shows `Secret.txt` and the downloaded docx. The most recent file per extension gets a last-opened timestamp. There are many caveats with these keys and their last-write times. [[src:forensics-video#26:53]] [[src:forensics-video#27:32]] [[src:forensics-video#27:51]]

### Word File MRU

Office artifacts are plentiful. In the user hive, under `Software\Microsoft\Office\16.0\Word\File MRU` (browsed by hand, no bookmark ships for it), the **Word File MRU** key lists the most recently opened Word documents with the order of access and a last open time. Unlike RecentDocs it gives the **full path**, here `C:\Users\Andrew\Downloads`, not just the file name. [[src:forensics-video#28:34]] [[src:forensics-video#29:19]]

### Trust Records

Under `...\Word\Security\Trusted Documents\Trust Records`, Office records documents the user marked as trusted. Word opened the file in Protected View, needing Enable Editing, because the file was downloaded from the internet and marked with an alternate data stream **Zone.Identifier**. The key gives the document location and a timestamp. [[src:forensics-video#29:34]] [[src:forensics-video#30:04]]

### Reading Locations

When Word offers to return to the last position, that is tracked under `...\Word\Reading Locations`. Each document gets a subkey (such as Document 0); open it to see its path. The date and time are when the document was **last closed**, when the key is updated, so it pairs with File MRU (open time) to work out **how long a document was open**. [[src:forensics-video#30:35]]

The **Position** value shows where the user stopped reading:

- The first, longer number is the unique identifier of the paragraph at the top of the screen.
- The second number is the character offset from the start of the document to the topmost visible line (needs manual validation).

To decode the first value: [[src:forensics-video#31:34]] [[src:forensics-video#31:56]]

1. Copy the long number from the Position value.
2. Paste it into **CyberChef** and convert it to base 16 (hex).
3. Open the `.docx` with **7-Zip**: a docx file is really an archive.
4. Open `word\document.xml`.
5. Search (Ctrl+F) for the hex string to land on the paragraph ID.

[[src:forensics-video#32:37]] [[src:forensics-video#33:10]]

> **Correction:** the presenter says both docx and doc files are archives. Only the newer `.docx` (Office Open XML) format is a ZIP archive; the legacy binary `.doc` is not.

An easier option is to copy the document to the analysis machine, edit your own registry to match the position value and open it: Word's banner jumps to the user's last scroll position. [[src:forensics-video#32:18]]

### ComDlg32

The **ComDlg32** (common dialog 32) key has two especially important subkeys: [[src:forensics-video#33:46]]

| Subkey | Records |
|---|---|
| `OpenSavePidlMRU` | Most recently used file paths in Open and Save dialogs (the file-name dropdown), with a last opened or saved timestamp |
| `LastVisitedPidlMRU` | Recently accessed folder locations per executable: where an application last saved to or opened from. Can prove file knowledge and application execution |

[[src:forensics-video#34:00]] [[src:forensics-video#34:36]]

## LNK files, LECmd and jump lists

An **LNK** file is a Windows shortcut pointing to another file, folder or program. Forensically it reveals user activity such as file access, with timestamps, file paths and device information, **even if the original file has since been deleted**. They are found under `AppData\Roaming\Microsoft\Windows\Recent` in the user's profile. The demo shows shortcuts to the docx, the URL and `Secret.txt`. **LECmd** (the LNK Explorer command line) parses them and extracts more shell item metadata and timestamps. [[src:forensics-video#35:04]] [[src:forensics-video#35:42]]

**Jump lists** show up as the **automatic** and **custom destination** folders, noted but not explored. [[src:forensics-video#36:13]]

## Prefetch and PECmd

**Prefetch** is a Windows feature that stores execution artifacts in `.pf` files to speed up application loading. In the demo the presenter browses to `C:\Windows\Prefetch` in the mounted image. They record program execution times, run counts and referenced file paths. Even just the file names reveal use: the KAPE run, MS Edge, `notepad.exe`, `winword.exe` and `sdelete64.exe`. [[src:forensics-video#36:22]] [[src:forensics-video#36:56]]

Generally, the Prefetch file's **created** time is the first execution and its **modified** time is the most recent execution, with many caveats to validate elsewhere. [[src:forensics-video#37:43]]

**PECmd** (Prefetch Explorer command line) parses a `.pf` file. The output includes file system timestamps, an embedded **last run** time and the **run count** (1 for SDelete, so run once). A prefetch file keeps up to the last **eight** run times; with the file's creation timestamp that gives up to **nine** run times per application. [[src:forensics-video#38:34]] [[src:forensics-video#39:10]]

Because Prefetch records the volume, folders and files touched while loading, the SDelete output shows the executable (marked executable equals true) with its full path, run from Andrew's `Downloads`, and at the bottom a reference to `Secret.txt` and where it used to exist. When a wiping tool appears, this helps identify which files were wiped: SDelete most likely opened a handle on the file. [[src:forensics-video#39:45]] [[src:forensics-video#40:16]] [[src:forensics-video#40:45]]

## USN journal, MFTECmd and Timeline Explorer

The **USN (update sequence number) journal** is like an aircraft black box: a Windows system log recording **all changes made to files on an NTFS volume**. It gives a chronological timeline of file creations, changes, deletions and renames. [[src:forensics-video#41:00]] [[src:forensics-video#41:20]]

**MFTECmd** parses the USN journal from the mounted image, referencing the **MFT** for context, and exports **CSV** files (an MFT output and a USN output). The CSVs are opened in **Timeline Explorer**, another Eric Zimmerman tool, where filters and columns narrow results. [[src:forensics-video#41:42]] [[src:forensics-video#42:00]]

### Zone.Identifier (mark of the web)

In the MFT output, the **is ADS** column (alternate data stream) filtered to the docx shows the **Zone.Identifier** stream, the **mark of the web**, for the downloaded files (the docx and SDelete). Its contents show the **ReferrerUrl**, which is where the user came from (for the docx, `view.officeapps.live.com`), and the **HostUrl**, the actual URL hosting the downloaded file. For SDelete the referrer is the Microsoft site and the host URL is where `sdelete.zip` came from. [[src:forensics-video#42:14]] [[src:forensics-video#42:51]] [[src:forensics-video#43:20]]

### SDelete's signature in the USN journal

Filtering the USN output on **extension** reveals odd extensions: `.aaa`, `.bbb`, and so on through the alphabet. For each of the 26 passes the wiping tool overwrites the file with patterned data, and the USN journal shows a file with repeated-letter names. (The machine transcript garbles the exact file name the presenter reads out.) [[src:forensics-video#43:53]] [[src:forensics-video#44:41]]

To read the whole story, take the **entry number** (2145 in the demo), clear the filters and search for that entry number. In order you see: a New Text Document renamed to `secret.txt`, then the renames from aaa through to z, and finally the **record number reallocated (reused) in the MFT**. This is the havoc file wiping tools cause in the black box. [[src:forensics-video#44:54]] [[src:forensics-video#45:12]]

## The investigative mindset

Be curious. Ask questions, form hypotheses, then find the answers. When an operating system shows saved history or a dropdown storing old data, ask where that information is stored and why: it may be a valuable artifact. Forecast user and malicious actions, research where traces are stored and validate them. As Locard taught, every action leaves trace evidence that can tell the story. [[src:forensics-video#45:55]] [[src:forensics-video#46:34]]
