---
title: "Linux for Hackers: the terminal"
summary: Why a hacker needs Linux, the difference between the Linux kernel and a distribution such as Parrot OS or Kali, why servers and hackers favour it, the GUI versus the terminal, and the first commands pwd, ls, cd and cd .. compared with a file manager.
---

## Why learn Linux

The presenter opens the series by saying that anyone who wants to become a hacker must know Linux. It is a required foundational skill and a prerequisite to doing anything in hacking. Although the series is called Linux for Hackers, most of it is Linux for everyone, and the aim is to give the foundations needed to start hacking. [[src:linux-video#00:00]] [[src:linux-video#00:21]]

## The free lab

You start using Linux straight away, in the browser, through a free Linux lab provided by the series sponsor Hack The Box Academy. [[src:linux-video#00:33]]

| Step | What the presenter does |
|---|---|
| Sign up | Create an account on Hack The Box Academy. The account starts with 30 cubes. |
| Cubes | Cubes are the currency used to unlock a course. |
| Pick the module | Open Modules, then All modules, and find **Linux Fundamentals**. It costs 10 cubes. |
| Refund | Finishing the module returns 10 cubes, so it is effectively free. |
| Start the machine | At the bottom of the module page, under "your workstation", click Start Instance, wait, then click Interact to launch the Linux box in the browser. |

[[src:linux-video#01:13]] [[src:linux-video#01:33]] [[src:linux-video#01:48]] [[src:linux-video#02:05]] [[src:linux-video#02:26]]

The sponsor, Hack The Box Academy, is described as a guided IT security platform, and the commands in the video are covered in depth there. [[src:linux-video#10:55]]

The browser machine is a personal Linux playground, which Hack The Box calls a "pwnbox". The goals of the episode are to explain what Linux is and to start using the first terminal commands. [[src:linux-video#02:35]] [[src:linux-video#02:44]]

## Operating system, kernel and distribution

The machine in the browser runs **Parrot OS**, a distribution of Linux that is an operating system built for hacking. [[src:linux-video#03:02]]

- **OS** stands for operating system, as in Windows, macOS, iOS and Android. It is the software we interact with to make the computer do things.
- Asked which operating system you are running, the answer here is Parrot OS, and Parrot OS uses Linux, more specifically the **Linux kernel**.

[[src:linux-video#03:12]] [[src:linux-video#03:22]]

Linux is technically not an operating system; it is a **kernel**, and operating systems are built on top of it. So Parrot OS is only one flavour, or **distribution**, of Linux. Others named are Kali Linux, Ubuntu, CentOS and Debian, and each uses a version of the Linux kernel. The kernel is part of the OS, but it is not the OS. [[src:linux-video#03:34]] [[src:linux-video#03:40]] [[src:linux-video#03:48]]

The kernel has the important job of interfacing with the hardware: the CPU, RAM and hard drive. [[src:linux-video#03:50]]

When the hacker wants to run a tool such as nmap, they click to run it. The OS (Parrot OS) asks the Linux kernel for hardware resources, and the kernel sets them up. The kernel is therefore the middle man between the application, the OS and the hardware. For simplicity people just say "Linux" and name the flavour, for example Parrot OS. [[src:linux-video#04:02]] [[src:linux-video#04:13]] [[src:linux-video#04:19]]

| Term | Meaning in the video |
|---|---|
| Operating system | The software we interact with to make the computer do things (Windows, macOS, iOS, Android, Parrot OS) |
| Linux kernel | The core part that interfaces with the CPU, RAM and hard drive and sits between the OS and the hardware |
| Distribution (flavour) | An operating system built on the Linux kernel: Parrot OS, Kali Linux, Ubuntu, CentOS, Debian |

**Correction:** near the end of the video the presenter summarises Linux as "both a kernel and an operating system". Earlier the presenter says, more precisely, that Linux is a kernel and that operating systems built on it are distributions. [[src:linux-video#10:28]] [[src:linux-video#03:34]]

## Why Linux

Windows and macOS are the alternatives. The presenter's reasons for Linux are: [[src:linux-video#04:25]]

- It is **open source**, which means it is open and free to use and redistribute. That is why people can make distributions such as Parrot OS. [[src:linux-video#04:34]]
- It is traditionally faster and more secure, which is why most websites and servers in the world use Linux as their operating system. [[src:linux-video#04:46]]
- It is also why hackers use Linux: most of the hacking tools out there are Linux based. [[src:linux-video#04:53]]

## GUI versus terminal

The Parrot OS desktop has a **GUI**, a graphical user interface with icons, a dock and menus. Linux can be used this way, but it was not meant to be. To get the real power of Linux you use the **terminal**, also called the **command line**. [[src:linux-video#05:02]] [[src:linux-video#05:19]]

The terminal can look scary to someone who has only used a GUI. The presenter's plan is to wean the learner off the GUI slowly by teaching a few commands and running the GUI and the terminal side by side. [[src:linux-video#05:41]] [[src:linux-video#05:50]]

## First commands, compared with the file manager

For each command the presenter does something in the GUI file manager (the home directory window) and then the same thing in the terminal. [[src:linux-video#06:02]]

| What you want | In the GUI | In the terminal |
|---|---|---|
| Know where you are | You can see the folder you are in | `pwd` |
| See what is here | You see the folders and files in the window | `ls` |
| Go into a folder | Double-click the folder | `cd <directory>` |
| Go back | Click the back button | `cd ..` |

[[src:linux-video#06:11]] [[src:linux-video#07:03]] [[src:linux-video#08:26]]

### pwd: where am I

The GUI always shows where you are, but the terminal does not, so the first command is `pwd`. It stands for **print working directory**. It prints the full path of your current location, here the home directory and then the user directory inside it. That is the same location the GUI is showing. [[src:linux-video#06:02]] [[src:linux-video#06:27]]

```bash
pwd
```

### ls: what is here

The GUI window shows folders such as Desktop, Documents, Downloads and Templates, but the terminal shows nothing yet. `ls` stands for **list**. It lists the contents of the current working directory, which is what the GUI window displays. [[src:linux-video#07:03]]

```bash
ls
```

### cd: go into a directory

In the GUI you double-click a folder to look inside it. In the terminal you use `cd`, which stands for **change directory**, followed by a space and the directory to move to. The presenter notes that anything can be done in the terminal and that it is faster. [[src:linux-video#07:28]] [[src:linux-video#07:44]]

```bash
cd Desktop
```

To check that it worked, run `pwd` again, which shows that you drilled down into the desktop folder, and then `ls` to list what is on the desktop. [[src:linux-video#08:05]]

The three commands so far: `pwd` shows where you are, `ls` shows what is around you in your directory, and `cd` changes where you are. [[src:linux-video#08:26]]

### cd ..: go back

The GUI has a back button. In the terminal you type `cd`, a space, and `..` (dot dot). That moves you back from the desktop folder to the home user directory, which `pwd` confirms. [[src:linux-video#08:35]] [[src:linux-video#08:50]] [[src:linux-video#09:10]]

```bash
cd ..
pwd
```

### The root of the file system

Repeating `cd ..` keeps going backwards. From the user directory it goes to `/home`, and once more it reaches a single forward slash `/`. This is the **root of the file system**, the end of the path, and `ls` there lists the root directory's contents. The presenter only shows this for fun and says it will be covered later. [[src:linux-video#09:10]] [[src:linux-video#09:30]] [[src:linux-video#09:41]]

The closing quiz asks which command or commands would take you from the root back to the starting directory, either one command or two. The video does not give the answer, so it is left as a comment prompt. [[src:linux-video#10:09]]

## Recap

The video covers what Linux is, both as a kernel and as the operating systems built on it, and why it is popular with hackers, along with the first terminal commands `pwd`, `ls` and `cd`. [[src:linux-video#10:28]]
