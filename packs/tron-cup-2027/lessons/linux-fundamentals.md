---
title: Linux Fundamentals and the Terminal
summary: "Level: Beginner. The everyday Linux command line for a defender: ls, cd (and pwd), cat, grep, find, chmod, ps, ss, ip, systemctl, journalctl, sudo and SSH, with the options each man page names."
---

Every command below is documented in its own manual page. A man page names the command (NAME), shows its usage (SYNOPSIS) and explains it (DESCRIPTION). In a synopsis, square brackets such as `[OPTION]...` mark optional parts, and `...` means the part can repeat. Options that start with one dash are short options; options that start with two dashes are long options.

## ls: list directory contents

`ls` lists directory contents. Its synopsis is `ls [OPTION]... [FILE]...`. It lists information about the FILEs, using the current directory by default, and sorts entries alphabetically unless a sort option is given. [[src:linux-man-pages#ls / NAME]] [[src:linux-man-pages#ls / SYNOPSIS]] [[src:linux-man-pages#ls / DESCRIPTION]]

### Hidden entries

Names that start with a dot are ignored by default. Two options change that. [[src:linux-man-pages#ls / DESCRIPTION]]

| Option | Effect |
|---|---|
| `-a`, `--all` | do not ignore entries starting with `.` |
| `-A`, `--almost-all` | do not list implied `.` and `..` |

[[src:linux-man-pages#ls / DESCRIPTION]]

### Long listing

`-l` uses a long listing format. With `-l` and `-s`, `-h` (`--human-readable`) prints sizes like 1K 234M 2G. `-n` is like `-l` but lists numeric user and group IDs. [[src:linux-man-pages#ls / DESCRIPTION]]

### Sorting and recursion

| Option | Effect |
|---|---|
| `-S` | sort by file size, largest first |
| `-t` | sort by time, newest first |
| `-r`, `--reverse` | reverse order while sorting |
| `-U` | do not sort directory entries |
| `-R`, `--recursive` | list subdirectories recursively |
| `-d`, `--directory` | list directories themselves, not their contents |
| `-1` | list one file per line |

[[src:linux-man-pages#ls / DESCRIPTION]]

The exit status of `ls` is 0 if OK, 1 for minor problems (for example, cannot access a subdirectory), and 2 for serious trouble (for example, cannot access a command-line argument). [[src:linux-man-pages#ls / DESCRIPTION]]

## pwd and cd: where you are and moving around

`pwd` prints the absolute pathname of the current working directory. The `-P` option prints a path without symbolic links; `-L` allows symbolic links in the printed path. [[src:bash-builtins#4.1 Bourne Shell Builtins ¶]]

`cd` is one of the shell builtin commands inherited from the Bourne Shell and implemented as specified by the POSIX standard. It changes the current working directory to the given directory. If no directory is supplied, the value of the `HOME` shell variable is used. [[src:bash-builtins#4.1 Bourne Shell Builtins ¶]]

If the directory is `-`, it is converted to `$OLDPWD` before the change. When the change succeeds, `cd` sets `PWD` to the new directory and sets `OLDPWD` to the directory you were in before. The return status is zero if the directory is successfully changed, non-zero otherwise. [[src:bash-builtins#4.1 Bourne Shell Builtins ¶]]

`..` stands for the parent: `cd` handles it by removing the immediately preceding pathname component. By default symbolic links are resolved after `..` is processed (`-L`); with `-P` they are resolved first and not followed. [[src:bash-builtins#4.1 Bourne Shell Builtins ¶]]

## cat: concatenate files

`cat` is described as "concatenate files and print on the standard output". Its synopsis is `cat [OPTION]... [FILE]...`. With no FILE, or when FILE is `-`, it reads standard input. [[src:man-cat#NAME]] [[src:man-cat#SYNOPSIS]] [[src:man-cat#DESCRIPTION]]

| Option | Effect |
|---|---|
| `-n`, `--number` | number all output lines |
| `-b`, `--number-nonblank` | number nonempty output lines, overrides `-n` |
| `-s`, `--squeeze-blank` | suppress repeated empty output lines |
| `-E`, `--show-ends` | display `$` or `^M$` at end of each line |
| `-T`, `--show-tabs` | display TAB characters as `^I` |
| `-A`, `--show-all` | equivalent to `-vET` |

[[src:man-cat#DESCRIPTION]]

Example from the page: `cat f - g` outputs the contents of f, then standard input, then the contents of g. [[src:man-cat#EXAMPLES]]

## grep: print lines that match patterns

`grep` prints lines that match patterns. Its first synopsis form is `grep [OPTION]... PATTERNS [FILE]...`. It searches each FILE and prints each line that matches a pattern. Typically PATTERNS should be quoted in a shell command. A FILE of `-` stands for standard input. If no FILE is given, recursive searches examine the working directory and nonrecursive searches read standard input. [[src:linux-man-pages#grep / NAME]] [[src:linux-man-pages#grep / SYNOPSIS]] [[src:linux-man-pages#grep / DESCRIPTION]]

### Pattern syntax

| Option | PATTERNS are interpreted as |
|---|---|
| `-G`, `--basic-regexp` | basic regular expressions (BREs); the default |
| `-E`, `--extended-regexp` | extended regular expressions (EREs) |
| `-F`, `--fixed-strings` | fixed strings, not regular expressions |
| `-P`, `--perl-regexp` | Perl-compatible regular expressions (PCREs) |

[[src:linux-man-pages#grep / OPTIONS]]

A regular expression is a pattern that describes a set of strings. [[src:linux-man-pages#grep / REGULAR EXPRESSIONS]]

### Matching control

| Option | Effect |
|---|---|
| `-i`, `--ignore-case` | ignore case distinctions in patterns and input data |
| `-v`, `--invert-match` | invert the sense of matching, to select non-matching lines |
| `-w`, `--word-regexp` | select only lines containing matches that form whole words |
| `-x`, `--line-regexp` | select only matches that exactly match the whole line |
| `-e PATTERNS` | use PATTERNS as the patterns; protects a pattern beginning with `-` |

[[src:linux-man-pages#grep / OPTIONS]]

### Output control

| Option | Effect |
|---|---|
| `-c`, `--count` | suppress normal output; print a count of matching lines for each input file |
| `-l`, `--files-with-matches` | print the name of each input file from which output would normally have been printed |
| `-L`, `--files-without-match` | print the name of each input file from which no output would normally have been printed |
| `-o`, `--only-matching` | print only the matched (non-empty) parts of a matching line |
| `-q`, `--quiet` | do not write anything to standard output; exit immediately with zero status if any match is found |
| `-n`, `--line-number` | prefix each line of output with its 1-based line number |
| `-H`, `--with-filename` / `-h`, `--no-filename` | print, or suppress, the file name for each match |

[[src:linux-man-pages#grep / OPTIONS]]

### Context lines

`-A NUM` prints NUM lines of trailing context after matching lines, `-B NUM` prints NUM lines of leading context before them, and `-C NUM` prints NUM lines of output context. A line containing a group separator (`--`) is placed between contiguous groups of matches. [[src:linux-man-pages#grep / OPTIONS]]

### Searching directories

`-r` (`--recursive`) reads all files under each directory, recursively, following symbolic links only if they are on the command line. `-R` (`--dereference-recursive`) also reads recursively but follows all symbolic links, unlike `-r`. `--include=GLOB` and `--exclude=GLOB` select files by base name. [[src:linux-man-pages#grep / OPTIONS]]

### Exit status

Normally the exit status is 0 if a line is selected, 1 if no lines were selected, and 2 if an error occurred. [[src:linux-man-pages#grep / EXIT STATUS]]

The page's example `grep -n -- 'f.*\.c$' *g*.h /dev/null` uses `-n` for line numbers and `--` so that expansions starting with `-` are treated as file names. It also notes that regular expression syntax differs from the globbing syntax the shell uses for file names. [[src:linux-man-pages#grep / EXAMPLE]]

## find: search for files in a directory hierarchy

`find` searches for files in a directory hierarchy. Its synopsis is `find [-H] [-L] [-P] [-D debugopts] [-Olevel] [starting-point...] [expression]`. GNU find searches the tree rooted at each starting-point by evaluating the expression from left to right. If no starting-point is specified, `.` is assumed. [[src:linux-man-pages#find / NAME]] [[src:linux-man-pages#find / SYNOPSIS]] [[src:linux-man-pages#find / DESCRIPTION]]

`-P` never follows symbolic links and is the default; `-L` follows them. If no expression is given, `-print` is used. [[src:linux-man-pages#find / OPTIONS]]

### The expression

The part of the command line after the starting points is the expression, "a kind of query specification". It is made of five kinds of item. [[src:linux-man-pages#find / EXPRESSION]]

| Kind | What it does | Example from the page |
|---|---|---|
| Tests | return true or false, usually based on a property of the file | `-empty` |
| Actions | have side effects and return true or false | `-print` |
| Global options | affect tests and actions anywhere on the command line; always return true | `-depth` |
| Positional options | affect only tests or actions that follow them; always return true | `-regextype` |
| Operators | join the other items; where one is missing, `-a` is assumed | `-o` (OR), `-a` (AND) |

[[src:linux-man-pages#find / EXPRESSION]]

### Common tests

| Test | True when |
|---|---|
| `-name pattern` | the base of the file name (path with leading directories removed) matches the shell pattern |
| `-iname pattern` | like `-name`, but the match is case insensitive |
| `-type c` | the file is of type c: `d` directory, `f` regular file, `l` symbolic link, `s` socket, `p` named pipe (FIFO), `b` block special, `c` character special |
| `-user uname` | the file is owned by user uname |
| `-group gname` | the file belongs to group gname |
| `-mtime n` | the file's data was last modified less than, more than or exactly n*24 hours ago |
| `-size n[cwbkMG]` | the file uses less than, more than or exactly n units of space, rounding up |

[[src:linux-man-pages#find / EXPRESSION]]

A numeric argument n can be given as `+n` for greater than n, `-n` for less than n, and `n` for exactly n. For `-size`, the suffixes are `c` bytes, `k` kibibytes, `M` mebibytes, `G` gibibytes, `w` two-byte words and `b` 512-byte blocks (the default). [[src:linux-man-pages#find / EXPRESSION]]

The `-name` pattern is a shell pattern, so it should be quoted to protect it from expansion by the shell. [[src:linux-man-pages#find / EXPRESSION]]

### Permission tests

| Form | Matches |
|---|---|
| `-perm mode` | permission bits exactly mode |
| `-perm -mode` | all of the permission bits mode are set |
| `-perm /mode` | any of the permission bits mode are set |

[[src:linux-man-pages#find / EXPRESSION]]

### Actions

`-print` prints the full file name on the standard output, followed by a newline. `-print0` is the safer choice when the output is read by another program, because file names might contain a newline. `-exec command ;` runs the command once for each matched file, and `{}` is replaced by the current file name. `-exec command {} +` instead appends the selected file names to the end of the command line, so the command is invoked far fewer times. [[src:linux-man-pages#find / EXPRESSION]]

`-maxdepth levels` descends at most that many levels of directories below the starting points; `-mindepth levels` skips tests and actions at levels less than that. [[src:linux-man-pages#find / EXPRESSION]]

Example from the page: `find . -type f -exec file '{}' \;` runs `file` on every file in or below the current directory. [[src:linux-man-pages#find / EXAMPLES]]

`find` exits with status 0 if all files are processed successfully and greater than 0 if errors occur. [[src:linux-man-pages#find / EXIT STATUS]]

## chmod: change file mode bits

`chmod` changes file mode bits. Synopses: `chmod [OPTION]... MODE[,MODE]... FILE...`, `chmod [OPTION]... OCTAL-MODE FILE...` and `chmod [OPTION]... --reference=RFILE FILE...`. The mode can be a symbolic representation of changes or an octal number. [[src:linux-man-pages#chmod / NAME]] [[src:linux-man-pages#chmod / SYNOPSIS]] [[src:linux-man-pages#chmod / DESCRIPTION]]

### Symbolic modes

The format of a symbolic mode is `[ugoa...][[-+=][perms...]...]`. Multiple symbolic modes are separated by commas. [[src:linux-man-pages#chmod / DESCRIPTION]]

| Part | Letter | Meaning |
|---|---|---|
| Who | `u` | the user who owns the file |
| Who | `g` | other users in the file's group |
| Who | `o` | other users not in the file's group |
| Who | `a` | all users |
| Operator | `+` | add the selected bits to the existing bits |
| Operator | `-` | remove them |
| Operator | `=` | add them and remove unmentioned bits |
| Permission | `r` | read |
| Permission | `w` | write |
| Permission | `x` | execute (or search for directories) |
| Permission | `s` | set user or group ID on execution |
| Permission | `t` | restricted deletion flag or sticky bit |

[[src:linux-man-pages#chmod / DESCRIPTION]]

### Octal modes

A numeric mode is from one to four octal digits (0-7), derived by adding up bits with values 4, 2 and 1. Omitted digits are assumed to be leading zeros. Per the page, the first digit selects the set user ID (4), set group ID (2) and restricted deletion or sticky (1) attributes. The second digit gives the permissions of the file's owner, the third those of other users in the file's group, and the fourth those of other users not in the file's group, each as read (4), write (2) and execute (1). [[src:linux-man-pages#chmod / DESCRIPTION]]

### Special bits and options

For directories, the restricted deletion flag prevents unprivileged users from removing or renaming a file in the directory unless they own the file or the directory; it is commonly found on world-writable directories like `/tmp`. [[src:linux-man-pages#chmod / RESTRICTED DELETION FLAG OR STICKY BIT]]

For directories, `chmod` preserves set-user-ID and set-group-ID bits unless you say otherwise; they can be set or cleared with symbolic modes like `u+s` and `g-s`. [[src:linux-man-pages#chmod / SETUID AND SETGID BITS]]

| Option | Effect |
|---|---|
| `-R`, `--recursive` | change files and directories recursively |
| `-v`, `--verbose` | output a diagnostic for every file processed |
| `-c`, `--changes` | like verbose but report only when a change is made |
| `--reference=RFILE` | use RFILE's mode instead of specifying MODE values |

[[src:linux-man-pages#chmod / OPTIONS]]

`chmod` does not change the permissions of symbolic links; for a symbolic link on the command line it changes the permissions of the pointed-to file. [[src:linux-man-pages#chmod / DESCRIPTION]]

The shell builtin `umask` sets the shell process's file creation mask. Each number of an octal umask is subtracted from 7, so a umask of 022 results in permissions of 755. [[src:bash-builtins#4.1 Bourne Shell Builtins ¶]]

## ps: report a snapshot of the current processes

`ps` reports a snapshot of the current processes. Its synopsis is `ps [option ...]`. It displays information about a selection of the active processes; for a repetitive update, use `top` instead. [[src:linux-man-pages#ps / NAME]] [[src:linux-man-pages#ps / SYNOPSIS]] [[src:linux-man-pages#ps / DESCRIPTION]]

This version accepts three kinds of options. [[src:linux-man-pages#ps / DESCRIPTION]]

| Style | Rule | Example |
|---|---|---|
| Unix options | may be grouped and must be preceded by a dash | `ps -ef` |
| BSD options | may be grouped and must not be used with a dash | `ps ax` |
| GNU long options | preceded by two dashes | `--forest` [[src:linux-man-pages#ps / OUTPUT MODIFIERS]] |

[[src:linux-man-pages#ps / DESCRIPTION]] [[src:linux-man-pages#ps / EXAMPLES]]

By default, `ps` selects all processes with the same effective user ID as the current user and associated with the same terminal as the invoker. It displays PID (process ID), TTY (the terminal), TIME (cumulated CPU time) and CMD (the executable name), and output is unsorted. [[src:linux-man-pages#ps / DESCRIPTION]]

To see every process on the system: `ps -e`, `ps -ef` or `ps -eF` (standard syntax) or `ps ax` or `ps axu` (BSD syntax). `-A` is identical to `-e`. To print a process tree: `ps -ejH` or `ps axjf`. [[src:linux-man-pages#ps / EXAMPLES]] [[src:linux-man-pages#ps / SIMPLE PROCESS SELECTION]]

`-C cmdlist` selects by command name, `-p pidlist` selects by PID, and `-u userlist` selects by effective user ID or name. [[src:linux-man-pages#ps / PROCESS SELECTION BY LIST]]

### Process state codes

The STAT column describes the state of a process. [[src:linux-man-pages#ps / PROCESS STATE CODES]]

| Code | Meaning |
|---|---|
| `D` | uninterruptible sleep (usually I/O) |
| `R` | running or runnable (on run queue) |
| `S` | interruptible sleep (waiting for an event to complete) |
| `T` | stopped by job control signal |
| `Z` | defunct ("zombie") process, terminated but not reaped by its parent |

[[src:linux-man-pages#ps / PROCESS STATE CODES]]

## ss: investigate sockets

`ss` is "another utility to investigate sockets". Its synopsis is `ss [options] [ FILTER ]`. It is used to dump socket statistics, shows information similar to netstat, and can display more TCP and state information than other tools. [[src:linux-man-pages#ss / NAME]] [[src:linux-man-pages#ss / SYNOPSIS]] [[src:linux-man-pages#ss / DESCRIPTION]]

When no option is used, `ss` displays a list of open non-listening sockets (for example TCP, UNIX and UDP) that have established connections. [[src:linux-man-pages#ss / OPTIONS]]

| Option | Effect |
|---|---|
| `-l`, `--listening` | display only listening sockets (omitted by default) |
| `-a`, `--all` | display both listening and non-listening sockets |
| `-t`, `--tcp` | display TCP sockets |
| `-u`, `--udp` | display UDP sockets |
| `-x`, `--unix` | display Unix domain sockets |
| `-4`, `--ipv4` / `-6`, `--ipv6` | display only IP version 4 / version 6 sockets |
| `-n`, `--numeric` | do not try to resolve service names |
| `-p`, `--processes` | show processes using sockets |

[[src:linux-man-pages#ss / OPTIONS]]

A STATE-FILTER such as `state established` is built from the keyword `state` or `exclude` followed by a state identifier, for example established, syn-sent, time-wait, close-wait, listening or the grouping `connected`. [[src:linux-man-pages#ss / STATE-FILTER]]

Examples from the page: `ss -t -a` displays all TCP sockets; `ss -u -a` displays all UDP sockets; `ss -o state established '( dport = :ssh or sport = :ssh )'` displays all established ssh connections. [[src:linux-man-pages#ss / USAGE EXAMPLES]]

## ip: show and manipulate networking

`ip` shows and manipulates routing, network devices, interfaces and tunnels. Its synopsis is `ip [ OPTIONS ] OBJECT { COMMAND | help }`. [[src:linux-man-pages#ip / NAME]] [[src:linux-man-pages#ip / SYNOPSIS]]

An OBJECT names what you work on, and a COMMAND names the action. [[src:linux-man-pages#ip / IP - COMMAND SYNTAX]]

| Object | What it is |
|---|---|
| `address` | protocol (IP or IPv6) address on a device |
| `link` | network device |
| `route` | routing table entry |
| `neighbour` | manage ARP or NDISC cache entries |

[[src:linux-man-pages#ip / IP - COMMAND SYNTAX]]

Object names may be written in full or abbreviated, for example `address` as `addr` or just `a`. As a rule it is possible to add, delete and show (or list) objects; the `help` command is available for all objects. If no command is given, some default is assumed, usually list. [[src:linux-man-pages#ip / IP - COMMAND SYNTAX]]

| Command | What it does |
|---|---|
| `ip addr` | shows addresses assigned to all network interfaces |
| `ip neigh` | shows the current neighbour table in kernel |
| `ip link set x up` | brings up interface x |
| `ip link set x down` | brings down interface x |
| `ip route` | shows table routes |

[[src:linux-man-pages#ip / EXAMPLES]]

Useful options: `-4` is a shortcut for `-family inet` and `-6` for `-family inet6`; `-br` (`-brief`) prints only basic information in a tabular format; `-s` (`-statistics`) outputs more information; `-j` (`-json`) outputs JSON; `-o` (`-oneline`) outputs each record on a single line. [[src:linux-man-pages#ip / OPTIONS]]

## systemctl: control systemd services

`systemctl` controls the systemd system and service manager. Its synopsis is `systemctl [OPTIONS...] COMMAND [UNIT...]`. It may be used to introspect and control the state of the "systemd" system and service manager. [[src:linux-man-pages#systemctl / NAME]] [[src:linux-man-pages#systemctl / SYNOPSIS]] [[src:linux-man-pages#systemctl / DESCRIPTION]]

### Looking at units

`status` shows runtime status information about the whole system or about one or more units, followed by the most recent log data from the journal. [[src:linux-man-pages#systemctl / COMMANDS]]

`list-units` lists units that systemd currently has in memory; by default only units which are active, have pending jobs, or have failed are shown, and `--all` shows more. It is the default command. [[src:linux-man-pages#systemctl / COMMANDS]]

A unit's ACTIVE state is one of these. [[src:linux-man-pages#systemctl / COMMANDS]]

| State | Description |
|---|---|
| `active` | started, bound, plugged in, depending on the unit type |
| `inactive` | stopped, unbound, unplugged, depending on the unit type |
| `failed` | similar to inactive, but the unit failed in some way (error code on exit, crash, timeout, or too many restarts) |
| `activating` | changing from inactive to active |
| `deactivating` | changing from active to inactive |

`is-active` checks whether any of the specified units are active (running) and returns exit code 0 if at least one is. `is-failed` checks for the "failed" state. `is-enabled` checks whether unit files are enabled. [[src:linux-man-pages#systemctl / COMMANDS]]

### Starting, stopping and reloading

| Command | What it does |
|---|---|
| `start` | start (activate) one or more units |
| `stop` | stop (deactivate) one or more units |
| `restart` | stop and then start one or more units; units not running yet are started |
| `try-restart` | stop and then start units only if they are running; does nothing if not running |
| `reload` | ask units to reload their configuration (the service-specific configuration, not the systemd unit file) |
| `reload-or-restart` | reload units if they support it; if not, stop and then start them |
| `daemon-reload` | reload the systemd manager configuration: reruns generators, reloads all unit files and recreates the dependency tree |

[[src:linux-man-pages#systemctl / COMMANDS]]

The page warns that `daemon-reload` should not be confused with `reload`. For Apache, `reload` reloads httpd.conf in the web server, not the apache.service unit file. [[src:linux-man-pages#systemctl / COMMANDS]]

### Enabling and masking

`enable` enables one or more units by creating a set of symlinks encoded in the `[Install]` sections of the unit files. It does not also start the units; combine it with `--now`, or run `start` later. `disable` removes those symlinks, undoing `enable`, and does not stop the units either. [[src:linux-man-pages#systemctl / COMMANDS]]

`mask` links the unit files to `/dev/null`, making it impossible to start them. It is a stronger version of `disable` because it prohibits all kinds of activation, including enablement and manual activation. `unmask` undoes `mask`. `reset-failed` resets the "failed" state of the specified units. [[src:linux-man-pages#systemctl / COMMANDS]]

## journalctl: read the systemd journal

`journalctl` is described as "Print log entries from the systemd journal": it prints the log entries stored in the journal by systemd-journald. [[src:linux-man-pages#journalctl / NAME]] Its synopsis is `journalctl [OPTIONS...] [MATCHES...]`. Called without parameters, it shows the contents of the journal accessible to the calling user, starting with the oldest entry collected. [[src:linux-man-pages#journalctl / SYNOPSIS]] [[src:linux-man-pages#journalctl / DESCRIPTION]]

A match has the format `FIELD=VALUE`, for example `_SYSTEMD_UNIT=httpd.service`. Matches on different fields must all match (AND); two matches on the same field are alternatives (OR); a separate `+` word combines the matches before and after it as a logical OR. [[src:linux-man-pages#journalctl / DESCRIPTION]]

By default, only root and members of a few special groups can read the system journal; members of `systemd-journal`, `adm` and `wheel` can read all journal files. The output is paged through `less` by default. [[src:linux-man-pages#journalctl / DESCRIPTION]]

| Option | What it does |
|---|---|
| `-u`, `--unit=UNIT\|PATTERN` | show messages for the specified systemd unit (such as a service unit) |
| `-f`, `--follow` | show only the most recent entries and continuously print new ones until Ctrl-C is hit |
| `-b`, `--boot` | show messages from a specific boot; empty argument means the current boot |
| `-k`, `--dmesg` | show only kernel messages |
| `-p`, `--priority=` | filter by priority, 0 `emerg` to 7 `debug`; a single level shows that level or lower (more important) |
| `-S`, `--since=` / `-U`, `--until=` | show entries on or newer than / on or older than a date |
| `-n`, `--lines=` | show the most recent events and limit the number shown (default 10) |
| `-r`, `--reverse` | newest entries first |
| `-x`, `--catalog` | add explanation texts from the message catalog |

[[src:linux-man-pages#journalctl / FILTERING OPTIONS]] [[src:linux-man-pages#journalctl / OUTPUT OPTIONS]]

The syslog priority levels are `emerg` (0), `alert` (1), `crit` (2), `err` (3), `warning` (4), `notice` (5), `info` (6) and `debug` (7). [[src:linux-man-pages#journalctl / FILTERING OPTIONS]]

Examples from the page: `journalctl -k -b -1` shows all kernel logs from the previous boot, and `journalctl -f -u apache` shows a live log display from a system service. [[src:linux-man-pages#journalctl / EXAMPLES]]

## sudo: execute a command as another user

`sudo` executes a command as another user. It allows a permitted user to run a command as the superuser or another user, as specified by the security policy. The default security policy is sudoers, configured via `/etc/sudoers`. [[src:linux-man-pages#sudo / NAME]] [[src:linux-man-pages#sudo / DESCRIPTION]]

The policy decides what privileges a user has and may require a password. The default password prompt timeout for the sudoers policy is 5 minutes. [[src:linux-man-pages#sudo / DESCRIPTION]]

Credential caching lets a user run `sudo` again for a period without authenticating; by default sudoers caches credentials per terminal for 5 minutes. `sudo -v` updates the cached credentials without running a command; `-k` invalidates the cached credentials for the current session; `-K` removes every cached credential for the user. [[src:linux-man-pages#sudo / DESCRIPTION]]

Changes to the sudoers files should be made using `visudo` so that no syntax errors are introduced. [[src:linux-man-pages#sudo / DESCRIPTION]]

| Option | What it does |
|---|---|
| `-u user`, `--user=user` | run the command as a user other than the default target user (usually root) |
| `-l`, `--list` | with no command, list the privileges of the invoking user on the current host |
| `-i`, `--login` | run the target user's shell as a login shell, so files such as `.profile` or `.bash_profile` are read |
| `-s`, `--shell` | run the shell from the `SHELL` variable (or the user's password database entry) |
| `-e`, `--edit` | edit files instead of running a command (also implied by invoking `sudoedit`) |
| `-n`, `--non-interactive` | avoid prompting for input of any kind; if a password is needed, exit with an error |

[[src:linux-man-pages#sudo / DESCRIPTION]]

Examples from the page: `sudo ls /usr/local/protected` lists an unreadable directory, and `sudo -u yaz ls ~yaz` lists the home directory of user yaz. [[src:linux-man-pages#sudo / EXAMPLES]]

## SSH: secure remote login

`ssh` is the OpenSSH remote login client. It is a program for logging into a remote machine and for executing commands on a remote machine, intended to provide secure encrypted communications between two untrusted hosts over an insecure network. [[src:linux-man-pages#ssh / NAME]] [[src:linux-man-pages#ssh / DESCRIPTION]]

The destination is written as `[user@]hostname` or as a URI of the form `ssh://[user@]hostname[:port]`. If a command is specified, it runs on the remote host instead of a login shell. [[src:linux-man-pages#ssh / DESCRIPTION]]

| Option | What it does |
|---|---|
| `-l login_name` | the user to log in as on the remote machine |
| `-p port` | port to connect to on the remote host |
| `-i identity_file` | file from which the identity (private key) for public key authentication is read |
| `-v` | verbose mode: debugging messages about progress, helpful for connection, authentication and configuration problems |
| `-q` | quiet mode: suppress most warning and diagnostic messages |
| `-N` | do not execute a remote command; useful for just forwarding ports |
| `-L`, `-R`, `-D` | local, remote and dynamic port forwarding |

[[src:linux-man-pages#ssh / DESCRIPTION]]

### Authentication

The methods, tried in this order, are GSSAPI-based, host-based, public key, keyboard-interactive and password authentication. [[src:linux-man-pages#ssh / AUTHENTICATION]]

Public key authentication uses a public/private key pair per user. The server knows the public key and only the user knows the private key. The user creates the pair with `ssh-keygen` and copies the public key to `~/.ssh/authorized_keys` on the remote machine, which lists the public keys permitted for logging in, one key per line. After this the user can log in without giving the password. [[src:linux-man-pages#ssh / AUTHENTICATION]]

### Host keys

`ssh` keeps a database of the hosts it has been used with. Host keys are stored in `~/.ssh/known_hosts`, and new hosts are added automatically. If a host's identification ever changes, ssh warns about it and disables password authentication to prevent server spoofing or man-in-the-middle attacks. When connecting to a server for the first time, a fingerprint of its public key is presented to the user. [[src:linux-man-pages#ssh / AUTHENTICATION]] [[src:linux-man-pages#ssh / VERIFYING HOST KEYS]]

### Port forwarding

`-L` forwards connections to a given port on the local (client) host to a host and port on the remote side. `-R` forwards connections to a given port on the remote (server) host to the local side. `-D` specifies local "dynamic" application-level port forwarding, where ssh acts as a SOCKS server. [[src:linux-man-pages#ssh / DESCRIPTION]] One use of TCP forwarding is going through firewalls. [[src:linux-man-pages#ssh / TCP FORWARDING]]

### Exit status and escape characters

`ssh` exits with the exit status of the remote command, or with 255 if an error occurred. [[src:linux-man-pages#ssh / EXIT STATUS]] In a session with a pseudo-terminal, the escape character (default `~`) followed by a dot (`~.`) disconnects. The escape character must follow a newline to be special. [[src:linux-man-pages#ssh / ESCAPE CHARACTERS]]
