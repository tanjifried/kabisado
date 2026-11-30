# Linux man pages (text)

- Source: https://man7.org/linux/man-pages/man1/ls.1.html
- Source: https://man7.org/linux/man-pages/man1/grep.1.html
- Source: https://man7.org/linux/man-pages/man1/find.1.html
- Source: https://man7.org/linux/man-pages/man1/chmod.1.html
- Source: https://man7.org/linux/man-pages/man1/ps.1.html
- Source: https://man7.org/linux/man-pages/man8/ss.8.html
- Source: https://man7.org/linux/man-pages/man8/ip.8.html
- Source: https://man7.org/linux/man-pages/man1/systemctl.1.html
- Source: https://man7.org/linux/man-pages/man1/journalctl.1.html
- Source: https://man7.org/linux/man-pages/man8/sudo.8.html
- Source: https://man7.org/linux/man-pages/man1/ssh.1.html
- Accessed: 2026-11-30
- Licence or terms: Per-page man-pages licences: coreutils pages GPL-3.0-or-later, iproute2 GPL-2.0, systemd LGPL-2.1-or-later, sudo ISC, OpenSSH BSD; see each page COLOPHON


## ls / Overview

ls(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

ls(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | AUTHOR | REPORTING BUGS | COPYRIGHT | SEE ALSO | COLOPHON

LS(1) User Commands LS(1)

## ls / NAME top

ls - list directory contents

## ls / SYNOPSIS top

ls [OPTION]... [FILE]...

## ls / DESCRIPTION top

List information about the FILEs (the current directory by
 default). Sort entries alphabetically if none of -cftuvSUX nor
 --sort is specified.

 Mandatory arguments to long options are mandatory for short
 options too.

 -a, --all
 do not ignore entries starting with .

 -A, --almost-all
 do not list implied . and ..

 --author
 with -l, print the author of each file

 -b, --escape
 print C-style escapes for nongraphic characters

 --block-size=SIZE
 with -l, scale sizes by SIZE when printing them; e.g.,
 '--block-size=M'; see SIZE format below

 -B, --ignore-backups
 do not list implied entries ending with ~

 -c with -lt: sort by, and show, ctime (time of last change of
 file status information); with -l: show ctime and sort by
 name; otherwise: sort by ctime, newest first

 -C list entries by columns

 --color[=WHEN]
 color the output WHEN; more info below

 -d, --directory
 list directories themselves, not their contents

 -D, --dired
 generate output designed for Emacs' dired mode

 -f same as -a -U

 -F, --classify[=WHEN]
 append indicator (one of */=>@|) to entries WHEN

 --file-type
 like -F, except do not append '*'

 --format=WORD
 across,horizontal (-x), commas (-m), long (-l),
 single-column (-1), verbose (-l), vertical (-C)

 --full-time
 like -l --time-style=full-iso

 -g like -l, but do not list owner

 --group-directories-first
 group directories before files

 -G, --no-group
 in a long listing, don't print group names

 -h, --human-readable
 with -l and -s, print sizes like 1K 234M 2G etc.

 --si likewise, but use powers of 1000 not 1024

 -H, --dereference-command-line
 follow symbolic links listed on the command line

 --dereference-command-line-symlink-to-dir
 follow each command line symbolic link that points to a
 directory

 --hide=PATTERN
 do not list implied entries matching shell PATTERN
 (overridden by -a or -A)

 --hyperlink[=WHEN]
 hyperlink file names WHEN

 --indicator-style=WORD
 append indicator with style WORD to entry names: none
 (default), slash (-p), file-type (--file-type), classify
 (-F)

 -i, --inode
 print the index number of each file

 -I, --ignore=PATTERN
 do not list implied entries matching shell PATTERN

 -k, --kibibytes
 default to 1024-byte blocks for file system usage; used
 only with -s and per directory totals

 -l use a long listing format

 -L, --dereference
 when showing file information for a symbolic link, show
 information for the file the link references rather than
 for the link itself

 -m fill width with a comma separated list of entries

 -n, --numeric-uid-gid
 like -l, but list numeric user and group IDs

 -N, --literal
 print entry names without quoting

 -o like -l, but do not list group information

 -p, --indicator-style=slash
 append / indicator to directories

 -q, --hide-control-chars
 print ? instead of nongraphic characters

 --show-control-chars
 show nongraphic characters as-is; the default, unless
 program is 'ls' and output is a terminal

 -Q, --quote-name
 enclose entry names in double quotes

 --quoting-style=WORD
 use quoting style WORD for entry names: literal, locale,
 shell, shell-always, shell-escape, shell-escape-always, c,
 escape (overrides QUOTING_STYLE environment variable)

 -r, --reverse
 reverse order while sorting

 -R, --recursive
 list subdirectories recursively

 -s, --size
 print the allocated size of each file, in blocks

 -S sort by file size, largest first

 --sort=WORD
 change default 'name' sort to WORD: none (-U), size (-S),
 time (-t), version (-v), extension (-X), name, width

 --time=WORD
 select which timestamp used to display or sort; access time
 (-u): atime, access, use; metadata change time (-c): ctime,
 status; modified time (default): mtime, modification; birth
 time: birth, creation; with -l, WORD determines which time
 to show; with --sort=time, sort by WORD (newest first)

 --time-style=TIME_STYLE
 time/date format with -l; see TIME_STYLE below

 -t sort by time, newest first; see --time

 -T, --tabsize=COLS
 assume tab stops at each COLS instead of 8

 -u with -lt: sort by, and show, access time; with -l: show
 access time and sort by name; otherwise: sort by access
 time, newest first

 -U do not sort directory entries

 -v natural sort of (version) numbers within text

 -w, --width=COLS
 set output width to COLS. 0 means no limit

 -x list entries by lines instead of by columns

 -X sort alphabetically by entry extension

 -Z, --context
 print any security context of each file

 --zero end each output line with NUL, not newline

 -1 list one file per line

 --help display this help and exit

 --version
 output version information and exit

 The SIZE argument is an integer and optional unit (example: 10K is
 10*1024). Units are K,M,G,T,P,E,Z,Y,R,Q (powers of 1024) or
 KB,MB,... (powers of 1000). Binary prefixes can be used, too:
 KiB=K, MiB=M, and so on.

 The TIME_STYLE argument can be full-iso, long-iso, iso, locale, or
 +FORMAT. FORMAT is interpreted like in date(1). If FORMAT is
 FORMAT1<newline>FORMAT2, then FORMAT1 applies to non-recent files
 and FORMAT2 to recent files. TIME_STYLE prefixed with 'posix-'
 takes effect only outside the POSIX locale. Also the TIME_STYLE
 environment variable sets the default style to use.

 The WHEN argument defaults to 'always' and can also be 'auto' or
 'never'.

 Using color to distinguish file types is disabled both by default
 and with --color=never. With --color=auto, ls emits color codes
 only when standard output is connected to a terminal. The
 LS_COLORS environment variable can change the settings. Use the
 dircolors(1) command to set it.

 Exit status:
 0 if OK,

 1 if minor problems (e.g., cannot access subdirectory),

 2 if serious trouble (e.g., cannot access command-line
 argument).

## ls / AUTHOR top

Written by Richard M. Stallman and David MacKenzie.

## ls / REPORTING BUGS top

Report bugs to: bug-coreutils@gnu.org
 GNU coreutils home page: <https://www.gnu.org/software/coreutils/>
 General help using GNU software: <https://www.gnu.org/gethelp/>
 Report any translation bugs to
 <https://translationproject.org/team/>

## ls / COPYRIGHT top

Copyright © 2026 Free Software Foundation, Inc. License GPLv3+:
 GNU GPL version 3 or later <https://gnu.org/licenses/gpl.html>.
 This is free software: you are free to change and redistribute it.
 There is NO WARRANTY, to the extent permitted by law.

## ls / SEE ALSO top

dircolors(1)

 Full documentation <https://www.gnu.org/software/coreutils/ls>
 or available locally via: info '(coreutils) ls invocation'

## ls / COLOPHON top

This page is part of the coreutils (basic file, shell and text
 manipulation utilities) project. Information about the project
 can be found at ⟨http://www.gnu.org/software/coreutils/⟩. If you
 have a bug report for this manual page, see
 ⟨http://www.gnu.org/software/coreutils/⟩. This page was obtained
 from the tarball coreutils-9.11.tar.xz fetched from
 ⟨http://ftp.gnu.org/gnu/coreutils/⟩ on 2026-08-03. If you
 discover any rendering problems in this HTML version of the page,
 or you believe there is a better or more up-to-date source for the
 page, or you have corrections or improvements to the information
 in this COLOPHON (which is not part of the original manual page),
 send a mail to man-pages@man7.org

GNU coreutils 9.11 April 2026 LS(1)

Pages that refer to this page:
 column(1),
 find(1),
 namei(1),
 pv(1),
 rpmdeps(1),
 stat(2),
 statx(2),
 glob(3),
 core(5),
 dir_colors(5),
 passwd(5),
 proc(5),
 proc_pid_task(5),
 mq_overview(7),
 rpm-queryformat(7),
 symlink(7),
 lsblk(8),
 lsof(8),
 rpm(8),
 setfiles(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## grep / Overview

grep(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

grep(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | OPTIONS | REGULAR EXPRESSIONS | EXIT STATUS | ENVIRONMENT | NOTES | COPYRIGHT | BUGS | EXAMPLE | SEE ALSO | COLOPHON

GREP(1) User Commands GREP(1)

## grep / NAME top

grep - print lines that match patterns

## grep / SYNOPSIS top

grep [OPTION]... PATTERNS [FILE]...
 grep [OPTION]... -e PATTERNS ... [FILE]...
 grep [OPTION]... -f PATTERN_FILE ... [FILE]...

## grep / DESCRIPTION top

grep searches for patterns in each FILE. In the synopsis's first
 form, which is used if no -e or -f options are present, the first
 operand PATTERNS is one or more patterns separated by newline
 characters, and grep prints each line that matches a pattern.
 Typically PATTERNS should be quoted when grep is used in a shell
 command.

 A FILE of “-” stands for standard input. If no FILE is given,
 recursive searches examine the working directory, and nonrecursive
 searches read standard input.

## grep / OPTIONS top

Generic Program Information
 --help Output a usage message and exit.

 -V, --version
 Output the version number of grep and exit.

 Pattern Syntax
 -E, --extended-regexp
 Interpret PATTERNS as extended regular expressions (EREs,
 see below).

 -F, --fixed-strings
 Interpret PATTERNS as fixed strings, not regular
 expressions.

 -G, --basic-regexp
 Interpret PATTERNS as basic regular expressions (BREs, see
 below). This is the default.

 -P, --perl-regexp
 Interpret PATTERNS as Perl-compatible regular expressions
 (PCREs). This option is experimental when combined with
 the -z (--null-data) option, and grep -P may warn of
 unimplemented features.

 Matching Control
 -e PATTERNS, --regexp=PATTERNS
 Use PATTERNS as the patterns. If this option is used
 multiple times or is combined with the -f (--file) option,
 search for all patterns given. This option can be used to
 protect a pattern beginning with “-”.

 -f FILE, --file=FILE
 Obtain patterns from FILE, one per line. If this option is
 used multiple times or is combined with the -e (--regexp)
 option, search for all patterns given. The empty file
 contains zero patterns, and therefore matches nothing. If
 FILE is - , read patterns from standard input.

 -i, --ignore-case
 Ignore case distinctions in patterns and input data, so
 that characters that differ only in case match each other.

 --no-ignore-case
 Do not ignore case distinctions in patterns and input data.
 This is the default. This option is useful for passing to
 shell scripts that already use -i, to cancel its effects
 because the two options override each other.

 -v, --invert-match
 Invert the sense of matching, to select non-matching lines.

 -w, --word-regexp
 Select only those lines containing matches that form whole
 words. The test is that the matching substring must either
 be at the beginning of the line, or preceded by a non-word
 constituent character. Similarly, it must be either at the
 end of the line or followed by a non-word constituent
 character. Word-constituent characters are letters,
 digits, and the underscore. This option has no effect if
 -x is also specified.

 -x, --line-regexp
 Select only those matches that exactly match the whole
 line. For a regular expression pattern, this is like
 parenthesizing the pattern and then surrounding it with ^
 and $.

 General Output Control
 -c, --count
 Suppress normal output; instead print a count of matching
 lines for each input file. With the -v, --invert-match
 option (see above), count non-matching lines.

 --color[=WHEN], --colour[=WHEN]
 Surround the matched (non-empty) strings, matching lines,
 context lines, file names, line numbers, byte offsets, and
 separators (for fields and groups of context lines) with
 escape sequences to display them in color on the terminal.
 The colors are defined by the environment variable
 GREP_COLORS. WHEN is never, always, or auto.

 -L, --files-without-match
 Suppress normal output; instead print the name of each
 input file from which no output would normally have been
 printed.

 -l, --files-with-matches
 Suppress normal output; instead print the name of each
 input file from which output would normally have been
 printed. Scanning each input file stops upon first match.

 -m NUM, --max-count=NUM
 Stop reading a file after NUM matching lines. If NUM is
 zero, grep stops right away without reading input. A NUM
 of -1 is treated as infinity and grep does not stop; this
 is the default. If the input is standard input from a
 regular file, and NUM matching lines are output, grep
 ensures that the standard input is positioned to just after
 the last matching line before exiting, regardless of the
 presence of trailing context lines. This enables a calling
 process to resume a search. When grep stops after NUM
 matching lines, it outputs any trailing context lines.
 When the -c or --count option is also used, grep does not
 output a count greater than NUM. When the -v or
 --invert-match option is also used, grep stops after
 outputting NUM non-matching lines.

 -o, --only-matching
 Print only the matched (non-empty) parts of a matching
 line, with each such part on a separate output line.

 -q, --quiet, --silent
 Quiet; do not write anything to standard output. Exit
 immediately with zero status if any match is found, even if
 an error was detected. Also see the -s or --no-messages
 option.

 -s, --no-messages
 Suppress error messages about nonexistent or unreadable
 files.

 Output Line Prefix Control
 -b, --byte-offset
 Print the 0-based byte offset within the input file before
 each line of output. If -o (--only-matching) is specified,
 print the offset of the matching part itself.

 -H, --with-filename
 Print the file name for each match. This is the default
 when there is more than one file to search. This is a GNU
 extension.

 -h, --no-filename
 Suppress the prefixing of file names on output. This is
 the default when there is only one file (or only standard
 input) to search.

 --label=LABEL
 Display input actually coming from standard input as input
 coming from file LABEL. This can be useful for commands
 that transform a file's contents before searching, e.g.,
 gzip -cd foo.gz | grep --label=foo -H 'some pattern'. See
 also the -H option.

 -n, --line-number
 Prefix each line of output with the 1-based line number
 within its input file.

 -T, --initial-tab
 Make sure that the first character of actual line content
 lies on a tab stop, so that the alignment of tabs looks
 normal. This is useful with options that prefix their
 output to the actual content: -H,-n, and -b. In order to
 improve the probability that lines from a single file will
 all start at the same column, this also causes the line
 number and byte offset (if present) to be printed in a
 minimum size field width.

 -Z, --null
 Output a zero byte (the ASCII NUL character) instead of the
 character that normally follows a file name. For example,
 grep -lZ outputs a zero byte after each file name instead
 of the usual newline. This option makes the output
 unambiguous, even in the presence of file names containing
 unusual characters like newlines. This option can be used
 with commands like find -print0, perl -0, sort -z, and
 xargs -0 to process arbitrary file names, even those that
 contain newline characters.

 Context Line Control
 -A NUM, --after-context=NUM
 Print NUM lines of trailing context after matching lines.
 Places a line containing a group separator (--) between
 contiguous groups of matches. With the -o or
 --only-matching option, this has no effect and a warning is
 given.

 -B NUM, --before-context=NUM
 Print NUM lines of leading context before matching lines.
 Places a line containing a group separator (--) between
 contiguous groups of matches. With the -o or
 --only-matching option, this has no effect and a warning is
 given.

 -C NUM, -NUM, --context=NUM
 Print NUM lines of output context. Places a line
 containing a group separator (--) between contiguous groups
 of matches. With the -o or --only-matching option, this
 has no effect and a warning is given.

 --group-separator=SEP
 When -A, -B, or -C are in use, print SEP instead of --
 between groups of lines.

 --no-group-separator
 When -A, -B, or -C are in use, do not print a separator
 between groups of lines.

 File and Directory Selection
 -a, --text
 Process a binary file as if it were text; this is
 equivalent to the --binary-files=text option.

 --binary-files=TYPE
 If a file's data or metadata indicate that the file
 contains binary data, assume that the file is of type TYPE.
 Non-text bytes indicate binary data; these are either
 output bytes that are improperly encoded for the current
 locale, or null input bytes when the -z option is not
 given.

 By default, TYPE is binary, and grep suppresses output
 after null input binary data is discovered, and suppresses
 output lines that contain improperly encoded data. When
 some output is suppressed, grep follows any output with a
 message to standard error saying that a binary file
 matches.

 If TYPE is without-match, when grep discovers null input
 binary data it assumes that the rest of the file does not
 match; this is equivalent to the -I option.

 If TYPE is text, grep processes a binary file as if it were
 text; this is equivalent to the -a option.

 When type is binary, grep may treat non-text bytes as line
 terminators even without the -z option. This means
 choosing binary versus text can affect whether a pattern
 matches a file. For example, when type is binary the
 pattern q$ might match q immediately followed by a null
 byte, even though this is not matched when type is text.
 Conversely, when type is binary the pattern . (period)
 might not match a null byte.

 Warning: The -a option might output binary garbage, which
 can have nasty side effects if the output is a terminal and
 if the terminal driver interprets some of it as commands.
 On the other hand, when reading files whose text encodings
 are unknown, it can be helpful to use -a or to set
 LC_ALL='C' in the environment, in order to find more
 matches even if the matches are unsafe for direct display.

 -D ACTION, --devices=ACTION
 If an input file is a device, FIFO or socket, use ACTION to
 process it. By default, ACTION is read, which means that
 devices are read just as if they were ordinary files. If
 ACTION is skip, devices are silently skipped.

 -d ACTION, --directories=ACTION
 If an input file is a directory, use ACTION to process it.
 By default, ACTION is read, i.e., read directories just as
 if they were ordinary files. If ACTION is skip, silently
 skip directories. If ACTION is recurse, read all files
 under each directory, recursively, following symbolic links
 only if they are on the command line. This is equivalent
 to the -r option.

 --exclude=GLOB
 Skip any command-line file with a name suffix that matches
 the pattern GLOB, using wildcard matching; a name suffix is
 either the whole name, or a trailing part that starts with
 a non-slash character immediately after a slash (/) in the
 name. When searching recursively, skip any subfile whose
 base name matches GLOB; the base name is the part after the
 last slash. A pattern can use *, ?, and [...] as
 wildcards, and \ to quote a wildcard or backslash character
 literally.

 --exclude-from=FILE
 Skip files whose base name matches any of the file-name
 globs read from FILE (using wildcard matching as described
 under --exclude).

 --exclude-dir=GLOB
 Skip any command-line directory with a name suffix that
 matches the pattern GLOB. When searching recursively, skip
 any subdirectory whose base name matches GLOB. Ignore any
 redundant trailing slashes in GLOB.

 -I Process a binary file as if it did not contain matching
 data; this is equivalent to the
 --binary-files=without-match option.

 --include=GLOB
 Search only files whose base name matches GLOB (using
 wildcard matching as described under --exclude). If
 contradictory --include and --exclude options are given,
 the last matching one wins. If no --include or --exclude
 options match, a file is included unless the first such
 option is --include.

 -r, --recursive
 Read all files under each directory, recursively, following
 symbolic links only if they are on the command line. Note
 that if no file operand is given, grep searches the working
 directory. This is equivalent to the -d recurse option.

 -R, --dereference-recursive
 Read all files under each directory, recursively. Follow
 all symbolic links, unlike -r.

 Other Options
 --line-buffered
 Use line buffering on output. This can cause a performance
 penalty.

 -U, --binary
 Treat the file(s) as binary. By default, under MS-DOS and
 MS-Windows, grep guesses whether a file is text or binary
 as described for the --binary-files option. If grep
 decides the file is a text file, it strips the CR
 characters from the original file contents (to make regular
 expressions with ^ and $ work correctly). Specifying -U
 overrules this guesswork, causing all files to be read and
 passed to the matching mechanism verbatim; if the file is a
 text file with CR/LF pairs at the end of each line, this
 will cause some regular expressions to fail. This option
 has no effect on platforms other than MS-DOS and MS-
 Windows.

 -z, --null-data
 Treat input and output data as sequences of lines, each
 terminated by a zero byte (the ASCII NUL character) instead
 of a newline. Like the -Z or --null option, this option
 can be used with commands like sort -z to process arbitrary
 file names.

## grep / REGULAR EXPRESSIONS top

A regular expression is a pattern that describes a set of strings.
 Regular expressions are constructed analogously to arithmetic
 expressions, by using various operators to combine smaller
 expressions.

 grep understands three different versions of regular expression
 syntax: “basic” (BRE), “extended” (ERE) and “perl” (PCRE). Basic
 and extended regular expressions are documented in regex(7).
 Perl-compatible regular expressions are documented in
 pcre2pattern(3), but work only if PCRE support is enabled.

 The rest of this section documents several GNU extensions to
 portable, standard POSIX BREs and EREs, and clarifies GNU grep's
 behavior in areas where the POSIX standard leaves things
 undefined.

 BREs and EREs Have the Same Power
 GNU BREs and EREs are merely different notations for the same
 pattern-matching functionality. In other implementations, BREs
 are ordinarily less powerful than EREs, though occasionally it is
 the other way around. To support this, GNU BREs can use the
 escape sequences \?, \+, and \|, with the same meaning as their
 unescaped ERE counterparts, and GNU EREs can use back-references
 \n with the same meaning as in BREs.

 Other Backslash Escapes
 GNU grep supports several other backslash escapes beyond what
 POSIX requires. The symbols \< and \> respectively match the
 empty string at the beginning and end of a word. The symbol \b
 matches the empty string at the edge of a word, and \B matches the
 empty string provided it's not at the edge of a word. The symbol
 \w is a synonym for [_[:alnum:]] and \W is a synonym for
 [^_[:alnum:]].

 Effects of Encoding Errors
 It is unspecified whether the pattern . matches an encoding error.
 It is also unspecified whether a non-matching list expression
 (i.e., a bracket expression whose first character is ^) matches an
 encoding error. This means GNU grep might match, or might not,
 but will not crash. In other implementations, grep might crash
 when given encoding errors in either patterns or data.

 Character Classes and Bracket Expressions
 In locales other than the default C locale, the set of characters
 matched by a range expression is unspecified: [a-d] might be
 equivalent to [abcd] or [aBbCcDd] or some other bracket
 expression, or it might fail to match any character, or the set of
 characters that it matches might be erratic, or it might be
 invalid. To obtain the traditional interpretation of bracket
 expressions, you can use the C locale by setting the LC_ALL
 environment variable to the value C.

 Empty Regular Expressions
 GNU BREs and EREs allow empty regular expressions, either at the
 top level, or as alternatives in subexpressions.

 Anchoring in BREs
 In BREs, the caret ^ acts as an anchor when it immediately follows
 \( or \| in a subexpression, and the dollar sign $ acts as an
 anchor when it immediately precedes \) or \| in a subexpression.
 Other grep implementations may treat these patterns as ordinary
 characters in these contexts, even if they support \(, \|, and \)
 in BREs.

## grep / EXIT STATUS top

Normally the exit status is 0 if a line is selected, 1 if no lines
 were selected, and 2 if an error occurred. However, if the -q or
 --quiet or --silent is used and a line is selected, the exit
 status is 0 even if an error occurred.

## grep / ENVIRONMENT top

The behavior of grep is affected by the following environment
 variables.

 The locale for category LC_foo is specified by examining the three
 environment variables LC_ALL, LC_foo, LANG, in that order. The
 first of these variables that is set specifies the locale. For
 example, if LC_ALL is not set, but LC_MESSAGES is set to pt_BR,
 then the Brazilian Portuguese locale is used for the LC_MESSAGES
 category. The C locale is used if none of these environment
 variables are set, if the locale catalog is not installed, or if
 grep was not compiled with national language support (NLS). The
 shell command locale -a lists locales that are currently
 available.

 GREP_COLORS
 Controls how the --color option highlights output. Its
 value is a colon-separated list of capabilities that
 defaults to
 ms=01;31:mc=01;31:sl=:cx=:fn=35:ln=32:bn=32:se=36 with the
 rv and ne boolean capabilities omitted (i.e., false).
 Supported capabilities are as follows.

 sl= SGR substring for whole selected lines (i.e.,
 matching lines when the -v command-line option is
 omitted, or non-matching lines when -v is
 specified). If however the boolean rv capability
 and the -v command-line option are both specified,
 it applies to context matching lines instead. The
 default is empty (i.e., the terminal's default color
 pair).

 cx= SGR substring for whole context lines (i.e., non-
 matching lines when the -v command-line option is
 omitted, or matching lines when -v is specified).
 If however the boolean rv capability and the -v
 command-line option are both specified, it applies
 to selected non-matching lines instead. The default
 is empty (i.e., the terminal's default color pair).

 rv Boolean value that reverses (swaps) the meanings of
 the sl= and cx= capabilities when the -v command-
 line option is specified. The default is false
 (i.e., the capability is omitted).

 mt=01;31
 SGR substring for matching non-empty text in any
 matching line (i.e., a selected line when the -v
 command-line option is omitted, or a context line
 when -v is specified). Setting this is equivalent
 to setting both ms= and mc= at once to the same
 value. The default is a bold red text foreground
 over the current line background.

 ms=01;31
 SGR substring for matching non-empty text in a
 selected line. (This is only used when the -v
 command-line option is omitted.) The effect of the
 sl= (or cx= if rv) capability remains active when
 this kicks in. The default is a bold red text
 foreground over the current line background.

 mc=01;31
 SGR substring for matching non-empty text in a
 context line. (This is only used when the -v
 command-line option is specified.) The effect of
 the cx= (or sl= if rv) capability remains active
 when this kicks in. The default is a bold red text
 foreground over the current line background.

 fn=35 SGR substring for file names prefixing any content
 line. The default is a magenta text foreground over
 the terminal's default background.

 ln=32 SGR substring for line numbers prefixing any content
 line. The default is a green text foreground over
 the terminal's default background.

 bn=32 SGR substring for byte offsets prefixing any content
 line. The default is a green text foreground over
 the terminal's default background.

 se=36 SGR substring for separators that are inserted
 between selected line fields (:), between context
 line fields, (-), and between groups of adjacent
 lines when nonzero context is specified (--). The
 default is a cyan text foreground over the
 terminal's default background.

 ne Boolean value that prevents clearing to the end of
 line using Erase in Line (EL) to Right (\33[K) each
 time a colorized item ends. This is needed on
 terminals on which EL is not supported. It is
 otherwise useful on terminals for which the
 back_color_erase (bce) boolean terminfo capability
 does not apply, when the chosen highlight colors do
 not affect the background, or when EL is too slow or
 causes too much flicker. The default is false
 (i.e., the capability is omitted).

 Note that boolean capabilities have no =... part. They are
 omitted (i.e., false) by default and become true when
 specified.

 See the Select Graphic Rendition (SGR) section in the
 documentation of the text terminal that is used for
 permitted values and their meaning as character attributes.
 These substring values are integers in decimal
 representation and can be concatenated with semicolons.
 grep takes care of assembling the result into a complete
 SGR sequence (\33[...m). Common values to concatenate
 include 1 for bold, 4 for underline, 5 for blink, 7 for
 inverse, 39 for default foreground color, 30 to 37 for
 foreground colors, 90 to 97 for 16-color mode foreground
 colors, 38;5;0 to 38;5;255 for 88-color and 256-color modes
 foreground colors, 49 for default background color, 40 to
 47 for background colors, 100 to 107 for 16-color mode
 background colors, and 48;5;0 to 48;5;255 for 88-color and
 256-color modes background colors.

 LC_ALL, LC_COLLATE, LANG
 These variables specify the locale for the LC_COLLATE
 category, which determines the collating sequence used to
 interpret range expressions like [a-z].

 LC_ALL, LC_CTYPE, LANG
 These variables specify the locale for the LC_CTYPE
 category, which determines the type of characters, e.g.,
 which characters are whitespace. This category also
 determines the character encoding, that is, whether text is
 encoded in UTF-8, ASCII, or some other encoding. In the C
 or POSIX locale, all characters are encoded as a single
 byte and every byte is a valid character.

 LC_ALL, LC_MESSAGES, LANG
 These variables specify the locale for the LC_MESSAGES
 category, which determines the language that grep uses for
 messages. The default C locale uses American English
 messages.

 POSIXLY_CORRECT
 If set, grep behaves as POSIX requires; otherwise, grep
 behaves more like other GNU programs. POSIX requires that
 options that follow file names must be treated as file
 names; by default, such options are permuted to the front
 of the operand list and are treated as options. Also,
 POSIX requires that unrecognized options be diagnosed as
 “illegal”, but since they are not really against the law
 the default is to diagnose them as “invalid”.

## grep / NOTES top

This man page is maintained only fitfully; the full documentation
 is often more up-to-date.

## grep / COPYRIGHT top

Copyright 1998–2000, 2002, 2005–2026 Free Software Foundation,
 Inc.

 This is free software; see the source for copying conditions.
 There is NO warranty; not even for MERCHANTABILITY or FITNESS FOR
 A PARTICULAR PURPOSE.

## grep / BUGS top

Reporting Bugs
 Email bug reports to the bug-reporting address ⟨bug-grep@gnu.org⟩.
 An email archive ⟨https://lists.gnu.org/mailman/listinfo/bug-grep⟩
 and a bug tracker
 ⟨https://debbugs.gnu.org/cgi/pkgreport.cgi?package=grep⟩ are
 available.

 Known Bugs
 Large repetition counts in the {n,m} construct may cause grep to
 use lots of memory. In addition, certain other obscure regular
 expressions require exponential time and space, and may cause grep
 to run out of memory.

 Back-references are very slow, and may require exponential time.

## grep / EXAMPLE top

The following example outputs the location and contents of any
 line containing “f” and ending in “.c”, within all files in the
 current directory whose names contain “g” and end in “.h”. The -n
 option outputs line numbers, the -- argument treats expansions of
 “*g*.h” starting with “-” as file names not options, and the empty
 file /dev/null causes file names to be output even if only one
 file name happens to be of the form “*g*.h”.

 $ grep -n -- 'f.*\.c$' *g*.h /dev/null
 argmatch.h:1:/* definitions and prototypes for argmatch.c

 The only line that matches is line 1 of argmatch.h. Note that the
 regular expression syntax used in the pattern differs from the
 globbing syntax that the shell uses to match file names.

## grep / SEE ALSO top

Regular Manual Pages
 awk(1), cmp(1), diff(1), find(1), perl(1), sed(1), sort(1),
 xargs(1), read(2), pcre2pattern(3), terminfo(5), glob(7), regex(7)

 Full Documentation
 A complete manual ⟨https://www.gnu.org/software/grep/manual/⟩ is
 available. If the info and grep programs are properly installed
 at your site, the command

 info grep

 should give you access to the complete manual.

## grep / COLOPHON top

This page is part of the GNU grep (regular expression file search
 tool) project. Information about the project can be found at
 ⟨https://www.gnu.org/software/grep/⟩. If you have a bug report for
 this manual page, send it to bug-grep@gnu.org. This page was
 obtained from the project's upstream Git repository
 ⟨git://git.savannah.gnu.org/grep.git⟩ on 2026-08-04. (At that
 time, the date of the most recent commit that was found in the
 repository was 2026-07-29.) If you discover any rendering
 problems in this HTML version of the page, or you believe there is
 a better or more up-to-date source for the page, or you have
 corrections or improvements to the information in this COLOPHON
 (which is not part of the original manual page), send a mail to
 man-pages@man7.org

GNU grep 3.12.39-8017d-modified 2025-03-21 GREP(1)

Pages that refer to this page:
 git-grep(1),
 look(1),
 pmrep(1),
 sed(1),
 stap(1),
 regex(3),
 scols-filter(5),
 regex(7),
 bridge(8),
 ip(8),
 lsblk(8),
 tc(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## find / Overview

find(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

find(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | OPTIONS | EXPRESSION | UNUSUAL FILENAMES | STANDARDS CONFORMANCE | ERRORS | ENVIRONMENT VARIABLES | EXAMPLES | EXIT STATUS | HISTORY | CAVEATS | COMPATIBILITY | NON-BUGS | BUGS | REPORTING BUGS | COPYRIGHT | SEE ALSO | COLOPHON

FIND(1) General Commands Manual FIND(1)

## find / NAME top

find - search for files in a directory hierarchy

## find / SYNOPSIS top

find [-H] [-L] [-P] [-D debugopts] [-Olevel] [starting-point...]
 [expression]

## find / DESCRIPTION top

This manual page documents the GNU version of find. GNU find
 searches the directory tree rooted at each given starting-point by
 evaluating the given expression from left to right, according to
 the rules of precedence (see section OPERATORS), until the outcome
 is known (the left hand side is false for and operations, true for
 or), at which point find moves on to the next file name. If no
 starting-point is specified, `.' is assumed.

 If you are using find in an environment where security is
 important (for example if you are using it to search directories
 that are writable by other users), you should read the `Security
 Considerations' chapter of the findutils documentation, which is
 called Finding Files and comes with findutils. That document also
 includes a lot more detail and discussion than this manual page,
 so you may find it a more useful source of information.

## find / OPTIONS top

The -H, -L and -P options control the treatment of symbolic links.
 Command-line arguments following these are taken to be names of
 files or directories to be examined, up to the first argument that
 begins with `-', or the argument `(' or `!'. That argument and
 any following arguments are taken to be the expression describing
 what is to be searched for. If no paths are given, the current
 directory is used. If no expression is given, the expression
 -print is used (but you should probably consider using -print0
 instead, if the output is going to be read by another program).

 This manual page talks about `options' within the expression list.
 These options control the behaviour of find but are specified
 immediately after the last path name. The five `real' options -H,
 -L, -P, -D and -O must appear before the first path name, if at
 all. A double dash -- could theoretically be used to signal that
 any remaining arguments are not options, but this does not really
 work due to the way find determines the end of the following path
 arguments: it does that by reading until an expression argument
 comes (which also starts with a `-'). Now, if a path argument
 would start with a `-', then find would treat it as expression
 argument instead. Thus, to ensure that all start points are taken
 as such, and especially to prevent that wildcard patterns expanded
 by the calling shell are not mistakenly treated as expression
 arguments, it is generally safer to prefix wildcards or dubious
 path names with either `./' or to use absolute path names starting
 with '/'. Alternatively, it is generally safe though non-portable
 to use the GNU option -files0-from to pass arbitrary starting
 points to find.

 -P Never follow symbolic links. This is the default
 behaviour. When find examines or prints information about
 files, and the file is a symbolic link, the information
 used shall be taken from the properties of the symbolic
 link itself.

 -L Follow symbolic links. When find examines or prints
 information about files, the information used shall be
 taken from the properties of the file to which the link
 points, not from the link itself (unless it is a broken
 symbolic link or find is unable to examine the file to
 which the link points). Use of this option implies
 -noleaf. If you later use the -P option, -noleaf will
 still be in effect. If -L is in effect and find discovers
 a symbolic link to a subdirectory during its search, the
 subdirectory pointed to by the symbolic link will be
 searched.

 When the -L option is in effect, the -type predicate will
 always match against the type of the file that a symbolic
 link points to rather than the link itself (unless the
 symbolic link is broken). Actions that can cause symbolic
 links to become broken while find is executing (for example
 -delete) can give rise to confusing behaviour. Using -L
 causes the -lname and -ilname predicates always to return
 false.

 -H Do not follow symbolic links, except while processing the
 command line arguments. When find examines or prints
 information about files, the information used shall be
 taken from the properties of the symbolic link itself. The
 only exception to this behaviour is when a file specified
 on the command line is a symbolic link, and the link can be
 resolved. For that situation, the information used is
 taken from whatever the link points to (that is, the link
 is followed). The information about the link itself is
 used as a fallback if the file pointed to by the symbolic
 link cannot be examined. If -H is in effect and one of the
 paths specified on the command line is a symbolic link to a
 directory, the contents of that directory will be examined
 (though of course -maxdepth 0 would prevent this).

 If more than one of -H, -L and -P is specified, each overrides the
 others; the last one appearing on the command line takes effect.
 Since it is the default, the -P option should be considered to be
 in effect unless either -H or -L is specified.

 GNU find frequently stats files during the processing of the
 command line itself, before any searching has begun. These
 options also affect how those arguments are processed.
 Specifically, there are a number of tests that compare files
 listed on the command line against a file we are currently
 considering. In each case, the file specified on the command line
 will have been examined and some of its properties will have been
 saved. If the named file is in fact a symbolic link, and the -P
 option is in effect (or if neither -H nor -L were specified), the
 information used for the comparison will be taken from the
 properties of the symbolic link. Otherwise, it will be taken from
 the properties of the file the link points to. If find cannot
 follow the link (for example because it has insufficient
 privileges or the link points to a nonexistent file) the
 properties of the link itself will be used.

 When the -H or -L options are in effect, any symbolic links listed
 as the argument of -newer will be dereferenced, and the timestamp
 will be taken from the file to which the symbolic link points.
 The same consideration applies to -newerXY, -anewer and -cnewer.

 The -follow option has a similar effect to -L, though it takes
 effect at the point where it appears (that is, if -L is not used
 but -follow is, any symbolic links appearing after -follow on the
 command line will be dereferenced, and those before it will not).

 -D debugopts
 Print diagnostic information; this can be helpful to
 diagnose problems with why find is not doing what you want.
 The list of debug options should be comma separated.
 Compatibility of the debug options is not guaranteed
 between releases of findutils. For a complete list of
 valid debug options, see the output of find -D help. Valid
 debug options include

 exec Show diagnostic information relating to -exec,
 -execdir, -ok and -okdir

 opt Prints diagnostic information relating to the
 optimisation of the expression tree; see the -O
 option.

 rates Prints a summary indicating how often each predicate
 succeeded or failed.

 search Navigate the directory tree verbosely.

 stat Print messages as files are examined with the stat
 and lstat system calls. The find program tries to
 minimise such calls.

 tree Show the expression tree in its original and
 optimized form.

 all Enable all of the other debug options (but help).

 help Explain the debugging options.

 -Olevel
 Enables query optimisation. The find program reorders
 tests to speed up execution while preserving the overall
 effect; that is, predicates with side effects are not
 reordered relative to each other. The optimisations
 performed at each optimisation level are as follows.

 0 Equivalent to optimisation level 1.

 1 This is the default optimisation level and
 corresponds to the traditional behaviour.
 Expressions are reordered so that tests based only
 on the names of files (for example -name and -regex)
 are performed first.

 2 Any -type or -xtype tests are performed after any
 tests based only on the names of files, but before
 any tests that require information from the inode.
 On many modern versions of Unix, file types are
 returned by readdir() and so these predicates are
 faster to evaluate than predicates which need to
 stat the file first. If you use the -fstype FOO
 predicate and specify a filesystem type FOO which is
 not known (that is, present in /etc/mtab) at the
 time find starts, that predicate is equivalent to
 -false.

 3 At this optimisation level, the full cost-based
 query optimizer is enabled. The order of tests is
 modified so that cheap (i.e. fast) tests are
 performed first and more expensive ones are
 performed later, if necessary. Within each cost
 band, predicates are evaluated earlier or later
 according to whether they are likely to succeed or
 not. For -o, predicates which are likely to succeed
 are evaluated earlier, and for -a, predicates which
 are likely to fail are evaluated earlier.

 The cost-based optimizer has a fixed idea of how likely any
 given test is to succeed. In some cases the probability
 takes account of the specific nature of the test (for
 example, -type f is assumed to be more likely to succeed
 than -type c). The cost-based optimizer is currently being
 evaluated. If it does not actually improve the performance
 of find, it will be removed again. Conversely,
 optimisations that prove to be reliable, robust and
 effective may be enabled at lower optimisation levels over
 time. However, the default behaviour (i.e. optimisation
 level 1) will not be changed in the 4.3.x release series.
 The findutils test suite runs all the tests on find at each
 optimisation level and ensures that the result is the same.

 The re-ordering of operations performed by the cost-based
 optimizer can result in user-visible behaviour change. For
 example, the -readable and -empty predicates are sensitive
 to re-ordering. If they are run in the order -empty
 -readable, an error message will be issued for unreadable
 directories. If they are run in the order -readable -empty
 no error message will be issued. This is the reason why
 such operation re-ordering is not performed at the default
 optimisation level.

## find / EXPRESSION top

The part of the command line after the list of starting points is
 the expression. This is a kind of query specification describing
 how we match files and what we do with the files that were
 matched. An expression is composed of a sequence of things:

 Tests Tests return a true or false value, usually on the basis of
 some property of a file we are considering. The -empty
 test for example is true only when the current file is
 empty.

 Actions
 Actions have side effects (such as printing something on
 the standard output) and return either true or false,
 usually based on whether or not they are successful. The
 -print action for example prints the name of the current
 file on the standard output.

 Global options
 Global options affect the operation of tests and actions
 specified on any part of the command line. Global options
 always return true. The -depth option for example makes
 find traverse the file system in a depth-first order.

 Positional options
 Positional options affect only tests or actions which
 follow them. Positional options always return true. The
 -regextype option for example is positional, specifying the
 regular expression dialect for regular expressions
 occurring later on the command line.

 Operators
 Operators join together the other items within the
 expression. They include for example -o (meaning logical
 OR) and -a (meaning logical AND). Where an operator is
 missing, -a is assumed.

 The -print action is performed on all files for which the whole
 expression is true, unless it contains an action other than -prune
 or -quit. Actions which inhibit the default -print are -delete,
 -exec, -execdir, -fls, -fprint, -fprint0, -fprintf, -ls, -ok,
 -okdir, -print0, -printf and -print.

 The -delete action also acts like an option (since it implies
 -depth).

 POSITIONAL OPTIONS
 Positional options always return true. They affect only tests
 occurring later on the command line.

 -daystart
 Measure times (for -amin, -atime, -cmin, -ctime, -mmin, and
 -mtime) from the beginning of today rather than from 24
 hours ago. This option only affects tests which appear
 later on the command line.

 -follow
 Deprecated; use the -L option instead. Dereference
 symbolic links. Implies -noleaf. The -follow option
 affects only those tests which appear after it on the
 command line. Unless the -H or -L option has been
 specified, the position of the -follow option changes the
 behaviour of the -newer predicate; any files listed as the
 argument of -newer will be dereferenced if they are
 symbolic links. The same consideration applies to
 -newerXY, -anewer and -cnewer. Similarly, the -type
 predicate will always match against the type of the file
 that a symbolic link points to rather than the link itself.
 Using -follow causes the -lname and -ilname predicates
 always to return false.

 -regextype type
 Changes the regular expression syntax understood by -regex
 and -iregex tests which occur later on the command line.
 To see which regular expression types are known, use
 -regextype help. The Texinfo documentation (see SEE ALSO)
 explains the meaning of and differences between the various
 types of regular expression. If you do not use this
 option, find behaves as if the regular expression type
 emacs had been specified.

 -warn, -nowarn
 Turn warning messages on or off. These warnings apply only
 to the command line usage, not to any conditions that find
 might encounter when it searches directories. The default
 behaviour corresponds to -warn if standard input is a tty,
 and to -nowarn otherwise. If a warning message relating to
 command-line usage is produced, the exit status of find is
 not affected. If the POSIXLY_CORRECT environment variable
 is set, and -warn is also used, it is not specified which,
 if any, warnings will be active.

 GLOBAL OPTIONS
 Global options always return true. Global options take effect
 even for tests which occur earlier on the command line. To
 prevent confusion, global options should be specified on the
 command-line after the list of start points, just before the first
 test, positional option or action. If you specify a global option
 in some other place, find will issue a warning message explaining
 that this can be confusing.

 The global options occur after the list of start points, and so
 are not the same kind of option as -L, for example.

 -d A synonym for -depth, for compatibility with FreeBSD,
 NetBSD, MacOS X and OpenBSD.

 -depth Process each directory's contents before the directory
 itself. The -delete action also implies -depth.

 -files0-from file
 Read the starting points from file instead of getting them
 on the command line. In contrast to the known limitations
 of passing starting points via arguments on the command
 line, namely the limitation of the amount of file names,
 and the inherent ambiguity of file names clashing with
 option names, using this option allows to safely pass an
 arbitrary number of starting points to find.

 Using this option and passing starting points on the
 command line is mutually exclusive, and is therefore not
 allowed at the same time.

 The file argument is mandatory. One can use -files0-from -
 to read the list of starting points from the standard input
 stream, and e.g. from a pipe. In this case, the actions
 -ok and -okdir are not allowed, because they would
 obviously interfere with reading from standard input in
 order to get a user confirmation.

 The starting points in file have to be separated by ASCII
 NUL characters. Two consecutive NUL characters, i.e., a
 starting point with a Zero-length file name is not allowed
 and will lead to an error diagnostic followed by a non-Zero
 exit code later.

 In the case the given file is empty, find does not process
 any starting point and therefore will exit immediately
 after parsing the program arguments. This is unlike the
 standard invocation where find assumes the current
 directory as starting point if no path argument is passed.

 The processing of the starting points is otherwise as
 usual, e.g. find will recurse into subdirectories unless
 otherwise prevented. To process only the starting points,
 one can additionally pass -maxdepth 0.

 Further notes: if a file is listed more than once in the
 input file, it is unspecified whether it is visited more
 than once. If the file is mutated during the operation of
 find, the result is unspecified as well. Finally, the seek
 position within the named file at the time find exits, be
 it with -quit or in any other way, is also unspecified. By
 "unspecified" here is meant that it may or may not work or
 do any specific thing, and that the behavior may change
 from platform to platform, or from findutils release to
 release.

 -help, --help
 Print a summary of the command-line usage of find and exit.

 -ignore_readdir_race
 Normally, find will emit an error message when it fails to
 stat a file. If you give this option and a file is deleted
 between the time find reads the name of the file from the
 directory and the time it tries to stat the file, no error
 message will be issued. This also applies to files or
 directories whose names are given on the command line.
 This option takes effect at the time the command line is
 read, which means that you cannot search one part of the
 filesystem with this option on and part of it with this
 option off (if you need to do that, you will need to issue
 two find commands instead, one with the option and one
 without it).

 Furthermore, find with the -ignore_readdir_race option will
 ignore errors of the -delete action in the case the file
 has disappeared since the parent directory was read: it
 will not output an error diagnostic, and the return code of
 the -delete action will be true.

 -maxdepth levels
 Descend at most levels (a non-negative integer) levels of
 directories below the starting-points. Using -maxdepth 0
 means only apply the tests and actions to the starting-
 points themselves.

 -mindepth levels
 Do not apply any tests or actions at levels less than
 levels (a non-negative integer). Using -mindepth 1 means
 process all files except the starting-points.

 -mount Ignore files on other devices.

 -noignore_readdir_race
 Turns off the effect of -ignore_readdir_race.

 -noleaf
 Do not optimize by assuming that directories contain 2
 fewer subdirectories than their hard link count. This
 option is needed when searching filesystems that do not
 follow the Unix directory-link convention, such as CD-ROM
 or MS-DOS filesystems or AFS volume mount points. Each
 directory on a normal Unix filesystem has at least 2 hard
 links: its name and its `.' entry. Additionally, its
 subdirectories (if any) each have a `..' entry linked to
 that directory. When find is examining a directory, after
 it has statted 2 fewer subdirectories than the directory's
 link count, it knows that the rest of the entries in the
 directory are non-directories (`leaf' files in the
 directory tree). If only the files' names need to be
 examined, there is no need to stat them; this gives a
 significant increase in search speed.

 -version, --version
 Print the find version number and exit.

 -xdev Don't descend into directories on other devices.

 TESTS
 Some tests, for example -newerXY and -samefile, allow comparison
 between the file currently being examined and some reference file
 specified on the command line. When these tests are used, the
 interpretation of the reference file is determined by the options
 -H, -L and -P and any previous -follow, but the reference file is
 only examined once, at the time the command line is parsed. If
 the reference file cannot be examined (for example, the stat(2)
 system call fails for it), an error message is issued, and find
 exits with a nonzero status.

 A numeric argument n can be specified to tests (like -amin,
 -mtime, -gid, -inum, -links, -size, -uid and -used) as

 +n for greater than n,

 -n for less than n,

 n for exactly n.

 Supported tests:

 -amin n
 File was last accessed less than, more than or exactly n
 minutes ago.

 -anewer reference
 Like -newer, but test if the time of the last access of the
 current file is more recent than that of the last data
 modification of the reference file. In other words, this
 test is equivalent to -neweram. Fails if the timestamps
 are equal. If reference is a symbolic link and the -H
 option or the -L option is in effect, then the time of the
 last data modification of the file it points to is always
 used.

 -atime n
 File was last accessed less than, more than or exactly n*24
 hours ago. When find figures out how many 24-hour periods
 ago the file was last accessed, any fractional part is
 ignored, so to match -atime +1, a file has to have been
 accessed at least two days ago.

 -cmin n
 File's status was last changed less than, more than or
 exactly n minutes ago.

 -cnewer reference
 Like -newer, but test if the time of the last status change
 of the current file is more recent than that of the last
 data modification of the reference file. In other words,
 this test is equivalent to -newercm. Fails if the
 timestamps are equal. If reference is a symbolic link and
 the -H option or the -L option is in effect, then the time
 of the last data modification of the file it points to is
 always used.

 -ctime n
 File's status was last changed less than, more than or
 exactly n*24 hours ago. See the comments for -atime to
 understand how rounding affects the interpretation of file
 status change times.

 -empty File is empty and is either a regular file or a directory.

 -executable
 Matches files which are executable and directories which
 are searchable (in a file name resolution sense) by the
 current user. This takes into account access control lists
 and other permissions artefacts which the -perm test
 ignores. This test makes use of the access(2) system call,
 and so can be fooled by NFS servers which do UID mapping
 (or root-squashing), since many systems implement access(2)
 in the client's kernel and so cannot make use of the UID
 mapping information held on the server. Because this test
 is based only on the result of the access(2) system call,
 there is no guarantee that a file for which this test
 succeeds can actually be executed.

 -false Always false.

 -fstype type
 File is on a filesystem of type type. The valid filesystem
 types vary among different versions of Unix; an incomplete
 list of filesystem types that are accepted on some version
 of Unix or another is: ufs, 4.2, 4.3, nfs, tmp, mfs, S51K,
 S52K. You can use -printf with the %F directive to see the
 types of your filesystems.

 -gid n File's numeric group ID is less than, more than or exactly
 n.

 -group gname
 File belongs to group gname (numeric group ID allowed).

 -ilname pattern
 Like -lname, but the match is case insensitive. If the -L
 option or the -follow option is in effect, this test
 returns false unless the symbolic link is broken.

 -iname pattern
 Like -name, but the match is case insensitive. For
 example, the patterns `fo*' and `F??' match the file names
 `Foo', `FOO', `foo', `fOo', etc. The pattern `*foo*` will
 also match a file called '.foobar'.

 -inum n
 File has inode number smaller than, greater than or exactly
 n. It is normally easier to use the -samefile test
 instead.

 -ipath pattern
 Like -path. but the match is case insensitive.

 -iregex pattern
 Like -regex, but the match is case insensitive.

 -iwholename pattern
 See -ipath. This alternative is less portable than -ipath.

 -links n
 File has less than, more than or exactly n hard links.

 -lname pattern
 File is a symbolic link whose contents match shell pattern
 pattern. The metacharacters do not treat `/' or `.'
 specially. If the -L option or the -follow option is in
 effect, this test returns false unless the symbolic link is
 broken.

 -mmin n
 File's data was last modified less than, more than or
 exactly n minutes ago.

 -mtime n
 File's data was last modified less than, more than or
 exactly n*24 hours ago. See the comments for -atime to
 understand how rounding affects the interpretation of file
 modification times.

 -name pattern
 Base of file name (the path with the leading directories
 removed) matches shell pattern pattern. Because the
 leading directories of the file names are removed, the
 pattern should not include a slash, because `-name a/b'
 will never match anything (and you probably want to use
 -path instead). An exception to this is when using only a
 slash as pattern (`-name /'), because that is a valid
 string for matching the root directory "/" (because the
 base name of "/" is "/"). A warning is issued if a `-name`
 pattern can never match, unless the environment variable
 POSIXLY_CORRECT is set or the option -nowarn is used.

 To ignore a directory and the files under it, use -prune
 rather than checking every file in the tree; see an example
 in the description of that action. Braces are not
 recognised as being special, despite the fact that some
 shells including Bash imbue braces with a special meaning
 in shell patterns. The filename matching is performed with
 the use of the fnmatch(3) library function. Don't forget
 to enclose the pattern in quotes in order to protect it
 from expansion by the shell.

 -newer reference
 Succeeds if the time of the last data modification of the
 current file is more recent than that of the last data
 modification of the reference file. In other words, this
 test is equivalent to -newermm, though only -newer is in
 the POSIX standard. Fails if the timestamps are equal. If
 reference is a symbolic link and the -H option or the -L
 option is in effect, then the time of the last data
 modification of the file it points to is always used.

 -newerXY reference
 Succeeds if timestamp X of the file being considered is
 newer than the timestamp Y of the file reference. Fails if
 the timestamps are equal. The letters X and Y can be any
 of the following letters:

 a The access time of the file reference
 B The birth time of the file reference
 c The inode status change time of reference
 m The modification time of the file reference
 t reference is interpreted directly as a time

 Some combinations are invalid; for example, it is invalid
 for X to be t. Some combinations are not implemented on
 all systems; for example B is not supported on all systems.
 If an invalid or unsupported combination of XY is
 specified, a fatal error results. Time specifications are
 interpreted as for the argument to the -d option of GNU
 date. If you try to use the birth time of a reference
 file, and the birth time cannot be determined, a fatal
 error message results. If you specify a test which refers
 to the birth time of files being examined, this test will
 fail for any files where the birth time is unknown.

 -nogroup
 No group corresponds to file's numeric group ID.

 -nouser
 No user corresponds to file's numeric user ID.

 -path pattern
 File name matches shell pattern pattern. The
 metacharacters do not treat `/' or `.' specially; so, for
 example,
 find . -path "./sr*sc"
 will print an entry for a directory called ./src/misc (if
 one exists). To ignore a whole directory tree, use -prune
 rather than checking every file in the tree. Note that the
 pattern match test applies to the whole file name, starting
 from one of the start points named on the command line. It
 would only make sense to use an absolute path name here if
 the relevant start point is also an absolute path. This
 means that this command will never match anything:
 find bar -path /foo/bar/myfile -print
 Find compares the -path argument with the concatenation of
 a directory name and the base name of the file it's
 examining. Since the concatenation will never end with a
 slash, -path arguments ending in a slash will match nothing
 (except perhaps a start point specified on the command
 line). The predicate -path is also supported by HP-UX find
 and is part of the POSIX 2008 standard.

 -perm mode
 File's permission bits are exactly mode (octal or
 symbolic). Since an exact match is required, if you want
 to use this form for symbolic modes, you may have to
 specify a rather complex mode string. For example `-perm
 g=w' will only match files which have mode 0020 (that is,
 ones for which group write permission is the only
 permission set). It is more likely that you will want to
 use the `/' or `-' forms, for example `-perm -g=w', which
 matches any file with group write permission. See the
 EXAMPLES section for some illustrative examples.

 -perm -mode
 All of the permission bits mode are set for the file.
 Symbolic modes are accepted in this form, and this is
 usually the way in which you would want to use them. You
 must specify `u', `g' or `o' if you use a symbolic mode.
 See the EXAMPLES section for some illustrative examples.

 -perm /mode
 Any of the permission bits mode are set for the file.
 Symbolic modes are accepted in this form. You must specify
 `u', `g' or `o' if you use a symbolic mode. See the
 EXAMPLES section for some illustrative examples. If no
 permission bits in mode are set, this test matches any file
 (the idea here is to be consistent with the behaviour of
 -perm -000).

 -perm +mode
 This is no longer supported (and has been deprecated since
 2005). Use -perm /mode instead.

 -readable
 Matches files which are readable by the current user. This
 takes into account access control lists and other
 permissions artefacts which the -perm test ignores. This
 test makes use of the access(2) system call, and so can be
 fooled by NFS servers which do UID mapping (or root-
 squashing), since many systems implement access(2) in the
 client's kernel and so cannot make use of the UID mapping
 information held on the server.

 -regex pattern
 File name matches regular expression pattern. This is a
 match on the whole path, not a search. For example, to
 match a file named ./fubar3, you can use the regular
 expression `.*bar.' or `.*b.*3', but not `f.*r3'. The
 regular expressions understood by find are by default Emacs
 Regular Expressions, but this can be changed with the
 -regextype option.

 -samefile name
 File refers to the same inode as name. When -L is in
 effect, this can include symbolic links.

 -size n[cwbkMG]
 File uses less than, more than or exactly n units of space,
 rounding up. The following suffixes can be used:

 `b' for 512-byte blocks (this is the default if no
 suffix is used)

 `c' for bytes

 `w' for two-byte words

 `k' for kibibytes (KiB, units of 1024 bytes)

 `M' for mebibytes (MiB, units of 1024 * 1024 = 1048576
 bytes)

 `G' for gibibytes (GiB, units of 1024 * 1024 * 1024 =
 1073741824 bytes)

 The size is simply the st_size member of the struct stat
 populated by the lstat (or stat) system call, rounded up as
 shown above. In other words, it's consistent with the
 result you get for ls -l. Bear in mind that the `%k' and
 `%b' format specifiers of -printf handle sparse files
 differently. The `b' suffix always denotes 512-byte blocks
 and never 1024-byte blocks, which is different to the
 behaviour of -ls.

 The + and - prefixes signify greater than and less than, as
 usual; i.e., an exact size of n units does not match.
 IMPORTANT: bear in mind that the size is rounded up to the
 next unit. Therefore -size -1M is not equivalent to
 -size -1048576c. The former only matches empty files, the
 latter matches files from 0 to 1,048,575 bytes.

 -true Always true.

 -type c
 File is of type c:

 b block (buffered) special

 c character (unbuffered) special

 d directory

 p named pipe (FIFO)

 f regular file

 l symbolic link; this is never true if the -L option
 or the -follow option is in effect, unless the
 symbolic link is broken. If you want to search for
 symbolic links when -L is in effect, use -xtype.

 s socket

 D door (Solaris)

 To search for more than one type at once, you can supply
 the combined list of type letters separated by a comma `,'
 (GNU extension).

 -uid n File's numeric user ID is less than, more than or exactly
 n.

 -used n
 File was last accessed less than, more than or exactly n
 days after its status was last changed.

 -user uname
 File is owned by user uname (numeric user ID allowed).

 -wholename pattern
 See -path. This alternative is less portable than -path.

 -writable
 Matches files which are writable by the current user. This
 takes into account access control lists and other
 permissions artefacts which the -perm test ignores. This
 test makes use of the access(2) system call, and so can be
 fooled by NFS servers which do UID mapping (or root-
 squashing), since many systems implement access(2) in the
 client's kernel and so cannot make use of the UID mapping
 information held on the server.

 -xtype c
 The same as -type unless the file is a symbolic link. For
 symbolic links: if the -H or -P option was specified, true
 if the file is a link to a file of type c; if the -L option
 has been given, true if c is `l'. In other words, for
 symbolic links, -xtype checks the type of the file that
 -type does not check. If a symbolic link is broken
 (because the thing it points to does not exist or the link
 points to itself) then -xtype will behave the same as
 -type.

 -context pattern
 (SELinux only) Security context of the file matches glob
 pattern.

 ACTIONS
 -delete
 Delete files or directories; true if removal succeeded. If
 the removal failed, an error message is issued and find's
 exit status will be nonzero (when it eventually exits).

 Warning: Don't forget that find evaluates the command line
 as an expression, so putting -delete first will make find
 try to delete everything below the starting points you
 specified.

 The use of the -delete action on the command line
 automatically turns on the -depth option. As in turn
 -depth makes -prune ineffective, the -delete action cannot
 usefully be combined with -prune. Often, the user might
 want to test a find command line with -print prior to
 adding -delete for the actual removal run. To avoid
 surprising results, it is usually best to remember to use
 -depth explicitly during those earlier test runs.

 The -delete action will fail to remove a directory unless
 it is empty.

 Together with the -ignore_readdir_race option, find will
 ignore errors of the -delete action in the case the file
 has disappeared since the parent directory was read: it
 will not output an error diagnostic, not change the exit
 code to nonzero, and the return code of the -delete action
 will be true.

 -exec command ;
 Execute command; true if 0 status is returned. All
 following arguments to find are taken to be arguments to
 the command until an argument consisting of `;' is
 encountered. The string `{}' is replaced by the current
 file name being processed everywhere it occurs in the
 arguments to the command, not just in arguments where it is
 alone, as in some versions of find. Both of these
 constructions might need to be escaped (with a `\') or
 quoted to protect them from expansion by the shell. See
 the EXAMPLES section for examples of the use of the -exec
 option. The specified command is run once for each matched
 file. The command is executed in the starting directory.
 There are unavoidable security problems surrounding use of
 the -exec action; you should use the -execdir option
 instead.

 -exec command {} +
 This variant of the -exec action runs the specified command
 on the selected files, but the command line is built by
 appending each selected file name at the end; the total
 number of invocations of the command will be much less than
 the number of matched files. The command line is built in
 much the same way that xargs builds its command lines.
 Only one instance of `{}' is allowed within the command,
 and it must appear at the end, immediately before the `+';
 it needs to be escaped (with a `\') or quoted to protect it
 from interpretation by the shell. The command is executed
 in the starting directory. If any invocation with the `+'
 form returns a non-zero value as exit status, then find
 returns a non-zero exit status. If find encounters an
 error, this can sometimes cause an immediate exit, so some
 pending commands may not be run at all. For this reason
 -exec my-command ... {} + -quit may not result in my-
 command actually being run. This variant of -exec always
 returns true.

 -execdir command ;

 -execdir command {} +
 Like -exec, but the specified command is run from the
 subdirectory containing the matched file, which is not
 normally the directory in which you started find. Each
 selected file name except for the root directory "/" is
 prepended with "./". As with -exec, the {} should be
 quoted if find is being invoked from a shell. This a much
 more secure method for invoking commands, as it avoids race
 conditions during resolution of the paths to the matched
 files. As with the -exec action, the `+' form of -execdir
 will build a command line to process more than one matched
 file, but any given invocation of command will only list
 files that exist in the same subdirectory. If you use this
 option, you must ensure that your PATH environment variable
 does not reference `.'; otherwise, an attacker can run any
 commands they like by leaving an appropriately-named file
 in a directory in which you will run -execdir. The same
 applies to having entries in PATH which are empty or which
 are not absolute directory names. If any invocation with
 the `+' form returns a non-zero value as exit status, then
 find returns a non-zero exit status. If find encounters an
 error, this can sometimes cause an immediate exit, so some
 pending commands may not be run at all. The result of the
 action depends on whether the + or the ; variant is being
 used; -execdir command {} + always returns true (though
 failed commands will affect find's eventual exit status),
 while -execdir command {} ; returns true only if command
 returns 0.

 -fls file
 True; like -ls but write to file like -fprint. The output
 file is always created, even if the predicate is never
 matched. See the UNUSUAL FILENAMES section for information
 about how unusual characters in filenames are handled.

 -fprint file
 True; print the full file name into file file. If file
 does not exist when find is run, it is created; if it does
 exist, it is truncated. The file names /dev/stdout and
 /dev/stderr are handled specially; they refer to the
 standard output and standard error output, respectively.
 The output file is always created, even if the predicate is
 never matched. See the UNUSUAL FILENAMES section for
 information about how unusual characters in filenames are
 handled.

 -fprint0 file
 True; like -print0 but write to file like -fprint. The
 output file is always created, even if the predicate is
 never matched. See the UNUSUAL FILENAMES section for
 information about how unusual characters in filenames are
 handled.

 -fprintf file format
 True; like -printf but write to file like -fprint. The
 output file is always created, even if the predicate is
 never matched. See the UNUSUAL FILENAMES section for
 information about how unusual characters in filenames are
 handled.

 -ls True; list current file in ls -dils format on standard
 output. The block counts are of 1 KiB blocks, unless the
 environment variable POSIXLY_CORRECT is set, in which case
 512-byte blocks are used. See the UNUSUAL FILENAMES
 section for information about how unusual characters in
 filenames are handled.

 -ok command ;
 Like -exec but ask the user first. If the user agrees, run
 the command. Otherwise just return false. If the command
 is run, its standard input is redirected from /dev/null.
 This action may not be specified together with the
 -files0-from option.

 The response to the prompt is matched against a pair of
 regular expressions to determine if it is an affirmative or
 negative response. This regular expression is obtained
 from the system if the POSIXLY_CORRECT environment variable
 is set, or otherwise from find's message translations. If
 the system has no suitable definition, find's own
 definition will be used. In either case, the
 interpretation of the regular expression itself will be
 affected by the environment variables LC_CTYPE (character
 classes) and LC_COLLATE (character ranges and equivalence
 classes).

 -okdir command ;
 Like -execdir but ask the user first in the same way as for
 -ok. If the user does not agree, just return false. If
 the command is run, its standard input is redirected from
 /dev/null. This action may not be specified together with
 the -files0-from option.

 -print True; print the full file name on the standard output,
 followed by a newline. If you are piping the output of
 find into another program and there is the faintest
 possibility that the files which you are searching for
 might contain a newline, then you should seriously consider
 using the -print0 option instead of -print. See the
 UNUSUAL FILENAMES section for information about how unusual
 characters in filenames are handled.

 -print0
 True; print the full file name on the standard output,
 followed by a null character (instead of the newline
 character that -print uses). This allows file names that
 contain newlines or other types of white space to be
 correctly interpreted by programs that process the find
 output. This option corresponds to the -0 option of xargs.

 -printf format
 True; print format on the standard output, interpreting `\'
 escapes and `%' directives. Field widths and precisions
 can be specified as with the printf(3) C function. Please
 note that many of the fields are printed as %s rather than
 %d, and this may mean that flags don't work as you might
 expect. This also means that the `-' flag does work (it
 forces fields to be left-aligned). Unlike -print, -printf
 does not add a newline at the end of the string. The
 escapes and directives are:

 \a Alarm bell.

 \b Backspace.

 \c Stop printing from this format immediately and flush
 the output.

 \f Form feed.

 \n Newline.

 \r Carriage return.

 \t Horizontal tab.

 \v Vertical tab.

 \0 ASCII NUL.

 \\ A literal backslash (`\').

 \NNN The character whose ASCII code is NNN (octal).

 A `\' character followed by any other character is treated
 as an ordinary character, so they both are printed.

 %% A literal percent sign.

 %a File's last access time in the format returned by
 the C ctime(3) function.

 %Ak File's last access time in the format specified by
 k, which is either `@' or a directive for the C
 strftime(3) function. The following shows an
 incomplete list of possible values for k. Please
 refer to the documentation of strftime(3) for the
 full list. Some of the conversion specification
 characters might not be available on all systems,
 due to differences in the implementation of the
 strftime(3) library function.

 @ seconds since Jan. 1, 1970, 00:00 GMT, with
 fractional part (see below).

 Time fields:

 H hour (00..23)

 I hour (01..12)

 k hour ( 0..23)

 l hour ( 1..12)

 M minute (00..59)

 p locale's AM or PM

 r time, 12-hour (hh:mm:ss [AP]M)

 S Second (00.00 .. 61.00). There is a
 fractional part (see below).

 T time, 24-hour (hh:mm:ss.xxxxxxxxxx); see
 below for details of the fractional part of
 the seconds field.

 + Date and time, separated by `+', for example
 `2004-04-28+22:22:05.0'. This is a GNU
 extension. The time is given in the current
 timezone (which may be affected by setting
 the TZ environment variable). The seconds
 field includes a fractional part (see below).

 X locale's time representation (H:M:S). The
 seconds field includes a fractional part.

 Z time zone (e.g., EDT), or nothing if no time
 zone is determinable.

 The length of the fractional part of seconds fields
 is of unspecified length and precision. Its length
 will in general vary between findutils releases and
 between systems. This means that it is unwise to
 assume that field has any specific length. The
 length of this field is not usually a guide to the
 precision of timestamps in the underlying file
 system.

 Date fields:

 a locale's abbreviated weekday name (Sun..Sat)

 A locale's full weekday name, variable length
 (Sunday..Saturday)

 b locale's abbreviated month name (Jan..Dec)

 B locale's full month name, variable length
 (January..December)

 c locale's date and time (Sat Nov 04 12:02:33
 EST 1989). The format is the same as for
 ctime(3) and so to preserve compatibility
 with that format, there is no fractional part
 in the seconds field.

 d day of month (01..31)

 D date (mm/dd/yy)

 F date (yyyy-mm-dd)

 h same as b

 j day of year (001..366)

 m month (01..12)

 U week number of year with Sunday as first day
 of week (00..53)

 w day of week (0..6)

 W week number of year with Monday as first day
 of week (00..53)

 x locale's date representation (mm/dd/yy)

 y last two digits of year (00..99)

 Y year (1970...)

 %b The amount of disk space used for this file in
 512-byte blocks. Since disk space is allocated in
 multiples of the filesystem block size this is
 usually greater than %s/512, but it can also be
 smaller if the file is a sparse file.

 %Bk File's birth time, i.e., its creation time, in the
 format specified by k, which is the same as for %A.
 This directive produces an empty string if the
 underlying operating system or filesystem does not
 support birth times.

 %c File's last status change time in the format
 returned by the C ctime(3) function.

 %Ck File's last status change time in the format
 specified by k, which is the same as for %A.

 %d File's depth in the directory tree; 0 means the file
 is a starting-point.

 %D The device number on which the file exists (the
 st_dev field of struct stat), in decimal.

 %f Print the basename; the file's name with any leading
 directories removed (only the last element). For /,
 the result is `/'. See the EXAMPLES section for an
 example.

 %F Type of the filesystem the file is on; this value
 can be used for -fstype.

 %g File's group name, or numeric group ID if the group
 has no name.

 %G File's numeric group ID.

 %h Dirname; the Leading directories of the file's name
 (all but the last element). If the file name
 contains no slashes (since it is in the current
 directory) the %h specifier expands to `.'. For
 files which are themselves directories and contain a
 slash (including /), %h expands to the empty string.
 See the EXAMPLES section for an example.

 %H Starting-point under which file was found.

 %i File's inode number (in decimal).

 %k The amount of disk space used for this file in 1 KiB
 blocks. Since disk space is allocated in multiples
 of the filesystem block size this is usually greater
 than %s/1024, but it can also be smaller if the file
 is a sparse file.

 %l Object of symbolic link (empty string if file is not
 a symbolic link).

 %m File's permission bits (in octal). This option uses
 the `traditional' numbers which most Unix
 implementations use, but if your particular
 implementation uses an unusual ordering of octal
 permissions bits, you will see a difference between
 the actual value of the file's mode and the output
 of %m. Normally you will want to have a leading
 zero on this number, and to do this, you should use
 the # flag (as in, for example, `%#m').

 %M File's permissions (in symbolic form, as for ls).
 This directive is supported in findutils 4.2.5
 (2004) and later.

 %n Number of hard links to file.

 %p File's name.

 %P File's name with the name of the starting-point
 under which it was found removed.

 %s File's size in bytes.

 %S File's sparseness. This is calculated as
 (BLOCKSIZE*st_blocks / st_size). The exact value
 you will get for an ordinary file of a certain
 length is system-dependent. However, normally
 sparse files will have values less than 1.0, and
 files which use indirect blocks may have a value
 which is greater than 1.0. In general the number of
 blocks used by a file is file system dependent. The
 value used for BLOCKSIZE is system-dependent, but is
 usually 512 bytes. If the file size is zero, the
 value printed is undefined. On systems which lack
 support for st_blocks, a file's sparseness is
 assumed to be 1.0.

 %t File's last modification time in the format returned
 by the C ctime(3) function.

 %Tk File's last modification time in the format
 specified by k, which is the same as for %A.

 %u File's user name, or numeric user ID if the user has
 no name.

 %U File's numeric user ID.

 %y File's type (like in ls -l), U=unknown type
 (shouldn't happen)

 %Y File's type (like %y), plus follow symbolic links:
 `L'=loop, `N'=nonexistent, `?' for any other error
 when determining the type of the target of a
 symbolic link.

 %Z (SELinux only) file's security context.

 %{ %[ %(
 Reserved for future use.

 A `%' character followed by any other character is
 discarded, but the other character is printed (don't rely
 on this, as further format characters may be introduced).
 A `%' at the end of the format argument causes undefined
 behaviour since there is no following character. In some
 locales, it may hide your door keys, while in others it may
 remove the final page from the novel you are reading. The
 %m and %d directives support the #, 0 and + flags, but the
 other directives do not, even if they print numbers.
 Numeric directives that do not support these flags include
 G, U, b, D, k and n. The `-' format flag is supported and
 changes the alignment of a field from right-justified
 (which is the default) to left-justified.

 See the UNUSUAL FILENAMES section for information about how
 unusual characters in filenames are handled.

 -prune True; if the file is a directory, do not descend into it.
 If -depth is given, then -prune has no effect. Because
 -delete implies -depth, you cannot usefully use -prune and
 -delete together. For example, to skip the directory
 src/emacs and all files and directories under it, and print
 the names of the other files found, do something like this:
 find . -path ./src/emacs -prune -o -print

 -quit Exit immediately (with return value zero if no errors have
 occurred). This is different to -prune because -prune only
 applies to the contents of pruned directories, while -quit
 simply makes find stop immediately. No child processes
 will be left running. Any command lines which have been
 built by -exec ... + or -execdir ... + are invoked before
 the program is exited. After -quit is executed, no more
 files specified on the command line will be processed. For
 example, `find /tmp/foo /tmp/bar -print -quit` will print
 only `/tmp/foo`.
 One common use of -quit is to stop searching the file
 system once we have found what we want. For example, if we
 want to find just a single file we can do this:
 find / -name needle -print -quit

 OPERATORS
 Listed in order of decreasing precedence:

 ( expr )
 Force precedence. Since parentheses are special to the
 shell, you will normally need to quote them. Many of the
 examples in this manual page use backslashes for this
 purpose: `\(...\)' instead of `(...)'.

 ! expr True if expr is false. This character will also usually
 need protection from interpretation by the shell.

 -not expr
 Same as ! expr, but not POSIX compliant.

 expr1 expr2
 Two expressions in a row are taken to be joined with an
 implied -a; expr2 is not evaluated if expr1 is false.

 expr1 -a expr2
 Same as expr1 expr2.

 expr1 -and expr2
 Same as expr1 expr2, but not POSIX compliant.

 expr1 -o expr2
 Or; expr2 is not evaluated if expr1 is true.

 expr1 -or expr2
 Same as expr1 -o expr2, but not POSIX compliant.

 expr1 , expr2
 List; both expr1 and expr2 are always evaluated. The value
 of expr1 is discarded; the value of the list expr1 , expr2
 is the value of expr2. The comma operator can be useful
 for searching for several different types of thing, but
 traversing the filesystem hierarchy only once. The
 -fprintf action can be used to list the various matched
 items into several different output files.

 Please note that -a when specified implicitly (for example by two
 tests appearing without an explicit operator between them) or
 explicitly has higher precedence than -o. This means that find
 afile bfile -name afile -o -name bfile -print will never print
 afile.

## find / UNUSUAL FILENAMES top

Many of the actions of find result in the printing of data which
 is under the control of other users. This includes file names,
 sizes, modification times and so forth. File names are a
 potential problem since they can contain any character except `\0'
 and `/'. Unusual characters in file names can do unexpected and
 often undesirable things to your terminal (for example, changing
 the settings of your function keys on some terminals). Unusual
 characters are handled differently by various actions, as
 described below.

 -print0, -fprint0
 Always print the exact filename, unchanged, even if the
 output is going to a terminal.

 -ls, -fls
 Unusual characters are always escaped. White space,
 backslash, and double quote characters are printed using C-
 style escaping (for example `\f', `\"'). Other unusual
 characters are printed using an octal escape. Other
 printable characters (for -ls and -fls these are the
 characters between octal 041 and 0176) are printed as-is.

 -printf, -fprintf
 If the output is not going to a terminal, it is printed as-
 is. Otherwise, the result depends on which directive is in
 use. The directives %D, %F, %g, %G, %H, %Y, and %y expand
 to values which are not under control of files' owners, and
 so are printed as-is. The directives %a, %b, %c, %d, %i,
 %k, %m, %M, %n, %s, %t, %u and %U have values which are
 under the control of files' owners but which cannot be used
 to send arbitrary data to the terminal, and so these are
 printed as-is. The directives %f, %h, %l, %p and %P are
 quoted. This quoting is performed in the same way as for
 GNU ls. This is not the same quoting mechanism as the one
 used for -ls and -fls. If you are able to decide what
 format to use for the output of find then it is normally
 better to use `\0' as a terminator than to use newline, as
 file names can contain white space and newline characters.
 The setting of the LC_CTYPE environment variable is used to
 determine which characters need to be quoted.

 -print, -fprint
 Quoting is handled in the same way as for -printf and
 -fprintf. If you are using find in a script or in a
 situation where the matched files might have arbitrary
 names, you should consider using -print0 instead of -print.

 The -ok and -okdir actions print the current filename as-is. This
 may change in a future release.

## find / STANDARDS CONFORMANCE top

For closest compliance to the POSIX standard, you should set the
 POSIXLY_CORRECT environment variable. The following options are
 specified in the POSIX standard (IEEE Std 1003.1-2024 Edition):

 -H This option is supported.

 -L This option is supported.

 -name This option is supported, but POSIX conformance depends on
 the POSIX conformance of the system's fnmatch(3) library
 function. As of findutils-4.2.2 (2004), shell
 metacharacters (`*', `?' or `[]' for example) match a
 leading `.', because IEEE PASC interpretation 126 requires
 this. This is a change from previous versions of
 findutils.

 -type Supported. POSIX specifies `b', `c', `d', `l', `p', `f'
 and `s'. GNU find also supports `D', representing a Door,
 where the OS provides these. Furthermore, GNU find allows
 multiple types to be specified at once in a comma-separated
 list.

 -ok Supported. Interpretation of the response is according to
 the `yes' and `no' patterns selected by setting the
 LC_MESSAGES environment variable. When the POSIXLY_CORRECT
 environment variable is set, these patterns are taken
 system's definition of a positive (yes) or negative (no)
 response. See the system's documentation for
 nl_langinfo(3), in particular YESEXPR and NOEXPR. When
 POSIXLY_CORRECT is not set, the patterns are instead taken
 from find's own message catalogue.

 -newer Supported. If the file specified is a symbolic link, it is
 always dereferenced. This is a change from previous
 behaviour, which used to take the relevant time from the
 symbolic link; see the HISTORY section below.

 -perm Supported. Unsetting the POSIXLY_CORRECT environment
 variable no longer allows the legacy +mode variant of /mode
 to be accepted.

 Other primaries
 The primaries -atime, -ctime, -depth, -exec, -group,
 -links, -mount, -mtime, -nogroup, -nouser, -ok, -path,
 -print, -prune, -size, -user and -xdev are all supported.

 The POSIX standard specifies parentheses `(', `)', negation `!'
 and the logical AND/OR operators -a and -o.

 All other options, predicates, expressions and so forth are
 extensions beyond the POSIX standard. Many of these extensions
 are not unique to GNU find, however.

 The POSIX standard requires that find detects loops:

 The find utility shall detect infinite loops; that is,
 entering a previously visited directory that is an ancestor
 of the last file encountered. When it detects an infinite
 loop, find shall write a diagnostic message to standard
 error and shall either recover its position in the
 hierarchy or terminate.

 GNU find complies with these requirements. The link count of
 directories which contain entries which are hard links to an
 ancestor will often be lower than they otherwise should be. This
 can mean that GNU find will sometimes optimize away the visiting
 of a subdirectory which is actually a link to an ancestor. Since
 find does not actually enter such a subdirectory, it is allowed to
 avoid emitting a diagnostic message. Although this behaviour may
 be somewhat confusing, it is unlikely that anybody actually
 depends on this behaviour. If the leaf optimisation has been
 turned off with -noleaf, the directory entry will always be
 examined and the diagnostic message will be issued where it is
 appropriate. Symbolic links cannot be used to create filesystem
 cycles as such, but if the -L option or the -follow option is in
 use, a diagnostic message is issued when find encounters a loop of
 symbolic links. As with loops containing hard links, the leaf
 optimisation will often mean that find knows that it doesn't need
 to call stat() or chdir() on the symbolic link, so this diagnostic
 is frequently not necessary.

 The -d option is supported for compatibility with various BSD
 systems, but you should use the POSIX-compliant option -depth
 instead.

 The POSIXLY_CORRECT environment variable does not affect the
 behaviour of the -regex or -iregex tests because those tests
 aren't specified in the POSIX standard.

## find / ERRORS top

The -ok and -okdir actions check for user confirmation by writing
 a prompt to the standard error output. These prompts are not
 error messages. Most error messages produced by find are self-
 explanatory. Error messages sometimes include a filename. When
 this happens, the filename is quoted in order to prevent any
 unusual characters in the filename making unwanted changes in the
 state of the terminal. The error messages produced by find are
 intended to be largely self-explanatory. We provide short
 explanations here of some messages. This list is incomplete.

 invalid predicate `-foo'
 This means that the find command line included something that
 started with a dash or other special character (in this case
 -foo). The find program tried to interpret this as a test, action
 or option, but didn't recognise it. If it was intended to be a
 test, check what was specified against the documentation. If, on
 the other hand, the string is the name of a file which has been
 expanded from a wildcard (for example because you have a * on the
 command line), consider using ./* or just . instead.

 unexpected extra predicate
 This usually happens if you have an extra parenthesis on the
 command line (for example find . -print )).

 sanity check of the fnmatch() library function failed
 Please submit a bug report. You may well be asked questions about
 your system, and if you compiled the findutils code yourself, you
 should keep your copy of the build tree around. The likely
 explanation is that your system has a buggy implementation of
 fnmatch which looks enough like the GNU version to fool configure,
 but which doesn't work properly.

 cannot fork
 This normally happens if you use the -exec action or something
 similar (-ok and so forth) but the system has run out of free
 process slots. This is either because the system is very busy and
 the system has reached its maximum process limit, or because you
 have a resource limit in place and you've reached it. Check the
 system for runaway processes (with ps or pstree, if possible).
 Some process slots are normally reserved for use by root.

## find / ENVIRONMENT VARIABLES top

LANG Provides a default value for the internationalization
 variables that are unset or null.

 LC_ALL If set to a non-empty string value, override the values of
 all the other internationalization variables.

 LC_COLLATE
 The POSIX standard specifies that this variable affects the
 pattern matching to be used for the -name option. GNU find
 uses the fnmatch(3) library function, and so support for
 LC_COLLATE depends on the system library. This variable
 also affects the interpretation of the response to -ok;
 while the LC_MESSAGES variable selects the actual pattern
 used to interpret the response to -ok, the interpretation
 of any bracket expressions in the pattern will be affected
 by LC_COLLATE.

 LC_CTYPE
 This variable affects the treatment of character classes
 used in regular expressions and also with the -name test,
 if the system's fnmatch(3) library function supports this.
 This variable also affects the interpretation of any
 character classes in the regular expressions used to
 interpret the response to the prompt issued by -ok. The
 LC_CTYPE environment variable will also affect which
 characters are considered to be unprintable when filenames
 are printed; see the section UNUSUAL FILENAMES.

 LC_MESSAGES
 Determines the locale to be used for internationalised
 messages. If the POSIXLY_CORRECT environment variable is
 set, this also determines the interpretation of the
 response to the prompt made by the -ok action.

 NLSPATH
 Determines the location of the internationalisation message
 catalogues.

 PATH Affects the directories which are searched to find the
 executables invoked by -exec, -execdir, -ok and -okdir.

 POSIXLY_CORRECT
 Determines the block size used by -ls and -fls. If
 POSIXLY_CORRECT is set, blocks are units of 512 bytes.
 Otherwise they are units of 1024 bytes.

 Setting this variable also turns off warning messages (that
 is, implies -nowarn) by default, because POSIX requires
 that apart from the output for -ok, all messages printed on
 standard error are diagnostics and must result in a non-
 zero exit status.

 When POSIXLY_CORRECT is not set, -perm +zzz is treated just
 like -perm /zzz if +zzz is not a valid symbolic mode. When
 POSIXLY_CORRECT is set, such constructs are treated as an
 error.

 When POSIXLY_CORRECT is set, the response to the prompt
 made by the -ok action is interpreted according to the
 system's message catalogue, as opposed to according to
 find's own message translations.

 TZ Affects the time zone used for some of the time-related
 format directives of -printf and -fprintf.

## find / EXAMPLES top

Simple `find|xargs` approach
 • Find files named core in or below the directory /tmp and
 delete them.

 $ find /tmp -name core -type f -print | xargs /bin/rm -f

 Note that this will work incorrectly if there are any
 filenames containing newlines, single or double quotes, or
 spaces.

 Safer `find -print0 | xargs -0` approach
 • Find files named core in or below the directory /tmp and
 delete them, processing filenames in such a way that file or
 directory names containing single or double quotes, spaces or
 newlines are correctly handled.

 $ find /tmp -name core -type f -print0 | xargs -0 /bin/rm -f

 The -name test comes before the -type test in order to avoid
 having to call stat(2) on every file.

 Note that there is still a race between the time find traverses
 the hierarchy printing the matching filenames, and the time the
 process executed by xargs works with that file.

 Processing arbitrary starting points
 • Given that another program proggy pre-filters and creates a
 huge NUL-separated list of files, process those as starting
 points, and find all regular, empty files among them:

 $ proggy | find -files0-from - -maxdepth 0 -type f -empty

 The use of `-files0-from -' means to read the names of the
 starting points from standard input, i.e., from the pipe; and
 -maxdepth 0 ensures that only explicitly those entries are
 examined without recursing into directories (in the case one
 of the starting points is one).

 Executing a command for each file
 • Run file on every file in or below the current directory.

 $ find . -type f -exec file '{}' \;

 Notice that the braces are enclosed in single quote marks to
 protect them from interpretation as shell script punctuation.
 The semicolon is similarly protected by the use of a
 backslash, though single quotes could have been used in that
 case also.

 In many cases, one might prefer the `-exec ... +' or better the
 `-execdir ... +' syntax for performance and security reasons.

 Traversing the filesystem just once — for 2 different actions
 • Traverse the filesystem just once, listing set-user-ID files
 and directories into /root/suid.txt and large files into
 /root/big.txt.

 $ find / \
 \( -perm -4000 -fprintf /root/suid.txt '%#m %u %p\n' \) , \
 \( -size +100M -fprintf /root/big.txt '%-10s %p\n' \)

 This example uses the line-continuation character '\' on the
 first two lines to instruct the shell to continue reading the
 command on the next line.

 Searching files by age
 • Search for files in your home directory which have been
 modified in the last twenty-four hours.

 $ find $HOME -mtime 0

 This command works this way because the time since each file
 was last modified is divided by 24 hours and any remainder is
 discarded. That means that to match -mtime 0, a file will
 have to have a modification in the past which is less than 24
 hours ago.

 Searching files by permissions
 • Search for files which are executable but not readable.

 $ find /sbin /usr/sbin -executable \! -readable -print

 • Search for files which have read and write permission for
 their owner, and group, but which other users can read but not
 write to.

 $ find . -perm 664

 Files which meet these criteria but have other permissions
 bits set (for example if someone can execute the file) will
 not be matched.

 • Search for files which have read and write permission for
 their owner and group, and which other users can read, without
 regard to the presence of any extra permission bits (for
 example the executable bit).

 $ find . -perm -664

 This will match a file which has mode 0777, for example.

 • Search for files which are writable by somebody (their owner,
 or their group, or anybody else).

 $ find . -perm /222

 • Search for files which are writable by either their owner or
 their group.

 $ find . -perm /220
 $ find . -perm /u+w,g+w
 $ find . -perm /u=w,g=w

 All three of these commands do the same thing, but the first
 one uses the octal representation of the file mode, and the
 other two use the symbolic form. The files don't have to be
 writable by both the owner and group to be matched; either
 will do.

 • Search for files which are writable by both their owner and
 their group.

 $ find . -perm -220
 $ find . -perm -g+w,u+w

 Both these commands do the same thing.

 • A more elaborate search on permissions.

 $ find . -perm -444 -perm /222 \! -perm /111
 $ find . -perm -a+r -perm /a+w \! -perm /a+x

 These two commands both search for files that are readable for
 everybody (-perm -444 or -perm -a+r), have at least one write
 bit set (-perm /222 or -perm /a+w) but are not executable for
 anybody (! -perm /111 or ! -perm /a+x respectively).

 Pruning — omitting files and subdirectories
 • Copy the contents of /source-dir to /dest-dir, but omit files
 and directories named .snapshot (and anything in them). It
 also omits files or directories whose name ends in `~', but
 not their contents.

 $ cd /source-dir
 $ find . -name .snapshot -prune -o \( \! -name '*~' -print0 \) \
 | cpio -pmd0 /dest-dir

 The construct -prune -o \( ... -print0 \) is quite common.
 The idea here is that the expression before -prune matches
 things which are to be pruned. However, the -prune action
 itself returns true, so the following -o ensures that the
 right hand side is evaluated only for those directories which
 didn't get pruned (the contents of the pruned directories are
 not even visited, so their contents are irrelevant). The
 expression on the right hand side of the -o is in parentheses
 only for clarity. It emphasises that the -print0 action takes
 place only for things that didn't have -prune applied to them.
 Because the default `and' condition between tests binds more
 tightly than -o, this is the default anyway, but the
 parentheses help to show what is going on.

 • Given the following directory of projects and their associated
 SCM administrative directories, perform an efficient search
 for the projects' roots:

 $ find repo/ \
 \( -exec test -d '{}/.svn' \; \
 -or -exec test -d '{}/.git' \; \
 -or -exec test -d '{}/CVS' \; \
 \) -print -prune

 Sample directories:

 repo/project1/CVS
 repo/gnu/project2/.svn
 repo/gnu/project3/.svn
 repo/gnu/project3/src/.svn
 repo/project4/.git

 Output:

 repo/project1
 repo/gnu/project2
 repo/gnu/project3
 repo/project4

 In this example, -prune prevents unnecessary descent into
 directories that have already been discovered (here we do not
 search project3/src because we already found project3/.svn),
 but ensures sibling directories (project2 and project3) are
 found.

 The -xdev and -mount options
 Normally, find will search inside directories which happen to be
 mount points. In this example, tree/bound1 is a mount point:

 $ find tree -printf 'device: %D path: %p\n'
 device: 40 path: tree
 device: 64770 path: tree/bound1
 device: 64770 path: tree/bound1/on-another-fs

 The -xdev option causes find to visit the mount point, but not the
 items within that directory:

 $ find tree -xdev -printf 'device: %D path: %p\n'
 device: 40 path: tree
 device: 64770 path: tree/bound1

 If we specify -mount we will not visit the mount point at all:

 $ find tree -mount -printf 'device: %D path: %p\n'
 device: 40 path: tree

 Other useful examples
 • Search for several file types.

 $ find /tmp -type f,d,l

 Search for files, directories, and symbolic links in the
 directory /tmp passing these types as a comma-separated list
 (GNU extension), which is otherwise equivalent to the longer,
 yet more portable:

 $ find /tmp \( -type f -o -type d -o -type l \)

 • Search for files with the particular name needle and stop
 immediately when we find the first one.

 $ find / -name needle -print -quit

 • Demonstrate the interpretation of the %f and %h format
 directives of the -printf action for some corner-cases. Here
 is an example including some output.

 $ find . .. / /tmp /tmp/TRACE compile compile/64/tests/find \
 -maxdepth 0 -printf '[%h][%f]\n'
 [.][.]
 [.][..]
 [][/]
 [][tmp]
 [/tmp][TRACE]
 [.][compile]
 [compile/64/tests][find]

## find / EXIT STATUS top

find exits with status 0 if all files are processed successfully,
 greater than 0 if errors occur. This is deliberately a very broad
 description, but if the return value is non-zero, you should not
 rely on the correctness of the results of find.

 When some error occurs, find may stop immediately, without
 completing all the actions specified. For example, some starting
 points may not have been examined or some pending program
 invocations for -exec ... {} + or -execdir ... {} + may not have
 been performed.

## find / HISTORY top

A find program appeared in Version 5 Unix as part of the
 Programmer's Workbench project and was written by Dick Haight.
 Doug McIlroy's A Research UNIX Reader: Annotated Excerpts from the
 Programmer's Manual, 1971–1986 provides some additional details;
 you can read it on-line at
 <https://www.cs.dartmouth.edu/~doug/reader.pdf>.

 GNU find was originally written by Eric Decker, with enhancements
 by David MacKenzie, Jay Plett, and Tim Wood. The idea for find
 -print0 and xargs -0 came from Dan Bernstein.

## find / CAVEATS top

Many of the features of GNU find are not implemented in other
 systems. See COMPATIBILITY for information about compatibility
 between this version of GNU find and older versions of GNU find,
 as well as other implementations of find. Please see the NON-BUGS
 section for an explanation of some possibly-surprising behaviours
 which are not in fact bugs.

 Future Directions for File Name Printing
 The -ls action quotes non-printable characters in the file names
 using C-like backslash escapes. This may change in the future, if
 for example the treatment of unprintable characters is harmonised
 for -ls,-fls,-print,-fprint,-printf and -fprintf.

 Issue 8 of the POSIX standard states that in the future,
 requirements for handling newlines in printed file names may
 change:

 If this utility is directed to display a pathname that
 contains any bytes that have the encoded value of a
 <newline> character when <newline> is a terminator or
 separator in the output format being used, implementations
 are encouraged to treat this as an error. A future version
 of this standard may require implementations to treat this
 as an error.

 One way to prevent future problems around this would be to use
 -print0 in situations where file names may contain newline
 characters.

## find / COMPATIBILITY top

Feature Additions
 Feature Added in Year Also occurs in
 -files0-from 4.9.0 2022
 -newerXY 4.3.3 2007 BSD
 -D 4.3.1 2006
 -O 4.3.1 2006
 -readable 4.3.0 2005
 -writable 4.3.0 2005
 -executable 4.3.0 2005
 -regextype 4.2.24 2004
 -exec ... + 4.2.12 2005 POSIX
 -execdir 4.2.12 2005 BSD
 -okdir 4.2.12 2005
 -samefile 4.2.11 2004
 -H 4.2.5 2004 POSIX
 -L 4.2.5 2004 POSIX
 -P 4.2.5 2004 BSD
 -delete 4.2.3 2004
 -quit 4.2.3 2004
 -d 4.2.3 2004 BSD
 -wholename 4.2.0 2003
 -iwholename 4.2.0 2003
 -ignore_readdir_race 4.2.0 2003
 -fls 4.0 1994
 -ilname 3.8 1993
 -iname 3.8 1993 POSIX (from Issue 8, IEEE Std 1003.1-2024)
 -ipath 3.8 1993
 -iregex 3.8 1993
 -print0 2.0 1990 POSIX (from Issue 8, IEEE Std 1003.1-2024)

 Functional Changes
 Version Year Change
 4.11 2026 As required by
 newer POSIX (from
 Issue 8, IEEE Std
 1003.1-2024), the
 test -mount is no
 longer a synonym
 for -xdev, and now
 skips the mount
 points themselves.
 4.5.12 2013 The syntax -perm
 +MODE is removed,
 in favour of -perm
 /MODE. The +MODE
 syntax had been
 deprecated since
 findutils-4.2.21
 (2005).
 4.3.11 2007 The -delete action
 sets find's exit
 status to a
 nonzero value when
 it fails.
 However, find will
 not exit
 immediately.
 Previously, find's
 exit status was
 unaffected by the
 failure of
 -delete.
 4.3.3 2007 Nanosecond-
 resolution
 timestamps;
 seconds fields are
 no longer
 integers.
 4.3.3 2007 -perm /000 now
 matches all files
 instead of none.
 4.2.2 2004 Shell
 metacharacters
 (`*', `?' or `[]'
 for example) used
 in filename
 patterns match a
 leading `.',
 because IEEE POSIX
 interpretation 126
 requires this.

## find / NON-BUGS top

Operator precedence surprises
 The command find . -name afile -o -name bfile -print will never
 print afile because this is actually equivalent to find . -name
 afile -o \( -name bfile -a -print \). Remember that the
 precedence of -a is higher than that of -o and when there is no
 operator specified between tests, -a is assumed.

 “paths must precede expression” error message
 $ find . -name *.c -print
 find: paths must precede expression
 find: possible unquoted pattern after predicate `-name'?

 This happens when the shell could expand the pattern *.c to more
 than one file name existing in the current directory, and passing
 the resulting file names in the command line to find like this:
 find . -name frcode.c locate.c word_io.c -print
 That command is of course not going to work, because the -name
 predicate allows exactly only one pattern as argument. Instead of
 doing things this way, you should enclose the pattern in quotes or
 escape the wildcard, thus allowing find to use the pattern with
 the wildcard during the search for file name matching instead of
 file names expanded by the parent shell:
 $ find . -name '*.c' -print
 $ find . -name \*.c -print

## find / BUGS top

There are security problems inherent in the behaviour that the
 POSIX standard specifies for find, which therefore cannot be
 fixed. For example, the -exec action is inherently insecure, and
 -execdir should be used instead.

 The environment variable LC_COLLATE has no effect on the -ok
 action.

## find / REPORTING BUGS top

GNU findutils online help:
 <https://www.gnu.org/software/findutils/#get-help>
 Report any translation bugs to
 <https://translationproject.org/team/>

 Report any other issue via the form at the GNU Savannah bug
 tracker:
 <https://savannah.gnu.org/bugs/?group=findutils>
 General topics about the GNU findutils package are discussed at
 the bug-findutils mailing list:
 <https://lists.gnu.org/mailman/listinfo/bug-findutils>

## find / COPYRIGHT top

Copyright © 1990–2026 Free Software Foundation, Inc. License
 GPLv3+: GNU GPL version 3 or later
 <https://gnu.org/licenses/gpl.html>.
 This is free software: you are free to change and redistribute it.
 There is NO WARRANTY, to the extent permitted by law.

## find / SEE ALSO top

chmod(1), locate(1), ls(1), updatedb(1), xargs(1), lstat(2),
 stat(2), ctime(3) fnmatch(3), printf(3), strftime(3), locatedb(5),
 regex(7)

 Full documentation <https://www.gnu.org/software/findutils/find>
 or available locally via: info find

## find / COLOPHON top

This page is part of the findutils (find utilities) project.
 Information about the project can be found at
 ⟨http://www.gnu.org/software/findutils/⟩. If you have a bug report
 for this manual page, see
 ⟨https://savannah.gnu.org/bugs/?group=findutils⟩. This page was
 obtained from the project's upstream Git repository
 ⟨git://git.savannah.gnu.org/findutils.git⟩ on 2026-08-03. (At
 that time, the date of the most recent commit that was found in
 the repository was 2026-07-23.) If you discover any rendering
 problems in this HTML version of the page, or you believe there is
 a better or more up-to-date source for the page, or you have
 corrections or improvements to the information in this COLOPHON
 (which is not part of the original manual page), send a mail to
 man-pages@man7.org

findutils 2025-10-12 FIND(1)

Pages that refer to this page:
 dpkg(1),
 dpkg-name(1),
 find-filter(1),
 grep(1),
 ippfind(1),
 locate(1),
 mkaf(1),
 pmlogger_daily(1),
 tar(1),
 updatedb(1),
 xargs(1),
 fts(3),
 proc(5),
 proc_pid_exe(5),
 hier(7),
 symlink(7)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## chmod / Overview

chmod(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

chmod(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | SETUID AND SETGID BITS | RESTRICTED DELETION FLAG OR STICKY BIT | OPTIONS | AUTHOR | REPORTING BUGS | COPYRIGHT | SEE ALSO | COLOPHON

CHMOD(1) User Commands CHMOD(1)

## chmod / NAME top

chmod - change file mode bits

## chmod / SYNOPSIS top

chmod [OPTION]... MODE[,MODE]... FILE...
 chmod [OPTION]... OCTAL-MODE FILE...
 chmod [OPTION]... --reference=RFILE FILE...

## chmod / DESCRIPTION top

This manual page documents the GNU version of chmod. chmod
 changes the file mode bits of each given file according to mode,
 which can be either a symbolic representation of changes to make,
 or an octal number representing the bit pattern for the new mode
 bits.

 The format of a symbolic mode is [ugoa...][[-+=][perms...]...],
 where perms is either zero or more letters from the set rwxXst, or
 a single letter from the set ugo. Multiple symbolic modes can be
 given, separated by commas.

 A combination of the letters ugoa controls which users' access to
 the file will be changed: the user who owns it (u), other users in
 the file's group (g), other users not in the file's group (o), or
 all users (a). If none of these are given, the effect is as if
 (a) were given, but bits that are set in the umask are not
 affected.

 The operator + causes the selected file mode bits to be added to
 the existing file mode bits of each file; - causes them to be
 removed; and = causes them to be added and causes unmentioned bits
 to be removed except that a directory's unmentioned set user and
 group ID bits are not affected.

 The letters rwxXst select file mode bits for the affected users:
 read (r), write (w), execute (or search for directories) (x),
 execute/search only if the file is a directory or already has
 execute permission for some user (X), set user or group ID on
 execution (s), restricted deletion flag or sticky bit (t).
 Instead of one or more of these letters, you can specify exactly
 one of the letters ugo: the permissions granted to the user who
 owns the file (u), the permissions granted to other users who are
 members of the file's group (g), and the permissions granted to
 users that are in neither of the two preceding categories (o).

 A numeric mode is from one to four octal digits (0-7), derived by
 adding up the bits with values 4, 2, and 1. Omitted digits are
 assumed to be leading zeros. The first digit selects the set user
 ID (4) and set group ID (2) and restricted deletion or sticky (1)
 attributes. The second digit selects permissions for the user who
 owns the file: read (4), write (2), and execute (1); the third
 selects permissions for other users in the file's group, with the
 same values; and the fourth for other users not in the file's
 group, with the same values.

 chmod doesn't change the permissions of symbolic links; the chmod
 system call cannot change their permissions on most systems, and
 most systems ignore permissions of symbolic links. However, for
 each symbolic link listed on the command line, chmod changes the
 permissions of the pointed-to file. In contrast, chmod ignores
 symbolic links encountered during recursive directory traversals.
 Options that modify this behavior are described in the OPTIONS
 section.

## chmod / SETUID AND SETGID BITS top

chmod clears the set-group-ID bit of a regular file if the file's
 group ID does not match the user's effective group ID or one of
 the user's supplementary group IDs, unless the user has
 appropriate privileges. Additional restrictions may cause the
 set-user-ID and set-group-ID bits of MODE or RFILE to be ignored.
 This behavior depends on the policy and functionality of the
 underlying chmod system call. When in doubt, check the underlying
 system behavior.

 For directories chmod preserves set-user-ID and set-group-ID bits
 unless you explicitly specify otherwise. You can set or clear the
 bits with symbolic modes like u+s and g-s. To clear these bits
 for directories with a numeric mode requires an additional leading
 zero like 00755, leading minus like -6000, or leading equals like
 =755.

## chmod / RESTRICTED DELETION FLAG OR STICKY BIT top

The restricted deletion flag or sticky bit is a single bit, whose
 interpretation depends on the file type. For directories, it
 prevents unprivileged users from removing or renaming a file in
 the directory unless they own the file or the directory; this is
 called the restricted deletion flag for the directory, and is
 commonly found on world-writable directories like /tmp. For
 regular files on some older systems, the bit saves the program's
 text image on the swap device so it will load more quickly when
 run; this is called the sticky bit.

## chmod / OPTIONS top

Change the mode of each FILE to MODE. With --reference, change
 the mode of each FILE to that of RFILE.

 -c, --changes
 like verbose but report only when a change is made

 -f, --silent, --quiet
 suppress most error messages

 -v, --verbose
 output a diagnostic for every file processed

 --dereference
 affect the referent of each symbolic link, rather than the
 symbolic link itself

 -h, --no-dereference
 affect each symbolic link, rather than the referent

 --no-preserve-root
 do not treat '/' specially (the default)

 --preserve-root
 fail to operate recursively on '/'

 --reference=RFILE
 use RFILE's mode instead of specifying MODE values. RFILE
 is always dereferenced if a symbolic link.

 -R, --recursive
 change files and directories recursively

 The following options modify how a hierarchy is traversed when the
 -R option is also specified. If more than one is specified, only
 the final one takes effect. -H is the default.

 -H if a command line argument is a symlink to a directory,
 traverse it

 -L traverse every symbolic link to a directory encountered

 -P do not traverse any symbolic links

 --help display this help and exit

 --version
 output version information and exit

 Each MODE is of the form
 '[ugoa]*([-+=]([rwxXst]*|[ugo]))+|[-+=][0-7]+'.

## chmod / AUTHOR top

Written by David MacKenzie and Jim Meyering.

## chmod / REPORTING BUGS top

Report bugs to: bug-coreutils@gnu.org
 GNU coreutils home page: <https://www.gnu.org/software/coreutils/>
 General help using GNU software: <https://www.gnu.org/gethelp/>
 Report any translation bugs to
 <https://translationproject.org/team/>

## chmod / COPYRIGHT top

Copyright © 2026 Free Software Foundation, Inc. License GPLv3+:
 GNU GPL version 3 or later <https://gnu.org/licenses/gpl.html>.
 This is free software: you are free to change and redistribute it.
 There is NO WARRANTY, to the extent permitted by law.

## chmod / SEE ALSO top

chmod(2)

 Full documentation <https://www.gnu.org/software/coreutils/chmod>
 or available locally via: info '(coreutils) chmod invocation'

## chmod / COLOPHON top

This page is part of the coreutils (basic file, shell and text
 manipulation utilities) project. Information about the project
 can be found at ⟨http://www.gnu.org/software/coreutils/⟩. If you
 have a bug report for this manual page, see
 ⟨http://www.gnu.org/software/coreutils/⟩. This page was obtained
 from the tarball coreutils-9.11.tar.xz fetched from
 ⟨http://ftp.gnu.org/gnu/coreutils/⟩ on 2026-08-03. If you
 discover any rendering problems in this HTML version of the page,
 or you believe there is a better or more up-to-date source for the
 page, or you have corrections or improvements to the information
 in this COLOPHON (which is not part of the original manual page),
 send a mail to man-pages@man7.org

GNU coreutils 9.11 April 2026 CHMOD(1)

Pages that refer to this page:
 bash(1),
 chacl(1),
 find(1),
 indomcachectl(1),
 nfs4_setfacl(1),
 rsync(1),
 setfacl(1),
 chmod(2),
 fcntl_locking(2),
 lp(4),
 rpm-spec(5),
 rsyncd.conf(5),
 path_resolution(7),
 rpm-lua(7),
 symlink(7),
 xattr(7),
 zic(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## ps / Overview

ps(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

ps(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | EXAMPLES | SIMPLE PROCESS SELECTION | PROCESS SELECTION BY LIST | OUTPUT FORMAT CONTROL | OUTPUT MODIFIERS | THREAD DISPLAY | OTHER INFORMATION | NOTES | PROCESS FLAGS | PROCESS STATE CODES | OBSOLETE SORT KEYS | AIX FORMAT DESCRIPTORS | STANDARD FORMAT SPECIFIERS | ENVIRONMENT VARIABLES | PERSONALITY | BUGS | SEE ALSO | STANDARDS | AUTHOR | COLOPHON

PS(1) General Commands Manual PS(1)

## ps / NAME top

ps - report a snapshot of the current processes.

## ps / SYNOPSIS top

ps [option ...]

## ps / DESCRIPTION top

ps displays information about a selection of the active processes.
 If you want a repetitive update of the selection and the displayed
 information, use top instead.

 This version of ps accepts several kinds of options.

 • Unix options, which may be grouped and must be preceded by a
 dash.

 • BSD options, which may be grouped and must not be used with a
 dash.

 • GNU long options, which are preceded by two dashes.

 Options of different types may be freely mixed, but conflicts can
 appear. There are some synonymous options, which are functionally
 identical, due to the many standards and ps implementations that
 this ps is compatible with.

 By default, ps selects all processes with the same effective user
 ID (euid=EUID) as the current user and associated with the same
 terminal as the invoker. It displays the process ID (pid=PID),
 the terminal associated with the process (tname=TTY), the
 cumulated CPU time in [DD-]hh:mm:ss format (time=TIME), and the
 executable name (ucmd=CMD). Output is unsorted by default.

 The use of BSD-style options will add process state (stat=STAT) to
 the default display and show the command args (args=COMMAND)
 instead of the executable name. You can override this with the
 PS_FORMAT environment variable. The use of BSD-style options will
 also change the process selection to include processes on other
 terminals (TTYs) that are owned by you; alternately, this may be
 described as setting the selection to be the set of all processes
 filtered to exclude processes owned by other users or not on a
 terminal. These effects are not considered when options are
 described as being "identical" below, so -M will be considered
 identical to Z and so on.

 Except as described below, process selection options are additive.
 The default selection is discarded, and then the selected
 processes are added to the set of processes to be displayed. A
 process will thus be shown if it meets any of the given selection
 criteria.

## ps / EXAMPLES top

To see every process on the system using standard syntax:
 ps -e
 ps -ef
 ps -eF
 ps -ely

 To see every process on the system using BSD syntax:
 ps ax
 ps axu

 To print a process tree:
 ps -ejH
 ps axjf

 To get info about threads:
 ps -eLf
 ps axms

 To get security info:
 ps -eo euser,ruser,suser,fuser,f,comm,label
 ps axZ
 ps -eM

 To see every process running as root (real & effective ID) in user
 format:
 ps -U root -u root u

 To see every process with a user-defined format:
 ps -eo pid,tid,class,rtprio,ni,pri,psr,pcpu,stat,wchan:14,comm
 ps axo stat,euid,ruid,tty,tpgid,sess,pgrp,ppid,pid,pcpu,comm
 ps -Ao pid,tt,user,fname,tmout,f,wchan

 Print only the process IDs of syslogd:
 ps -C syslogd -o pid=

 Print only the name of PID 42:
 ps -q 42 -o comm=

## ps / SIMPLE PROCESS SELECTION top

a Lift the BSD-style "only yourself" restriction, which is
 imposed upon the set of all processes when some BSD-style
 (without "-") options are used or when the ps personality
 setting is BSD-like. The set of processes selected in this
 manner is in addition to the set of processes selected by
 other means. An alternate description is that this option
 causes ps to list all processes with a terminal (tty), or
 to list all processes when used together with the x option.

 -A Select all processes. Identical to -e.

 -a Select all processes except both session leaders (see
 getsid(2)) and processes not associated with a terminal.

 -d Select all processes except session leaders.

 --deselect
 Select all processes except those that fulfill the
 specified conditions (negates the selection). Identical to
 -N.

 -e Select all processes. Identical to -A.

 g Really all, even session leaders. This flag is obsolete
 and may be discontinued in a future release. It is
 normally implied by the a flag, and is only useful when
 operating in the sunos4 personality.

 -N Select all processes except those that fulfill the
 specified conditions (negates the selection). Identical to
 --deselect.

 T Select all processes associated with this terminal.
 Identical to the t option without any argument.

 r Restrict the selection to only running processes.

 x Lift the BSD-style "must have a tty" restriction, which is
 imposed upon the set of all processes when some BSD-style
 (without "-") options are used or when the ps personality
 setting is BSD-like. The set of processes selected in this
 manner is in addition to the set of processes selected by
 other means. An alternate description is that this option
 causes ps to list all processes owned by you (same EUID as
 ps), or to list all processes when used together with the a
 option.

## ps / PROCESS SELECTION BY LIST top

These options accept a single argument in the form of a
 blank-separated or comma-separated list. They can be used
 multiple times. For example: ps -p "1 2" -p 3,4

 123 Identical to --pid 123.

 +123 Identical to --sid 123.

 -123 Select by process group ID (PGID).

 -C cmdlist
 Select by command name. This selects the processes whose
 executable name is given in cmdlist. NOTE: The command
 name is not the same as the command line. Previous versions
 of procps and the kernel truncated this command name to 15
 characters. This limitation is no longer present in both.
 If you depended on matching only 15 characters, you may no
 longer get a match.

 -G grplist
 Select by real group ID (RGID) or name. This selects the
 processes whose real group name or ID is in the grplist
 list. The real group ID identifies the group of the user
 who created the process, see getgid(2).

 -g grplist
 Select by session OR by effective group name. Selection by
 session is specified by many standards, but selection by
 effective group is the logical behavior that several other
 operating systems use. This ps will select by session when
 the list is completely numeric (as sessions are). Group ID
 numbers will work only when some group names are also
 specified. See the -s and --group options.

 --Group grplist
 Select by real group ID (RGID) or name. Identical to -G.

 --group grplist
 Select by effective group ID (EGID) or name. This selects
 the processes whose effective group name or ID is in
 grplist. The effective group ID describes the group whose
 file access permissions are used by the process (see
 getegid(2)). The -g option is often an alternative to
 --group.

 p pidlist
 Select by process ID. Identical to -p and --pid.

 -p pidlist
 Select by PID. This selects the processes whose process ID
 numbers appear in pidlist. Identical to p and --pid.

 --pid pidlist
 Select by process ID. Identical to -p and p.

 --ppid pidlist
 Select by parent process ID. This selects the processes
 with a parent process ID in pidlist. That is, it selects
 processes that are children of those listed in pidlist.

 q pidlist
 Select by process ID (quick mode). Identical to -q and
 --quick-pid.

 -q pidlist
 Select by PID (quick mode). This selects the processes
 whose process ID numbers appear in pidlist. With this
 option ps reads the necessary info only for the pids listed
 in the pidlist and doesn't apply additional filtering
 rules. The order of pids is unsorted and preserved. No
 additional selection options, sorting and forest type
 listings are allowed in this mode. Identical to q and
 --quick-pid.

 --quick-pid pidlist
 Select by process ID (quick mode). Identical to -q and q.

 -s sesslist
 Select by session ID. This selects the processes with a
 session ID specified in sesslist.

 --sid sesslist
 Select by session ID. Identical to -s.

 t ttylist
 Select by tty. Nearly identical to -t and --tty, but can
 also be used with an empty ttylist to indicate the terminal
 associated with ps. Using the T option is considered
 cleaner than using t with an empty ttylist.

 -t ttylist
 Select by tty. This selects the processes associated with
 the terminals given in ttylist. Terminals (ttys, or
 screens for text output) can be specified in several forms:
 /dev/ttyS1, ttyS1, S1. A plain "-" may be used to select
 processes not attached to any terminal.

 --tty ttylist
 Select by terminal. Identical to -t and t.

 U userlist
 Select by effective user ID (EUID) or name. This selects
 the processes whose effective user name or ID is in
 userlist. The effective user ID describes the user whose
 file access permissions are used by the process (see
 geteuid(2)). Identical to -u and --user.

 -U userlist
 Select by real user ID (RUID) or name. It selects the
 processes whose real user name or ID is in the userlist
 list. The real user ID identifies the user who created the
 process, see getuid(2).

 -u userlist
 Select by effective user ID (EUID) or name. This selects
 the processes whose effective user name or ID is in
 userlist.

 The effective user ID describes the user whose file access
 permissions are used by the process (see geteuid(2)). Identical
 to U and --user.

 --User userlist
 Select by real user ID (RUID) or name. Identical to -U.

 --user userlist
 Select by effective user ID (EUID) or name. Identical to
 -u and U.

## ps / OUTPUT FORMAT CONTROL top

These options are used to choose the information displayed by ps.
 The output may differ by personality. The options in brackets at
 the end of the description are the format equivalents.

 -c Show different scheduler information for the -l option. (-O
 cls,pri).

 --context
 Display security context format (for SELinux). (-o
 pid,context,cmd).

 -f Do full-format listing. This option can be combined with
 many other Unix-style options to add additional columns.
 It also causes the command arguments to be printed. When
 used with -L, the NLWP (number of threads) and LWP (thread
 ID) columns will be added. See the c option, the format
 keyword args, and the format keyword comm. (-o
 uid,pid,ppid,c,stime,tty,time,cmd).

 -F Extra full format. See the -f option, which -F implies.
 (-o uid,pid,ppid,c,sz,rss,psr,stime,tty,time,cmd).

 --format format
 user-defined format. Identical to -o and o.

 j BSD job control format. (-o
 ppid,pid,pgid,sid,tty,tpgid,stat,uid,time,cmd a)

 -j Jobs format. (-o pid,pgid,sid,tty,time,ucmd)

 l Display BSD long format. (-o
 f,uid,pid,ppid,pri,ni,vsz,rss,wchan,stat,tty,time,cmd a)

 -l Long format. The -y option is often useful with this. (-o
 f,uid,pid,ppid,c,pri,ni,addr,sz,wchan,tty,time,ucmd)

 -M Add a column of security data. Identical to Z (for
 SELinux). (-o context,pid,tty,time,ucmd)

 O format
 is preloaded o (overloaded). The BSD O option can act like
 -O (user-defined output format with some common fields
 predefined) or can be used to specify sort order.
 Heuristics are used to determine the behavior of this
 option. To ensure that the desired behavior is obtained
 (sorting or formatting), specify the option in some other
 way (e.g., with -O or --sort). When used as a formatting
 option, it is identical to -O, with the BSD personality.

 -O format
 Like -o, but preloaded with some default columns.
 Identical to -o pid,format,state,tname,time,command or
 -o pid,format,tname,time,cmd, see -o below.

 o format
 Specify user-defined format. Identical to -o and --format.

 -o format
 User-defined format. format is a single argument in the
 form of a blank-separated or comma-separated list, which
 offers a way to specify individual output columns. The
 recognized keywords are described in the STANDARD FORMAT
 SPECIFIERS section below. Headers may be renamed (ps -o
 pid,ruser=RealUser -o comm=Command) as desired. If all
 column headers are empty (ps -o pid= -o comm=) then the
 header line will not be output. Column width will increase
 as needed for wide headers; this may be used to widen up
 columns such as WCHAN (ps -o pid,wchan=WIDE-WCHAN-COLUMN -o
 comm). Explicit width control (ps opid,wchan:42,cmd) is
 offered too. The behavior of ps -o pid=X,comm=Y varies
 with personality; output may be one column named "X,comm=Y"
 or two columns named "X" and "Y". Use multiple -o options
 when in doubt. Use the PS_FORMAT environment variable to
 specify a default as desired; DefSysV and DefBSD are macros
 that may be used to choose the default Unix or BSD columns.

 -P Add a column showing psr. (-o pid,psr,s,tty,time,ucmd)

 s Display signal format. (-o
 uid,pid,pending,blocked,ignored,caught,stat,tty,bsdtime,cmd
 a)

 u Display user-oriented format. (-o
 user,pid,pcpu,pmem,vsz,rss,tty,stat,start_time,bsdtime,args
 a)

 v Display virtual memory format. (-o
 pid,tty,stat,bsdtime,majflt,trs,drs,rss,pmem,args a)

 X Register format. ( -o
 pid,stackp,esp,eip,tmout,alarm,stat,tty,bsdtime,args a)

 -y Do not show flags; show rss in place of addr. This option
 can only be used with -l.

 Z Add a column of security data. Identical to -M (for
 SELinux).

## ps / OUTPUT MODIFIERS top

c Show the true command name. This is derived from the name
 of the executable file, rather than from the argv value.
 Command arguments and any modifications to them are thus
 not shown. This option effectively turns the args format
 keyword into the comm format keyword; it is useful with the
 -f format option and with the various BSD-style format
 options, which all normally display the command arguments.
 See the -f option, the format keyword args, and the format
 keyword comm.

 --cols n
 Set screen width.

 --columns n
 Set screen width.

 --cumulative
 Include some dead child process data (as a sum with the
 parent).

 -D format
 Set the date format of the lstart field to format. This
 format is parsed by strftime(3) and should be a maximum of
 24 characters to not mis-align columns.

 --date-format format
 Identical to -D.

 --delimiter delim
 Set the delimiter between each column to delim instead of
 variable space. Must be a single character.

 e Show the environment after the command.

 f ASCII art process hierarchy (forest).

 --forest
 ASCII art process tree.

 h No header. (or, one header per screen in the BSD
 personality). The h option is problematic. Standard BSD
 ps uses this option to print a header on each page of
 output, but older Linux ps uses this option to totally
 disable the header. This version of ps follows the Linux
 usage of not printing the header unless the BSD personality
 has been selected, in which case it prints a header on each
 page of output. Regardless of the current personality, you
 can use the long options --headers and --no-headers to
 enable printing headers each page or disable headers
 entirely, respectively.

 -H Show process hierarchy (forest).

 --headers
 Repeat header lines, one per page of output.

 k spec Specify sorting order. Sorting syntax is
 [+|-]key[,[+|-]key[,...]]. Choose a multi-letter key from
 the STANDARD FORMAT SPECIFIERS section. The "+" is
 optional since default direction is increasing numerical or
 lexicographic order. Identical to --sort.

 Examples:
 ps jaxkuid,-ppid,+pid
 ps axk comm o comm,args
 ps kstart_time -ef

 --lines n
 Set screen height.

 n Numeric output for WCHAN and USER (including all types of
 UID and GID).

 --no-headers
 Print no header line at all. --no-heading is an alias for
 this option.

 O order
 Sorting order (overloaded). The BSD O option can act like
 -O (user-defined output format with some common fields
 predefined) or can be used to specify sort order.
 Heuristics are used to determine the behavior of this
 option. To ensure that the desired behavior is obtained
 (sorting or formatting), specify the option in some other
 way (e.g., with -O or --sort).

 For sorting, obsolete BSD O option syntax is
 O[+|-]k1[,[+|-]k2[,...]]. It orders the processes listing
 according to the multilevel sort specified by the sequence
 of one-letter short keys k1,k2, ... described in the
 OBSOLETE SORT KEYS section below. The "+" is currently
 optional, merely re-iterating the default direction on a
 key, but may help to distinguish an O sort from an O
 format. The "-" reverses direction only on the key it
 precedes.

 --rows n
 Set screen height.

 S Sum up some information, such as CPU usage, from dead child
 processes into their parent. This is useful for examining
 a system where a parent process repeatedly forks off
 short-lived children to do work.

 --sort spec
 Specify sorting order. Sorting syntax is
 [+|-]key[,[+|-]key[,...]]. Choose a multi-letter key from
 the STANDARD FORMAT SPECIFIERS section. The "+" is
 optional since default direction is increasing numerical or
 lexicographic order. Identical to k. For example: ps jax
 --sort=uid,-ppid,+pid

 --signames
 Show signal masks using abbreviated signal names and
 expands the column. If the column width cannot show all
 signals, the column will end with a plus "+". Columns with
 only a hyphen have no signals.

 w Wide output. Use this option twice for unlimited width.

 -w Wide output. Use this option twice for unlimited width.

 --width n
 Set screen width.

## ps / THREAD DISPLAY top

H Show threads as if they were processes.

 -L Show threads, possibly with LWP and NLWP columns.

 m Show threads after processes.

 -m Show threads after processes.

 -T Show threads, possibly with SPID column.

## ps / OTHER INFORMATION top

--help section
 Print a help message. The section argument can be one of
 simple, list, output, threads, misc, or all. The argument
 can be shortened to one of the underlined letters as in:
 s|l|o|t|m|a.

 --info Print debugging info.

 L List all format specifiers.

 V Print the procps-ng version.

 -V Print the procps-ng version.

 --version
 Print the procps-ng version.

## ps / NOTES top

This ps works by reading the virtual files in /proc. This ps does
 not need to be setuid kmem or have any privileges to run. Do not
 give this ps any special permissions.

 CPU usage is currently expressed as the percentage of time spent
 running during the entire lifetime of a process. This is not
 ideal, and it does not conform to the standards that ps otherwise
 conforms to. CPU usage is unlikely to add up to exactly 100%.

 The SIZE and RSS fields don't count some parts of a process
 including the page tables, kernel stack, struct thread_info, and
 struct task_struct. This is usually at least 20 KiB of memory
 that is always resident. SIZE is the virtual size of the process
 (code+data+stack).

 Processes marked <defunct> are dead processes (so-called
 "zombies") that remain because their parent has not destroyed them
 properly. These processes will be destroyed by init(8) if the
 parent process exits.

 If the length of the username is greater than the width of the
 display column, the username will be truncated. See the -o and -O
 formatting options to customize length.

 Commands options such as ps -aux are not recommended as it is a
 confusion of two different standards. According to the POSIX and
 Unix standards, the above command asks to display all processes
 with a TTY (generally the commands users are running) plus all
 processes owned by a user named x. If that user doesn't exist,
 then ps will assume you really meant "ps aux".

## ps / PROCESS FLAGS top

The sum of these values is displayed in the "F" column, which is
 provided by the flags output specifier:

 1 forked but didn't exec
 4 used super-user privileges

## ps / PROCESS STATE CODES top

Here are the different values that the s, stat and state output
 specifiers (header "STAT" or "S") will display to describe the
 state of a process:

 D uninterruptible sleep (usually I/O)
 I idle kernel thread
 R running or runnable (on run queue)
 S interruptible sleep (waiting for an
 event to complete)
 T stopped by job control signal
 t stopped by debugger during the tracing
 W paging (not valid since Linux 2.6)
 X dead (should never be seen)
 Z defunct (“zombie”) process, terminated
 but not reaped by its parent

 For BSD formats and when the stat keyword is used, additional
 characters may be displayed:

 < high-priority (not nice to other users)
 N low-priority (nice to other users)
 L has pages locked into memory (for real-
 time and custom I/O)
 s is a session leader
 l is multi-threaded (using CLONE_THREAD,
 like NPTL pthreads do)
 + is in the foreground process group

## ps / OBSOLETE SORT KEYS top

These keys are used by the BSD O option (when it is used for
 sorting). The GNU --sort option doesn't use these keys, but the
 specifiers described below in the STANDARD FORMAT SPECIFIERS
 section. Note that the values used in sorting are the internal
 values ps uses and not the "cooked" values used in some of the
 output format fields (e.g., sorting on tty will sort into device
 number, not according to the terminal name displayed). Pipe ps
 output into the sort(1) command if you want to sort the cooked
 values.
 Key Long Description
 ───────────────────────────────────────────────────────────────────
 c cmd simple name of executable
 C pcpu cpu utilization
 f flags flags as in long format F field
 g pgrp process group ID
 G tpgid controlling tty process group ID
 j cutime cumulative user time
 J cstime cumulative system time
 k utime user time
 m min_flt number of minor page faults
 M maj_flt number of major page faults
 n cmin_flt cumulative minor page faults
 N cmaj_flt cumulative major page faults
 o session session ID
 p pid process ID
 P ppid parent process ID
 r rss resident set size
 R resident resident pages
 s size memory size in kibibytes
 S share amount of shared pages
 t tty the device number of the controlling tty
 T start_time time process was started
 U uid user ID number
 u user user name
 v vsize total VM size in KiB
 y priority kernel scheduling priority

## ps / AIX FORMAT DESCRIPTORS top

This ps supports AIX format descriptors, which work somewhat like
 the formatting codes of printf(1) and printf(3). The NORMAL codes
 are described in the next section.
 Code Normal Header
 ────────────────────────
 %C pcpu %CPU
 %G group GROUP
 %P ppid PPID
 %U user USER
 %a args COMMAND
 %c comm COMMAND
 %g rgroup RGROUP
 %n nice NI
 %p pid PID
 %r pgid PGID
 %t etime ELAPSED
 %u ruser RUSER
 %x time TIME
 %y tty TTY
 %z vsz VSZ

## ps / STANDARD FORMAT SPECIFIERS top

Here are the different keywords that may be used to control the
 output format (e.g., with option -o) or to sort the selected
 processes with the GNU-style --sort option.

 For example: ps -eo pid,user,args --sort user

 This version of ps tries to recognize most of the keywords used in
 other implementations of ps.

 The following user-defined format specifiers may contain spaces:
 args, cmd, comm, command, fname, ucmd, ucomm, lstart, bsdstart,
 start.

 Some keywords may not be available for sorting.

 Code Header Description
 ───────────────────────────────────────────────────────────────────
 %cpu %CPU cpu utilization of the process in "##.#"
 format. Currently, it is the CPU time
 used divided by the time the process has
 been running (cputime/realtime ratio),
 expressed as a percentage. It will not
 add up to 100% unless you are lucky.
 (alias pcpu).

 %mem %MEM ratio of the process's resident set size
 to the physical memory on the machine,
 expressed as a percentage. (alias pmem).

 ag_id AGID The autogroup identifier associated with a
 process which operates in conjunction with
 the CFS scheduler to improve interactive
 desktop performance.

 ag_nice AGNI The autogroup nice value which affects
 scheduling of all processes in that group.

 args COMMAND A command with all its arguments as a
 string. Modifications to the arguments
 may be shown. The column contents may
 include spaces. A process marked
 “<defunct>” is partly dead, waiting to be
 fully destroyed by its parent. Sometimes
 the process arguments will be unavailable;
 when this happens, ps instead reports the
 executable name in brackets. (alias cmd,
 command). See also the comm format
 keyword, the -f option, and the c option.

 When specified last, this column will
 extend to the edge of the display. If ps
 can not determine the display width, as
 when output is redirected (piped) into a
 file or another command, the output width
 is undefined (it may be 80, unlimited,
 determined by the TERM variable, and so
 on). The COLUMNS environment variable,
 which can be overridden with the --cols,
 --columns or --width option may be used to
 exactly determine the width in this case.
 The w or -w option may be also be used to
 adjust width.

 blocked BLOCKED mask of the blocked signals, see
 signal(7). According to the width of the
 field, a 32 or 64-bit mask in hexadecimal
 format is displayed, unless the --signames
 option is used. (alias sig_block,
 sigmask).

 bsdstart START time the command started. If the process
 was started less than 24 hours ago, the
 output format is " HH:MM", else it is "
 Mmm:SS" (where Mmm is the three letters of
 the month). See also
 lstart, start, start_time, and stime.

 bsdtime TIME accumulated cpu time, user + system. The
 display format is usually "MMM:SS", but
 can be shifted to the right if the process
 used more than 999 minutes of cpu time.

 c C processor utilization. Currently, this is
 the integer value of the percent usage
 over the lifetime of the process. (see
 %cpu).

 caught CAUGHT mask of the caught signals, see signal(7).
 According to the width of the field, a 32
 or 64 bits mask in hexadecimal format is
 displayed, unless the --signames option is
 used. (alias sig_catch, sigcatch).

 cgname CGNAME display name of control groups to which
 the process belongs.

 cgroup CGROUP display control groups to which the
 process belongs.

 cgroupns CGROUPNS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 class CLS scheduling class of the process. (alias
 policy, cls). Field's possible values
 are:

 - not reported
 TS SCHED_OTHER
 FF SCHED_FIFO
 RR SCHED_RR
 B SCHED_BATCH
 ISO SCHED_ISO
 IDL SCHED_IDLE
 DLN SCHED_DEADLINE
 ? unknown value

 cls CLS scheduling class of the process. (alias
 policy, cls). Field's possible values
 are:

 - not reported
 TS SCHED_OTHER
 FF SCHED_FIFO
 RR SCHED_RR
 B SCHED_BATCH
 ISO SCHED_ISO
 IDL SCHED_IDLE
 DLN SCHED_DEADLINE
 ? unknown value

 cmd CMD see args. (alias args, command).

 comm COMMAND command name (only the executable name).
 The output in this column may contain
 spaces. (alias ucmd, ucomm). See also
 the args format keyword, the -f option,
 and the c option.

 When specified last, this column will
 extend to the edge of the display. If ps
 can not determine display width, as when
 output is redirected (piped) into a file
 or another command, the output width is
 undefined (it may be 80, unlimited,
 determined by the TERM variable, and so
 on). The COLUMNS environment variable or
 --cols option may be used to exactly
 determine the width in this case. The
 w or -w option may be also be used to
 adjust width.

 command COMMAND See args. (alias args, command).

 cp CP per-mill (tenths of a percent) CPU usage.
 (see %cpu).

 cpu CPU See psr. (alias cpuid, lastcpu, psr).

 cpuid CPUID See psr. (alias cpu, lastcpu, psr).

 cputime TIME cumulative CPU time, "[DD-]hh:mm:ss"
 format. (alias time).

 cputimes TIME cumulative CPU time in seconds (alias
 times).

 cuc %CUC The CPU utilization of a process,
 including dead children, in an extended
 "##.###" format. (see also %cpu, c, cp,
 cuu, pcpu).

 cuu %CUU The CPU utilization of a process in an
 extended "##.###" format. (see also %cpu,
 c, cp, cuc, pcpu).

 docker DOCKER The abbreviated id of the docker container
 within which a task is running. If a
 process is not running inside a container,
 a dash ('-') will be shown.

 drs DRS data resident set size, the amount of
 private memory reserved by a process. It
 is also known as DATA. Such memory may
 not yet be mapped to rss but will always
 be included in the vsz amount.

 egid EGID effective group ID number of the process
 as a decimal integer. (alias gid).

 egroup EGROUP effective group ID of the process. This
 will be the textual group ID, if it can be
 obtained and the field width permits, or a
 decimal representation otherwise. (alias
 group).

 eip EIP instruction pointer. As of kernel 4.9.xx
 will be zeroed out unless task is exiting
 or being core dumped.

 esp ESP stack pointer. As of kernel 4.9.xx will
 be zeroed out unless task is exiting or
 being core dumped.

 etime ELAPSED elapsed time since the process was
 started, in the form [[DD-]hh:]mm:ss.

 etimes ELAPSED elapsed time since the process was
 started, in seconds.

 environ ENVIRON environment variables for the process.
 euid EUID effective user ID (alias uid).

 euser EUSER effective user name. This will be the
 textual user ID, if it can be obtained and
 the field width permits, or a decimal
 representation otherwise. The n option
 can be used to force the decimal
 representation. (alias uname, user).

 exe EXE path to the executable. Useful if path
 cannot be printed via cmd, comm or args
 format options.

 f F flags associated with the process, see the
 PROCESS FLAGS section. (alias flag,
 flags).

 fds FDS total open file descriptors.

 fgid FGID filesystem access group ID. (alias
 fsgid).

 fgroup FGROUP filesystem access group ID. This will be
 the textual group ID, if it can be
 obtained and the field width permits, or a
 decimal representation otherwise. (alias
 fsgroup).

 flag F see f. (alias f, flags).

 flags F see f. (alias f, flag).

 fname COMMAND first 8 bytes of the base name of the
 process's executable file. The output in
 this column may contain spaces.

 fuid FUID filesystem access user ID. (alias fsuid).

 fuser FUSER filesystem access user ID. This will be
 the textual user ID, if it can be obtained
 and the field width permits, or a decimal
 representation otherwise.

 gid GID see egid. (alias egid).

 group GROUP see egroup. (alias egroup).

 htprv HTPRV The amount of private memory backed by
 hugetlbfs page which is not counted in the
 rss or pss format options.

 htshr HTSHR The amount of shared memory backed by
 hugetlbfs page which is not counted in the
 rss or pss format options.

 ignored IGNORED mask of the ignored signals, see
 signal(7). According to the width of the
 field, a 32 or 64 bits mask in hexadecimal
 format is displayed, unless the --signames
 option is used. (alias sig_ignore,
 sigignore).

 ipcns IPCNS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 label LABEL security label, most commonly used for
 SELinux context data. This is for the
 Mandatory Access Control ("MAC") found on
 high-security systems.

 lastcpu C See psr. (alias cpu, cpuid, psr).

 lstart STARTED time the command started. This will be in
 the form "DDD mmm HH:MM:SS YYY" unless
 changed by the -D option.

 lsession SESSION displays the login session identifier of a
 process, if systemd support has been
 included.

 luid LUID displays Login ID associated with a
 process.

 lwp LWP light weight process (thread) ID of the
 dispatchable entity (alias spid, tid).
 See tid for additional information.

 lxc LXC The name of the lxc container within which
 a task is running. If a process is not
 running inside a container, a dash ('-')
 will be shown.

 machine MACHINE displays the machine name for processes
 assigned to VM or container, if systemd
 support has been included.

 maj_flt MAJFLT The number of major page faults that have
 occurred with this process.

 min_flt MINFLT The number of minor page faults that have
 occurred with this process.

 mntns MNTNS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 netns NETNS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 ni NI nice value. This ranges from 19 (nicest)
 to -20 (not nice to others), see nice(1).
 (alias nice).

 nice NI see ni.(alias ni).

 nlwp NLWP number of lwps (threads) in the process.
 (alias thcount).

 numa NUMA The node associated with the most recently
 used processor. A -1 means that NUMA
 information is unavailable.

 nwchan WCHAN address of the kernel function where the
 process is sleeping (use wchan if you want
 the kernel function name).

 oom OOM Out of Memory Score. The value, ranging
 from 0 to +1000, used to select task(s) to
 kill when memory is exhausted.

 oomadj OOMADJ Out of Memory Adjustment Factor. The
 value is added to the current out of
 memory score which is then used to
 determine which task to kill when memory
 is exhausted.

 ouid OWNER displays the Unix user identifier of the
 owner of the session of a process, if
 systemd support has been included.

 pcap PCAP Permitted Capabilities of the process,
 displayed as a hexadecimal bitmask. See
 capabilities(7).

 pcaps PCAPS Permitted Capabilities of the process,
 displayed as a string of capability names.
 See capabilities(7).

 pcpu %CPU see %cpu. (alias %cpu).

 pending PENDING mask of the pending signals. See
 signal(7). Signals pending on the process
 are distinct from signals pending on
 individual threads. Use the m option or
 the -m option to see both. According to
 the width of the field, a 32 or 64 bits
 mask in hexadecimal format is displayed,
 unless the --signames option is used.
 (alias sig).

 pgid PGID process group ID or, equivalently, the
 process ID of the process group leader.
 (alias pgrp).

 pgrp PGRP see pgid. (alias pgid).

 pid PID a number representing the process ID
 (alias tgid).

 pidns PIDNS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 pmem %MEM see %mem. (alias %mem).

 policy POL scheduling class of the process. (alias
 class, cls). Possible values are:

 - not reported
 TS SCHED_OTHER
 FF SCHED_FIFO
 RR SCHED_RR
 B SCHED_BATCH
 ISO SCHED_ISO
 IDL SCHED_IDLE
 DLN SCHED_DEADLINE
 ? unknown value

 ppid PPID parent process ID.

 pri PRI priority of the process. Higher number
 means higher priority.

 psr PSR processor that process last executed on.
 (alias cpu, cpuid, lastcpu).

 pss PSS Proportional share size, the non-swapped
 physical memory, with shared memory
 proportionally accounted to all tasks
 mapping it.

 rbytes RBYTES Number of bytes which this process really
 did cause to be fetched from the storage
 layer.

 rchars RCHARS Number of bytes which this task has caused
 to be read from storage.

 rgid RGID real group ID.

 rgroup RGROUP real group name. This will be the textual
 group ID, if it can be obtained and the
 field width permits, or a decimal
 representation otherwise.

 rops ROPS Number of read I/O operations—that is,
 system calls such as read(2) and pread(2).

 rss RSS resident set size, the non-swapped
 physical memory that a task has used (in
 kibibytes). (alias rssize, rsz).

 rssize RSS see rss. (alias rss, rsz).

 rsz RSZ see rss. (alias rss, rssize).

 rtprio RTPRIO realtime priority.

 ruid RUID real user ID.

 ruser RUSER real user ID. This will be the textual
 user ID, if it can be obtained and the
 field width permits, or a decimal
 representation otherwise.

 s S minimal state display (one character).
 See section PROCESS STATE CODES for the
 different values. See also stat if you
 want additional information displayed.
 (alias state).

 sched SCH scheduling policy of the process. The
 policies SCHED_OTHER (SCHED_NORMAL),
 SCHED_FIFO, SCHED_RR, SCHED_BATCH,
 SCHED_ISO, SCHED_IDLE and SCHED_DEADLINE
 are respectively displayed as 0, 1, 2, 3,
 4, 5 and 6.

 seat SEAT displays the identifier associated with
 all hardware devices assigned to a
 specific workplace, if systemd support has
 been included.

 sess SESS session ID or, equivalently, the process
 ID of the session leader. (alias session,
 sid).

 sgi_p P processor that the process is currently
 executing on. Displays "*" if the process
 is not currently running or runnable.

 sgid SGID saved group ID. (alias svgid).

 sgroup SGROUP saved group name. This will be the
 textual group ID, if it can be obtained
 and the field width permits, or a decimal
 representation otherwise.

 sid SID see sess. (alias sess, session).

 sig PENDING see pending. (alias pending, sig_pend).

 sigcatch CAUGHT see caught. (alias caught, sig_catch).

 sigignore IGNORED see ignored. (alias ignored, sig_ignore).

 sigmask BLOCKED see blocked. (alias blocked, sig_block).

 size SIZE approximate amount of swap space that
 would be required if the process were to
 dirty all writable pages and then be
 swapped out. This number is very rough!

 slice SLICE displays the slice unit which a process
 belongs to, if systemd support has been
 included.

 spid SPID see lwp. (alias lwp, tid).

 stackp STACKP address of the bottom (start) of stack for
 the process.

 start STARTED time the command started. If the process
 was started less than 24 hours ago, the
 output format is "HH:MM:SS", else it is
 " Mmm dd" (where Mmm is a three-letter
 month name). See also bsdstart, start,
 start_time, and stime.

 start_time START starting time or date of the process.
 Only the year will be displayed if the
 process was not started the same year ps
 was invoked, or "MmmDD" if it was not
 started the same day, or "HH:MM"
 otherwise. See also bsdstart, start,
 lstart, and stime.

 stat STAT multi-character process state. See
 section PROCESS STATE CODES for the
 different values meaning. See also
 s and state if you just want the first
 character displayed.

 state S see s. (alias s).

 stime STIME see start_time. (alias start_time).

 suid SUID saved user ID. (alias svuid).

 supgid SUPGID group ids of supplementary groups, if any.
 See getgroups(2).

 supgrp SUPGRP group names of supplementary groups, if
 any. See getgroups(2).

 suser SUSER saved user name. This will be the textual
 user ID, if it can be obtained and the
 field width permits, or a decimal
 representation otherwise. (alias svuser).

 svgid SVGID see sgid. (alias sgid).

 svuid SVUID see suid. (alias suid).

 sz SZ size in physical pages of the core image
 of the process. This includes text, data,
 and stack space. Device mappings are
 currently excluded; this is subject to
 change. See vsz and rss.

 tgid TGID a number representing the thread group to
 which a task belongs (alias pid). It is
 the process ID of the thread group leader.

 thcount THCNT see nlwp. (alias nlwp). number of kernel
 threads owned by the process.

 tid TID the unique number representing a
 dispatchable entity (alias spid, tid).
 This value may also appear as: a process
 ID (pid); a process group ID (pgrp); a
 session ID for the session leader (sid); a
 thread group ID for the thread group
 leader (tgid); and a tty process group ID
 for the process group leader (tpgid).

 time TIME cumulative CPU time, "[DD-]HH:MM:SS"
 format. (alias cputime).

 timens TIMENS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 times TIME cumulative CPU time in seconds (alias
 cputimes).

 tname TTY controlling tty (terminal). (alias tt,
 tty).

 tpgid TPGID ID of the foreground process group on the
 tty (terminal) that the process is
 connected to, or -1 if the process is not
 connected to a tty.

 trs TRS text resident set size, the amount of
 physical memory devoted to executable
 code.

 tt TT controlling tty (terminal). (alias tname,
 tty).

 tty TT controlling tty (terminal). (alias tname,
 tt).

 ucmd CMD see comm. (alias comm, ucomm).

 ucomm COMMAND see comm. (alias comm, ucmd).

 uid UID see euid. (alias euid).

 uname USER see euser. (alias euser, user).

 unit UNIT displays unit which a process belongs to,
 if systemd support has been included.

 user USER see euser. (alias euser, uname).

 userns USERNS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 uss USS Unique set size, the non-swapped physical
 memory, which is not shared with an
 another task.

 utsns UTSNS Unique inode number describing the
 namespace the process belongs to. See
 namespaces(7).

 uunit UUNIT displays user unit which a process belongs
 to, if systemd support has been included.

 vsize VSZ see vsz. (alias vsz).

 vsz VSZ virtual memory size of the process in KiB
 (1024-byte units). Device mappings are
 currently excluded; this is subject to
 change. (alias vsize).

 wbytes WBYTES Number of bytes which this process caused
 to be sent to the storage layer.

 wcbytes WCBYTES Number of cancelled write bytes.

 wchan WCHAN name of the kernel function in which the
 process is sleeping.

 wchars WCHARS Number of bytes which this task has
 caused, or shall cause to be written to
 disk.

 wops WOPS Number of write I/O operations—that is,
 system calls such as write(2) and
 pwrite(2).

## ps / ENVIRONMENT VARIABLES top

The following environment variables could affect ps:

 COLUMNS
 Override default display width.

 LINES
 Override default display height.

 PS_PERSONALITY
 Set to one of posix, old, linux, bsd, sun, digital... (see
 section PERSONALITY below).

 CMD_ENV
 Set to one of posix, old, linux, bsd, sun, digital... (see
 section PERSONALITY below).

 I_WANT_A_BROKEN_PS
 Force obsolete command line interpretation.

 LC_TIME
 Date format.

 LIBPROC_HIDE_KERNEL
 Set this to any value to hide kernel threads normally displayed
 with the -e option. This is equivalent to selecting --ppid 2 -p
 2 --deselect instead. Also works in BSD mode.

 PS_COLORS
 Not currently supported.

 PS_FORMAT
 Default output format override. You may set this to a format
 string of the type used for the -o option. The DefSysV and
 DefBSD values are particularly useful.

 POSIXLY_CORRECT
 Don't find excuses to ignore bad "features".

 POSIX2
 When set to "on", acts as POSIXLY_CORRECT.

 UNIX95
 Don't find excuses to ignore bad "features".

 _XPG
 Cancel CMD_ENV=irix non-standard behavior.

 In general, it is a bad idea to set these variables. The one
 exception is CMD_ENV or PS_PERSONALITY, which could be set to
 Linux for normal systems. Without that setting, ps follows the
 useless and bad parts of the Unix98 standard.

## ps / PERSONALITY top

390 like the OS/390 OpenEdition ps
 aix like AIX ps
 bsd like FreeBSD ps (totally non-standard)
 compaq like Digital Unix ps
 debian like the old Debian ps
 digital like Tru64 (was Digital Unix, was OSF/1) ps
 gnu like the old Debian ps
 hp like HP-UX ps
 hpux like HP-UX ps
 irix like Irix ps
 linux ***** recommended *****
 old like the original Linux ps (totally non-standard)
 os390 like OS/390 Open Edition ps
 posix standard
 s390 like OS/390 Open Edition ps
 sco like SCO ps
 sgi like Irix ps
 solaris2 like Solaris 2+ (SunOS 5) ps
 sunos4 like SunOS 4 (Solaris 1) ps (totally non-standard)
 svr4 standard
 sysv standard
 tru64 like Tru64 (was Digital Unix, was OSF/1) ps
 unix standard
 unix95 standard
 unix98 standard

## ps / BUGS top

The fields bsdstart and start will only show the abbreviated month
 name in English. The fields lstart and stime will show the
 abbreviated month name in the configured locale but may exceed the
 column width due to the different lengths for abbreviated month
 and day names across languages.

## ps / SEE ALSO top

pgrep(1), pstree(1), top(1), strftime(3), proc(5),
 capabilities(7).

## ps / STANDARDS top

This ps conforms to the following standards.

 • Version 2 of the Single Unix Specification

 • The Open Group Technical Standard Base Specifications, Issue 6

 • IEEE Std 1003.1, 2004 Edition

 • X/Open System Interfaces Extension [UP XSI]

 • ISO/IEC 9945:2003

## ps / AUTHOR top

ps was originally written by Branko Lankester ⟨lankeste@fwi.uva.
 nl⟩. Michael K. Johnson ⟨johnsonm@redhat.com⟩ re-wrote it
 significantly to use the proc filesystem, changing a few things in
 the process. Michael Shields ⟨mjshield@nyx.cs.du.edu⟩ added the
 pid-list feature. Charles Blake ⟨cblake@bbn.com⟩ added
 multi-level sorting, the dirent-style library, the device
 name-to-number mmaped database, the approximate binary search
 directly on System.map, and many code and documentation cleanups.
 David Mossberger-Tang wrote the generic BFD support for psupdate.
 Albert Cahalan ⟨albert@users.sf.net⟩ rewrote ps for full Unix98
 and BSD support, along with some ugly hacks for obsolete and
 foreign syntax.

 Please send bug reports to ⟨procps@freelists.org⟩. No
 subscription is required or suggested.

## ps / COLOPHON top

This page is part of the procps-ng (/proc filesystem utilities)
 project. Information about the project can be found at
 ⟨https://gitlab.com/procps-ng/procps⟩. If you have a bug report
 for this manual page, see
 ⟨https://gitlab.com/procps-ng/procps/blob/master/Documentation/bugs.md⟩.
 This page was obtained from the project's upstream Git repository
 ⟨https://gitlab.com/procps-ng/procps.git⟩ on 2026-08-04. (At that
 time, the date of the most recent commit that was found in the
 repository was 2026-07-30.) If you discover any rendering
 problems in this HTML version of the page, or you believe there is
 a better or more up-to-date source for the page, or you have
 corrections or improvements to the information in this COLOPHON
 (which is not part of the original manual page), send a mail to
 man-pages@man7.org

procps-ng 2025-04-23 PS(1)

Pages that refer to this page:
 free(1),
 fuser(1),
 htop(1),
 kill(1@@procps-ng),
 killall(1),
 pcp-ps(1),
 pcp-xsos(1),
 pgrep(1),
 pidstat(1),
 pmap(1),
 pmlogger_janitor(1),
 pmsleep(1),
 pslog(1),
 pstree(1),
 pv(1),
 pwdx(1),
 slabtop(1),
 systemd(1),
 systemd-cgls(1),
 systemd-firstboot(1),
 systemd-nspawn(1),
 tcpdump(1),
 tload(1),
 top(1),
 uptime(1),
 w(1),
 proc(5),
 proc_pid_stat(5),
 credentials(7),
 pid_namespaces(7),
 pthreads(7),
 sched(7),
 lsof(8),
 systemd-machined.service(8),
 tcpdump(8),
 vmstat(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## ss / Overview

ss(8) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

ss(8) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | OPTIONS | STATE-FILTER | EXPRESSION | HOST SYNTAX | USAGE EXAMPLES | SEE ALSO | AUTHOR | COLOPHON

SS(8) System Manager's Manual SS(8)

## ss / NAME top

ss - another utility to investigate sockets

## ss / SYNOPSIS top

ss [options] [ FILTER ]

## ss / DESCRIPTION top

ss is used to dump socket statistics. It allows showing
 information similar to netstat. It can display more TCP and state
 information than other tools.

## ss / OPTIONS top

When no option is used ss displays a list of open non-listening
 sockets (e.g. TCP/UNIX/UDP) that have established connections.

 -h, --help
 Show summary of options.

 -V, --version
 Output version information.

 -H, --no-header
 Suppress header line.

 -Q, --no-queues
 Suppress sending and receiving queue columns.

 -O, --oneline
 Print each socket's data on a single line.

 -n, --numeric
 Do not try to resolve service names. Show exact bandwidth
 values, instead of human-readable values.

 -r, --resolve
 Try to resolve numeric address/ports.

 -a, --all
 Display both listening and non-listening (for TCP this
 means established connections) sockets.

 -l, --listening
 Display only listening sockets (these are omitted by
 default).

 -B, --bound-inactive
 Display only TCP bound but inactive (not listening,
 connecting, etc.) sockets (these are omitted by default).

 -o, --options
 Show timer information. For TCP protocol, the output format
 is:

 timer:(<timer_name>,<expire_time>,<retrans>)

 <timer_name>
 the name of the timer, there are five kinds of timer
 names:

 on : means one of these timers: TCP retrans timer,
 TCP early retrans timer and tail loss probe timer

 keepalive: tcp keep alive timer

 timewait: timewait stage timer

 persist: zero window probe timer

 unknown: none of the above timers

 <expire_time>
 how long until the timer will expire

 <retrans>
 how many times retransmissions have occurred

 -e, --extended
 Show detailed socket information. The output format is:

 uid:<uid_number> ino:<inode_number> sk:<cookie>

 <uid_number>
 the user id the socket belongs to

 <inode_number>
 the socket's inode number in VFS

 <cookie>
 a uuid of the socket

 -m, --memory
 Show socket memory usage. The output format is:

 skmem:(r<rmem_alloc>,rb<rcv_buf>,t<wmem_alloc>,tb<snd_buf>,
 f<fwd_alloc>,w<wmem_queued>,o<opt_mem>,
 bl<back_log>,d<sock_drop>)

 <rmem_alloc>
 the memory allocated for receiving packets

 <rcv_buf>
 the total memory that can be allocated for receiving
 packets

 <wmem_alloc>
 the memory used for sending packets (which has been
 sent to layer 3)

 <snd_buf>
 the total memory that can be allocated for sending
 packets

 <fwd_alloc>
 the memory allocated by the socket as cache, but not
 used for receiving/sending packets yet. If memory is
 needed to send/receive packets, the memory in this
 cache will be used before allocating additional
 memory.

 <wmem_queued>
 The memory allocated for sending packets (which has
 not been sent to layer 3)

 <opt_mem>
 The memory used for storing socket options, e.g.,
 the key for TCP MD5 signature

 <back_log>
 The memory used for the sk backlog queue. On a
 process context, if the process is receiving
 packets, and a new packet is received, it will be
 put into the sk backlog queue, so it can be received
 by the process immediately.

 <sock_drop>
 the number of packets dropped before they are de-
 multiplexed into the socket

 -p, --processes
 Show processes using sockets.

 -T, --threads
 Show threads using sockets. Implies -p.

 -i, --info
 Show internal TCP information. Below fields may appear:

 ts show string "ts" if the timestamp option is set

 sack show string "sack" if the sack option is set

 ecn show string "ecn" if the explicit congestion
 notification option is set

 ecnseen
 show string "ecnseen" if the saw ecn flag is found
 in received packets

 fastopen
 show string "fastopen" if the fastopen option is set

 cong_alg
 the congestion algorithm name, the default
 congestion algorithm is "cubic"

 wscale:<snd_wscale>:<rcv_wscale>
 if window scale option is used, this field shows the
 send scale factor and receive scale factor

 rto:<icsk_rto>
 tcp re-transmission timeout value, the unit is
 millisecond

 backoff:<icsk_backoff>
 used for exponential backoff re-transmission, the
 actual re-transmission timeout value is icsk_rto <<
 icsk_backoff

 rtt:<rtt>/<rttvar>
 rtt is the average round trip time, rttvar is the
 mean deviation of rtt, their units are millisecond

 ato:<ato>
 ack timeout, unit is millisecond, used for delay ack
 mode

 mss:<mss>
 max segment size

 cwnd:<cwnd>
 congestion window size

 pmtu:<pmtu>
 path MTU value

 ssthresh:<ssthresh>
 tcp congestion window slow start threshold

 bytes_acked:<bytes_acked>
 bytes acked

 bytes_received:<bytes_received>
 bytes received

 segs_out:<segs_out>
 segments sent out

 segs_in:<segs_in>
 segments received

 send <send_bps>bps
 egress bps

 lastsnd:<lastsnd>
 how long it has been since the last packet sent, the
 unit is millisecond

 lastrcv:<lastrcv>
 how long it has been since the last packet received,
 the unit is millisecond

 lastack:<lastack>
 how long it has been since the last ack received,
 the unit is millisecond

 pacing_rate <pacing_rate>bps/<max_pacing_rate>bps
 the pacing rate and max pacing rate

 rcv_space:<rcv_space>
 a helper variable for TCP internal auto tuning
 socket receive buffer

 tcp-ulp-mptcp flags:[MmBbJjecv]
 token:<rem_token(rem_id)/loc_token(loc_id)> seq:<sn>
 sfseq:<ssn> ssnoff:<off> maplen:<maplen>
 MPTCP subflow information

 --tos Show ToS and priority information. Below fields may appear:

 tos IPv4 Type-of-Service byte

 tclass IPv6 Traffic Class byte

 class_id
 Class id set by net_cls cgroup. If class is zero
 this shows priority set by SO_PRIORITY.

 --cgroup
 Show cgroup information. Below fields may appear:

 cgroup Cgroup v2 pathname. This pathname is relative to the
 mount point of the hierarchy.

 --tipcinfo
 Show internal tipc socket information.

 -K, --kill
 Attempts to forcibly close sockets. This option displays
 sockets that are successfully closed and silently skips
 sockets that the kernel does not support closing. It
 supports IPv4 and IPv6 sockets only.

 -s, --summary
 Print summary statistics. This option does not parse socket
 lists obtaining summary from various sources. It is useful
 when amount of sockets is so huge that parsing
 /proc/net/tcp is painful.

 -E, --events
 Continually display sockets as they are destroyed

 -Z, --context
 As the -p option but also shows process security context.
 If the -T option is used, also shows thread security
 context.

 For netlink(7) sockets the initiating process context is
 displayed as follows:

 1. If valid pid show the process context.

 2. If destination is kernel (pid = 0) show kernel
 initial context.

 3. If a unique identifier has been allocated by the
 kernel or netlink user, show context as
 "unavailable". This will generally indicate that
 a process has more than one netlink socket
 active.

 -z, --contexts
 As the -Z option but also shows the socket context. The
 socket context is taken from the associated inode and is
 not the actual socket context held by the kernel. Sockets
 are typically labeled with the context of the creating
 process, however the context shown will reflect any policy
 role, type and/or range transition rules applied, and is
 therefore a useful reference.

 -N NSNAME, --net=NSNAME
 Switch to the specified network namespace name.

 -b, --bpf
 Show socket classic BPF filters (only administrators are
 allowed to get this information).

 -4, --ipv4
 Display only IP version 4 sockets (alias for -f inet).

 -6, --ipv6
 Display only IP version 6 sockets (alias for -f inet6).

 -0, --packet
 Display PACKET sockets (alias for -f link).

 -t, --tcp
 Display TCP sockets.

 -u, --udp
 Display UDP sockets.

 -d, --dccp
 Display DCCP sockets.

 -w, --raw
 Display RAW sockets.

 -x, --unix
 Display Unix domain sockets (alias for -f unix).

 -S, --sctp
 Display SCTP sockets.

 --tipc Display tipc sockets (alias for -f tipc).

 --vsock
 Display vsock sockets (alias for -f vsock).

 --xdp Display XDP sockets (alias for -f xdp).

 -M, --mptcp
 Display MPTCP sockets.

 --inet-sockopt
 Display inet socket options.

 -f FAMILY, --family=FAMILY
 Display sockets of type FAMILY. Currently the following
 families are supported: unix, inet, inet6, link, netlink,
 vsock, tipc, xdp.

 -A QUERY, --query=QUERY, --socket=QUERY
 List of socket tables to dump, separated by commas. The
 following identifiers are understood: all, inet, tcp, udp,
 raw, unix, packet, netlink, unix_dgram, unix_stream,
 unix_seqpacket, packet_raw, packet_dgram, dccp, sctp, tipc,
 vsock_stream, vsock_dgram, xdp, mptcp. Any item in the list
 may optionally be prefixed by an exclamation mark (!) to
 exclude that socket table from being dumped.

 -D FILE, --diag=FILE
 Do not display anything, just dump raw information about
 TCP sockets to FILE after applying filters. If FILE is -
 stdout is used.

 -F FILE, --filter=FILE
 Read filter information from FILE. Each line of FILE is
 interpreted like single command line option. If FILE is -
 stdin is used.

 --bpf-maps
 Pretty-print all the BPF socket-local data entries for each
 socket.

 --bpf-map-id=MAP_ID
 Pretty-print the BPF socket-local data entries for the
 requested map ID. Can be used more than once.

 FILTER := [ state STATE-FILTER ] [ EXPRESSION ]
 Please take a look at the official documentation for
 details regarding filters.

## ss / STATE-FILTER top

STATE-FILTER allows one to construct an arbitrary set of states to
 match. Its syntax is sequence of keywords state and exclude
 followed by identifier of state.

 Available identifiers are:

 All standard TCP states: established, syn-sent, syn-recv,
 fin-wait-1, fin-wait-2, time-wait, closed, close-wait,
 last-ack, listening and closing.

 all - for all the states

 connected - all the states except for listening and closed

 synchronized - all the connected states except for syn-sent

 bucket - states, which are maintained as minisockets, i.e.
 time-wait and syn-recv

 big - opposite to bucket

 bound-inactive - bound but otherwise inactive sockets (not
 listening, connecting, etc.)

## ss / EXPRESSION top

EXPRESSION allows filtering based on specific criteria.
 EXPRESSION consists of a series of predicates combined by boolean
 operators. The possible operators in increasing order of
 precedence are or (or | or ||), and (or & or &&), and not (or !).
 If no operator is between consecutive predicates, an implicit and
 operator is assumed. Subexpressions can be grouped with "(" and
 ")".

 The following predicates are supported:

 {dst|src} [=] HOST
 Test if the destination or source matches HOST. See HOST
 SYNTAX for details.

 {dport|sport} [OP] [FAMILY:]:PORT
 Compare the destination or source port to PORT. OP can be
 any of "<", "<=", "=", "!=", ">=" and ">", following normal
 arithmetic rules. FAMILY and PORT are as described in HOST
 SYNTAX below.

 dev [=|!=] DEVICE
 Match based on the device the connection uses. DEVICE can
 either be a device name or the index of the interface.

 fwmark [=|!=] MASK
 Matches based on the fwmark value for the connection. This
 can either be a specific mark value or a mark value
 followed by a "/" and a bitmask of which bits to use in the
 comparison. For example "fwmark = 0x01/0x03" would match if
 the two least significant bits of the fwmark were 0x01.

 cgroup [=|!=] PATH
 Match if the connection is part of a cgroup at the given
 path.

 autobound
 Match if the port or path of the source address was
 automatically allocated (rather than explicitly specified).

 Most operators have aliases. If no operator is supplied "=" is
 assumed. Each of the following groups of operators are all
 equivalent:

 • = == eq

 • != ne neq

 • > gt

 • < lt

 • >= ge geq

 • <= le leq

 • ! not

 • | || or

 • & && and

## ss / HOST SYNTAX top

The general host syntax is [FAMILY:]ADDRESS[:PORT].

 FAMILY must be one of the families supported by the -f option. If
 not given it defaults to the family given with the -f option, and
 if that is also missing, will assume either inet or inet6. Note
 that all host conditions in the expression should either all be
 the same family or be only inet and inet6. If there is some other
 mixture of families, the results will probably be unexpected.

 The form of ADDRESS and PORT depends on the family used. "*" can
 be used as a wildcard for either the address or port. The details
 for each family are as follows:

 unix ADDRESS is a glob pattern (see fnmatch(3)) that will be
 matched case-insensitively against the unix socket's
 address. Both path and abstract names are supported. Unix
 addresses do not support a port, and "*" cannot be used as
 a wildcard.

 link ADDRESS is the case-insensitive name of an Ethernet
 protocol to match. PORT is either a device name or a device
 index for the desired link device, as seen in the output of
 ip link.

 netlink
 ADDRESS is a descriptor of the netlink family. Possible
 values come from /etc/iproute2/nl_protos. PORT is the port
 id of the socket, which is usually the same as the owning
 process id. The value "kernel" can be used to represent the
 kernel (port id of 0).

 vsock ADDRESS is an integer representing the CID address, and
 PORT is the port.

 inet and inet6
 ADDRESS is an ip address (either v4 or v6 depending on the
 family) or a DNS hostname that resolves to an ip address of
 the required version. An ipv6 address must be enclosed in
 "[" and "]" to disambiguate the port separator. The address
 may additionally have a prefix length given in CIDR
 notation (a slash followed by the prefix length in bits).
 PORT is either the numerical socket port, or the service
 name for the port to match.

## ss / USAGE EXAMPLES top

ss -t -a
 Display all TCP sockets.

 ss -t -a -Z
 Display all TCP sockets with process SELinux security
 contexts.

 ss -u -a
 Display all UDP sockets.

 ss -o state established '( dport = :ssh or sport = :ssh )'
 Display all established ssh connections.

 ss -x src /tmp/.X11-unix/*
 Find all local processes connected to X server.

 ss -o state fin-wait-1 '( sport = :http or sport = :https )' dst
 193.233.7/24
 List all the tcp sockets in state FIN-WAIT-1 for our apache
 to network 193.233.7/24 and look at their timers.

 ss -a -A 'all,!tcp'
 List sockets in all states from all socket tables but TCP.

## ss / SEE ALSO top

ip(8),
 RFC 793 - https://tools.ietf.org/rfc/rfc793.txt (TCP states)

## ss / AUTHOR top

ss was written by Alexey Kuznetsov, <kuznet@ms2.inr.ac.ru>.

 This manual page was written by Michael Prokop <mika@grml.org> for
 the Debian project (but may be used by others).

## ss / COLOPHON top

This page is part of the iproute2 (utilities for controlling
 TCP/IP networking and traffic) project. Information about the
 project can be found at
 ⟨http://www.linuxfoundation.org/collaborate/workgroups/networking/iproute2⟩.
 If you have a bug report for this manual page, send it to
 netdev@vger.kernel.org, shemminger@osdl.org. This page was
 obtained from the project's upstream Git repository
 ⟨https://git.kernel.org/pub/scm/network/iproute2/iproute2.git⟩ on
 2026-08-04. (At that time, the date of the most recent commit
 that was found in the repository was 2026-07-28.) If you discover
 any rendering problems in this HTML version of the page, or you
 believe there is a better or more up-to-date source for the page,
 or you have corrections or improvements to the information in this
 COLOPHON (which is not part of the original manual page), send a
 mail to man-pages@man7.org

 SS(8)

Pages that refer to this page:
 lsfd(1),
 pcp-ss(1),
 pmdasockets(1),
 netstat(8),
 ping(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## ip / Overview

ip(8) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

ip(8) — Linux manual page

NAME | SYNOPSIS | OPTIONS | IP - COMMAND SYNTAX | ENVIRONMENT | EXIT STATUS | EXAMPLES | HISTORY | SEE ALSO | REPORTING BUGS | AUTHOR | COLOPHON

IP(8) Linux IP(8)

## ip / NAME top

ip - show / manipulate routing, network devices, interfaces and
 tunnels

## ip / SYNOPSIS top

ip [ OPTIONS ] OBJECT { COMMAND | help }

 ip [ -force ] -batch filename

 OBJECT := { address | addrlabel | fou | help | ila | ioam | l2tp |
 link | macsec | maddress | monitor | mptcp | mroute |
 mrule | neighbor | neighbour | netconf | netns | nexthop |
 ntable | ntbl | route | rule | sr | tap | tcpmetrics |
 token | tunnel | tuntap | vrf | xfrm }

 OPTIONS := { -V[ersion] | -h[uman-readable] | -s[tatistics] |
 -d[etails] | -r[esolve] | -iec | -f[amily] { inet | inet6
 | link } | -4 | -6 | -B | -0 | -l[oops] { maximum-addr-
 flush-attempts } | -o[neline] | -rc[vbuf] [size] |
 -t[imestamp] | -ts[hort] | -n[etns] name | -N[umeric] |
 -a[ll] | -c[olor] | -br[ief] | -j[son] | -p[retty] }

## ip / OPTIONS top

-V, -Version
 Print the version of the ip utility and exit.

 -h, -human, -human-readable
 output statistics with human readable values followed by
 suffix.

 -b, -batch <FILENAME>
 Read commands from provided file or standard input and
 invoke them. First failure will cause termination of ip.

 -force Don't terminate ip on errors in batch mode. If there were
 any errors during execution of the commands, the
 application return code will be non zero.

 -s, -stats, -statistics
 Output more information. If the option appears twice or
 more, the amount of information increases. As a rule, the
 information is statistics or some time values.

 -d, -details
 Output more detailed information.

 -l, -loops <COUNT>
 Specify maximum number of loops the 'ip address flush'
 logic will attempt before giving up. The default is 10.
 Zero (0) means loop until all addresses are removed.

 -f, -family <FAMILY>
 Specifies the protocol family to use. The protocol family
 identifier can be one of inet, inet6, bridge, mpls or link.
 If this option is not present, the protocol family is
 guessed from other arguments. If the rest of the command
 line does not give enough information to guess the family,
 ip falls back to the default one, usually inet or any.
 link is a special family identifier meaning that no
 networking protocol is involved.

 -4 shortcut for -family inet.

 -6 shortcut for -family inet6.

 -B shortcut for -family bridge.

 -M shortcut for -family mpls.

 -0 shortcut for -family link.

 -o, -oneline
 output each record on a single line, replacing line feeds
 with the '\' character. This is convenient when you want to
 count records with wc(1) or to grep(1) the output.

 -r, -resolve
 use the system's name resolver to print DNS names instead
 of host addresses.

 -n, -netns <NETNS>
 switches ip to the specified network namespace NETNS.
 Actually it just simplifies executing of:

 ip netns exec NETNS ip [ OPTIONS ] OBJECT { COMMAND | help
 }

 to

 ip -n[etns] NETNS [ OPTIONS ] OBJECT { COMMAND | help }

 -N, -Numeric
 Print the number of protocol, scope, dsfield, etc directly
 instead of converting it to human readable name.

 -a, -all
 executes specified command over all objects, it depends if
 command supports this option.

 -c[color][={always|auto|never}
 Configure color output. If parameter is omitted or always,
 color output is enabled regardless of stdout state. If
 parameter is auto, stdout is checked to be a terminal
 before enabling color output. If parameter is never, color
 output is disabled. If specified multiple times, the last
 one takes precedence. This flag is ignored if -json is also
 given.

 Used color palette can be influenced by COLORFGBG
 environment variable (see ENVIRONMENT).

 -t, -timestamp
 display current time when using monitor option.

 -ts, -tshort
 Like -timestamp, but use shorter format.

 -rc, -rcvbuf<SIZE>
 Set the netlink socket receive buffer size, defaults to
 1MB.

 -iec print human readable rates in IEC units (e.g. 1Ki = 1024).

 -br, -brief
 Print only basic information in a tabular format for better
 readability. This option is currently only supported by ip
 addr show , ip link show & ip neigh show commands.

 -j, -json
 Output results in JavaScript Object Notation (JSON).

 -p, -pretty
 The default JSON format is compact and more efficient to
 parse but hard for most users to read. This flag adds
 indentation for readability.

 -echo Request the kernel to send the applied configuration back.

## ip / IP - COMMAND SYNTAX top

OBJECT
 address
 - protocol (IP or IPv6) address on a device.

 addrlabel
 - label configuration for protocol address selection.

 fou - Foo-over-UDP receive port configuration.

 ila - manage identifier locator addresses (ILA).

 ioam - manage IOAM namespaces and IOAM schemas.

 l2tp - tunnel ethernet over IP (L2TPv3).

 link - network device.

 macsec - MACsec device configuration.

 maddress
 - multicast address.

 monitor
 - watch for netlink messages.

 mptcp - manage MPTCP path manager.

 mroute - multicast routing cache entry.

 mrule - rule in multicast routing policy database.

 neighbour
 - manage ARP or NDISC cache entries.

 netconf
 - network configuration monitoring.

 netns - manage network namespaces.

 nexthop
 - manage nexthop objects.

 ntable - manage the neighbor cache's operation.

 route - routing table entry.

 rule - rule in routing policy database.

 sr - manage IPv6 segment routing.

 stats - manage and show interface statistics.

 tcp_metrics/tcpmetrics
 - manage TCP Metrics.

 token - manage tokenized interface identifiers.

 tunnel - tunnel over IP.

 tuntap - manage TUN/TAP devices.

 vrf - manage virtual routing and forwarding devices.

 xfrm - manage IPSec policies.

 The names of all objects may be written in full or abbreviated
 form, for example address can be abbreviated as addr or just a.

 COMMAND
 Specifies the action to perform on the object. The set of
 possible actions depends on the object type. As a rule, it is
 possible to add, delete and show (or list ) objects, but some
 objects do not allow all of these operations or have some
 additional commands. The help command is available for all
 objects. It prints out a list of available commands and argument
 syntax conventions.

 If no command is given, some default command is assumed. Usually
 it is list or, if the objects of this class cannot be listed,
 help.

## ip / ENVIRONMENT top

COLORFGBG
 If set, it's value is used for detection whether background
 is dark or light and use contrast colors for it.

 COLORFGBG environment variable usually contains either two
 or three values separated by semicolons; we want the last
 value in either case. If this value is 0-6 or 8, chose
 colors suitable for dark background:

 COLORFGBG=";0" ip -c a

## ip / EXIT STATUS top

Exit status is 0 if command was successful, and 1 if there is a
 syntax error. If an error was reported by the kernel exit status
 is 2.

## ip / EXAMPLES top

ip addr
 Shows addresses assigned to all network interfaces.

 ip neigh
 Shows the current neighbour table in kernel.

 ip link set x up
 Bring up interface x.

 ip link set x down
 Bring down interface x.

 ip route
 Show table routes.

## ip / HISTORY top

ip was written by Alexey N. Kuznetsov and added in Linux 2.2.

## ip / SEE ALSO top

ip-address(8), ip-addrlabel(8), ip-fou(8), ip-ioam(8), ip-l2tp(8),
 ip-link(8), ip-macsec(8), ip-maddress(8), ip-monitor(8),
 ip-mptcp(8), ip-mroute(8), ip-neighbour(8), ip-netconf(8),
 ip-netns(8), ip-nexthop(8), ip-ntable(8), ip-route(8), ip-rule(8),
 ip-sr(8), ip-stats(8), ip-tcp_metrics(8), ip-token(8),
 ip-tunnel(8), ip-vrf(8), ip-xfrm(8)
 IP Command reference ip-cref.ps

## ip / REPORTING BUGS top

Report any bugs to the Network Developers mailing list
 <netdev@vger.kernel.org> where the development and maintenance is
 primarily done. You do not have to be subscribed to the list to
 send a message there.

## ip / AUTHOR top

Original Manpage by Michail Litvak <mci@owl.openwall.com>

## ip / COLOPHON top

This page is part of the iproute2 (utilities for controlling
 TCP/IP networking and traffic) project. Information about the
 project can be found at
 ⟨http://www.linuxfoundation.org/collaborate/workgroups/networking/iproute2⟩.
 If you have a bug report for this manual page, send it to
 netdev@vger.kernel.org, shemminger@osdl.org. This page was
 obtained from the project's upstream Git repository
 ⟨https://git.kernel.org/pub/scm/network/iproute2/iproute2.git⟩ on
 2026-08-04. (At that time, the date of the most recent commit
 that was found in the repository was 2026-07-28.) If you discover
 any rendering problems in this HTML version of the page, or you
 believe there is a better or more up-to-date source for the page,
 or you have corrections or improvements to the information in this
 COLOPHON (which is not part of the original manual page), send a
 mail to man-pages@man7.org

iproute2 20 Dec 2011 IP(8)

Pages that refer to this page:
 networkctl(1),
 pmdanetcheck(1),
 veth(4),
 bpf-helpers(7),
 ip(7),
 network_namespaces(7),
 packet(7),
 arp(8),
 arptables-nft(8),
 bridge(8),
 dpll(8),
 ebtables-nft(8),
 genl(8),
 ifstat(8),
 ip-address(8),
 ip-addrlabel(8),
 ip-fou(8),
 ip-l2tp(8),
 ip-link(8),
 ipmaddr(8),
 ip-maddress(8),
 ip-monitor(8),
 ip-mroute(8),
 ip-neighbour(8),
 ip-netconf(8),
 ip-netns(8),
 ip-nexthop(8),
 ip-ntable(8),
 ip-route(8),
 ip-stats(8),
 ip-tcp_metrics(8),
 ip-token(8),
 ip-tunnel(8),
 iptunnel(8),
 ip-vrf(8),
 lnstat(8),
 lsof(8),
 nameif(8),
 netshaper(8),
 netstat(8),
 ping(8),
 rdma-dev(8),
 routel(8),
 rtmon(8),
 ss(8),
 tc-bfifo(8),
 tc-pfifo_fast(8),
 wg(8),
 wg-quick(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## systemctl / Overview

systemctl(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

systemctl(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | COMMANDS | OPTIONS | EXIT STATUS | ENVIRONMENT | SEE ALSO | NOTES | COLOPHON

SYSTEMCTL(1) systemctl SYSTEMCTL(1)

## systemctl / NAME top

systemctl - Control the systemd system and service manager

## systemctl / SYNOPSIS top

systemctl [OPTIONS...] COMMAND [UNIT...]

## systemctl / DESCRIPTION top

systemctl may be used to introspect and control the state of the
 "systemd" system and service manager. Please refer to systemd(1)
 for an introduction into the basic concepts and functionality this
 tool manages.

## systemctl / COMMANDS top

The following commands are understood:

 Unit Commands (Introspection and Modification)
 list-units [PATTERN...]
 List units that systemd currently has in memory. This includes
 units that are either referenced directly or through a
 dependency, units that are pinned by applications
 programmatically, or units that were active in the past and
 have failed. By default, only units which are active, have
 pending jobs, or have failed are shown; this can be changed
 with option --all. If one or more PATTERNs are specified, only
 units matching one of them are shown. The units that are shown
 are additionally filtered by --type= and --state= if those
 options are specified.

 Note that this command does not show unit templates, but only
 instances of unit templates. Units templates that are not
 instantiated are not runnable, and will thus never show up in
 the output of this command. Specifically this means that
 foo@.service will never be shown in this list — unless
 instantiated, e.g. as foo@bar.service. Use list-unit-files
 (see below) for listing installed unit template files.

 Produces output similar to

 UNIT LOAD ACTIVE SUB DESCRIPTION
 sys-module-fuse.device loaded active plugged /sys/module/fuse
 -.mount loaded active mounted Root Mount
 boot-efi.mount loaded active mounted /boot/efi
 systemd-journald.service loaded active running Journal Service
 systemd-logind.service loaded active running Login Service
 ● user@1000.service loaded failed failed User Manager for UID 1000
 ...
 systemd-tmpfiles-clean.timer loaded active waiting Daily Cleanup of Temporary Directories

 LOAD = Reflects whether the unit definition was properly loaded.
 ACTIVE = The high-level unit activation state, i.e. generalization of SUB.
 SUB = The low-level unit activation state, values depend on unit type.

 123 loaded units listed. Pass --all to see loaded but inactive units, too.
 To show all installed unit files use 'systemctl list-unit-files'.

 The header and the last unit of a given type are underlined if
 the terminal supports that. A colored dot is shown next to
 services which were masked, not found, or otherwise failed.

 The LOAD column shows the load state, one of loaded,
 not-found, bad-setting, error, masked. The ACTIVE columns
 shows the general unit state, one of the following:

 Table 1. Unit ACTIVE states
 ┌──────────────┬──────────────────────────┐
 │ State │ Description │
 ├──────────────┼──────────────────────────┤
 │ active │ Started, bound, plugged │
 │ │ in, ..., depending on │
 │ │ the unit type. │
 ├──────────────┼──────────────────────────┤
 │ inactive │ Stopped, unbound, │
 │ │ unplugged, ..., │
 │ │ depending on the unit │
 │ │ type. │
 ├──────────────┼──────────────────────────┤
 │ failed │ Similar to inactive, but │
 │ │ the unit failed in some │
 │ │ way (process returned │
 │ │ error code on exit, │
 │ │ crashed, an operation │
 │ │ timed out, or after too │
 │ │ many restarts). │
 ├──────────────┼──────────────────────────┤
 │ activating │ Changing from inactive │
 │ │ to active. │
 ├──────────────┼──────────────────────────┤
 │ deactivating │ Changing from active to │
 │ │ inactive. │
 ├──────────────┼──────────────────────────┤
 │ maintenance │ Unit is inactive and a │
 │ │ maintenance operation is │
 │ │ in progress. │
 ├──────────────┼──────────────────────────┤
 │ reloading │ Unit is active and it is │
 │ │ reloading its │
 │ │ configuration. │
 ├──────────────┼──────────────────────────┤
 │ refreshing │ Unit is active and a new │
 │ │ mount is being activated │
 │ │ in its namespace. │
 └──────────────┴──────────────────────────┘

 The SUB column shows the unit-type-specific detailed state of
 the unit, possible values vary by unit type. The list of
 possible LOAD, ACTIVE, and SUB states is not constant and new
 systemd releases may both add and remove values.

 systemctl --state=help

 command may be used to display the current set of possible
 values.

 This is the default command.

 list-automounts [PATTERN...]
 List automount units currently in memory, ordered by mount
 path. If one or more PATTERNs are specified, only automount
 units matching one of them are shown. Produces output similar
 to

 WHAT WHERE MOUNTED IDLE TIMEOUT UNIT
 /dev/sdb1 /mnt/test no 120s mnt-test.automount
 binfmt_misc /proc/sys/fs/binfmt_misc yes 0 proc-sys-fs-binfmt_misc.automount

 2 automounts listed.

 Also see --show-types, --all, and --state=.

 Added in version 252.

 list-paths [PATTERN...]
 List path units currently in memory, ordered by path. If one
 or more PATTERNs are specified, only path units matching one
 of them are shown. Produces output similar to

 PATH CONDITION UNIT ACTIVATES
 /run/systemd/ask-password DirectoryNotEmpty systemd-ask-password-plymouth.path systemd-ask-password-plymouth.service
 /run/systemd/ask-password DirectoryNotEmpty systemd-ask-password-wall.path systemd-ask-password-wall.service
 /var/cache/cups/org.cups.cupsd PathExists cups.path cups.service

 3 paths listed.

 Also see --show-types, --all, and --state=.

 Added in version 254.

 list-sockets [PATTERN...]
 List socket units currently in memory, ordered by listening
 address. If one or more PATTERNs are specified, only socket
 units matching one of them are shown. Produces output similar
 to

 LISTEN UNIT ACTIVATES
 kobject-uevent 1 systemd-udevd-kernel.socket systemd-udevd.service
 /dev/rfkill systemd-rfkill.socket systemd-rfkill.service
 ...

 5 sockets listed.

 Note: because the addresses might contains spaces, this output
 is not suitable for programmatic consumption.

 Also see --show-types, --all, and --state=.

 Added in version 202.

 list-timers [PATTERN...]
 List timer units currently in memory, ordered by the time they
 elapse next. If one or more PATTERNs are specified, only units
 matching one of them are shown. Produces output similar to

 NEXT LEFT LAST PASSED UNIT ACTIVATES
 - - Thu 2017-02-23 13:40:29 EST 3 days ago ureadahead-stop.timer ureadahead-stop.service
 Sun 2017-02-26 18:55:42 EST 1min 14s left Thu 2017-02-23 13:54:44 EST 3 days ago systemd-tmpfiles-clean.timer systemd-tmpfiles-clean.service
 Sun 2017-02-26 20:37:16 EST 1h 42min left Sun 2017-02-26 11:56:36 EST 6h ago apt-daily.timer apt-daily.service
 Sun 2017-02-26 20:57:49 EST 2h 3min left Sun 2017-02-26 11:56:36 EST 6h ago snapd.refresh.timer snapd.refresh.service

 NEXT shows the next time the timer will run.

 LEFT shows how long till the next time the timer runs.

 LAST shows the last time the timer ran.

 PASSED shows how long has passed since the timer last ran.

 UNIT shows the name of the timer

 ACTIVATES shows the name the service the timer activates when
 it runs.

 Also see --all and --state=.

 Added in version 209.

 is-active PATTERN...
 Check whether any of the specified units are active (i.e.
 running). Returns an exit code 0 if at least one is active, or
 non-zero otherwise. Unless --quiet is specified, this will
 also print the current unit state to standard output.

 is-failed [PATTERN...]
 Check whether any of the specified units is in the "failed"
 state. If no unit is specified, check whether there are any
 failed units or ordering cycles, which corresponds to the
 "degraded" state returned by is-system-running. Returns an
 exit code 0 if at least one has failed, non-zero otherwise.
 Unless --quiet is specified, this will also print the current
 unit or system state to standard output.

 Added in version 197.

 status [PATTERN...|PID...]]
 Show runtime status information about the whole system or
 about one or more units followed by most recent log data from
 the journal. If no positional arguments are specified, and no
 unit filter is given with --type=, --state=, or --failed,
 shows the status of the whole system. If combined with --all,
 follows that with the status of all units. If positional
 arguments are specified, each positional argument is treated
 as either a unit name to show, or a glob pattern to show units
 whose names match that pattern, or a PID to show the unit
 containing that PID. When --type=, --state=, or --failed are
 used, units are additionally filtered by the TYPE and ACTIVE
 state.

 This function is intended to generate human-readable output.
 If you are looking for computer-parsable output, use show
 instead. By default, this function only shows 10 lines of
 output and ellipsizes lines to fit in the terminal window.
 This can be changed with --lines and --full, see above. In
 addition, journalctl --unit=NAME or journalctl
 --user-unit=NAME use a similar filter for messages and might
 be more convenient.

 Note that this operation only displays runtime status, i.e.
 information about the current invocation of the unit (if it is
 running) or the most recent invocation (if it is not running
 anymore, and has not been released from memory). Information
 about earlier invocations, invocations from previous system
 boots, or prior invocations that have already been released
 from memory may be retrieved via journalctl --unit=.

 systemd implicitly loads units as necessary, so just running
 the status will attempt to load a file. The command is thus
 not useful for determining if something was already loaded or
 not. The units may possibly also be quickly unloaded after the
 operation is completed if there's no reason to keep it in
 memory thereafter.

 Example 1. Example output from systemctl status

 $ systemctl status bluetooth
 ● bluetooth.service - Bluetooth service
 Loaded: loaded (/usr/lib/systemd/system/bluetooth.service; enabled; preset: enabled)
 Active: active (running) since Wed 2017-01-04 13:54:04 EST; 1 weeks 0 days ago
 Docs: man:bluetoothd(8)
 Main PID: 930 (bluetoothd)
 Status: "Running"
 Tasks: 1
 Memory: 648.0K
 CPU: 435ms
 CGroup: /system.slice/bluetooth.service
 └─930 /usr/lib/bluetooth/bluetoothd

 Jan 12 10:46:45 example.com bluetoothd[8900]: Not enough free handles to register service
 Jan 12 10:46:45 example.com bluetoothd[8900]: Current Time Service could not be registered
 Jan 12 10:46:45 example.com bluetoothd[8900]: gatt-time-server: Input/output error (5)

 The dot ("●") uses color on supported terminals to summarize
 the unit state at a glance. Along with its color, its shape
 varies according to its state: "inactive" or "maintenance" is
 a white circle ("○"), "active" is a green dot ("●"),
 "deactivating" is a white dot, "failed" or "error" is a red
 cross ("×"), and "reloading" or "refreshing" is a green
 clockwise circle arrow ("↻").

 The "Loaded:" line in the output will show "loaded" if the
 unit has been loaded into memory. Other possible values for
 "Loaded:" include: "error" if there was a problem loading it,
 "not-found" if no unit file was found for this unit,
 "bad-setting" if an essential unit file setting could not be
 parsed and "masked" if the unit file has been masked. Along
 with showing the path to the unit file, this line will also
 show the enablement state. Enabled units are included in the
 dependency network between units, and thus are started at boot
 or via some other form of activation. See the full table of
 possible enablement states — including the definition of
 "masked" — in the documentation for the is-enabled command.

 The "Active:" line shows active state. The value is usually
 "active" or "inactive". Active could mean started, bound,
 plugged in, etc depending on the unit type. The unit could
 also be in process of changing states, reporting a state of
 "activating" or "deactivating". A special "failed" state is
 entered when the service failed in some way, such as a crash,
 exiting with an error code or timing out. If the failed state
 is entered the cause will be logged for later reference.

 show [PATTERN...|JOB...]
 Show properties of one or more units, jobs, or the manager
 itself. If no argument is specified, properties of the manager
 will be shown. If a unit name is specified, properties of the
 unit are shown, and if a job ID is specified, properties of
 the job are shown. By default, empty properties are
 suppressed. Use --all to show those too. To select specific
 properties to show, use --property=. This command is intended
 to be used whenever computer-parsable output is required. Use
 status if you are looking for formatted human-readable output.

 Many properties shown by systemctl show map directly to
 configuration settings of the system and service manager and
 its unit files. Note that the properties shown by the command
 are generally more low-level, normalized versions of the
 original configuration settings and expose runtime state in
 addition to configuration. For example, properties shown for
 service units include the service's current main process
 identifier as "MainPID" (which is runtime state), and time
 settings are always exposed as properties ending in the
 "...USec" suffix even if a matching configuration options end
 in "...Sec", because microseconds is the normalized time unit
 used internally by the system and service manager.

 For details about many of these properties, see the
 documentation of the D-Bus interface backing these properties,
 see org.freedesktop.systemd1(5).

 cat PATTERN...
 Show backing files of one or more units. Prints the "fragment"
 and "drop-ins" (source files) of units. Each file is preceded
 by a comment which includes the file name. Note that this
 shows the contents of the backing files on disk, which might
 not match the system manager's understanding of these units if
 any unit files were updated on disk and the daemon-reload
 command was not issued since.

 Added in version 209.

 help PATTERN...|PID...
 Show manual pages for one or more units, if available. If a
 PID is given, the manual pages for the unit the process
 belongs to are shown.

 Added in version 185.

 list-dependencies [UNIT...]
 Shows units required and wanted by the specified units. This
 recursively lists units following the Requires=, Requisite=,
 Wants=, ConsistsOf=, BindsTo=, and Upholds= dependencies. If
 no units are specified, default.target is implied.

 The units that are shown are additionally filtered by --type=
 and --state= if those options are specified. Note that we will
 not be able to use a tree structure in this case, so --plain
 is implied.

 By default, only target units are recursively expanded. When
 --all is passed, all other units are recursively expanded as
 well.

 Options --reverse, --after, --before may be used to change
 what types of dependencies are shown.

 Note that this command only lists units currently loaded into
 memory by the service manager. In particular, this command is
 not suitable to get a comprehensive list at all reverse
 dependencies on a specific unit, as it will not list the
 dependencies declared by units currently not loaded.

 Added in version 198.

 start PATTERN...
 Start (activate) one or more units specified on the command
 line.

 When more than one unit is specified, the units are enqueued
 in a single job transaction. This ensures that ordering
 dependencies (After=/Before=) configured between the listed
 units are honored, regardless of the order in which they are
 given on the command line. The same applies to stop, restart
 and the reload/restart variants below. If a single transaction
 cannot be put together, separate transactions will be
 submitted separately instead as a fallback.

 Note that unit glob patterns expand to names of units
 currently in memory. Units which are not active and are not in
 a failed state usually are not in memory, and will not be
 matched by any pattern. In addition, in case of instantiated
 units, systemd is often unaware of the instance name until the
 instance has been started. Therefore, using glob patterns with
 start has limited usefulness. Also, secondary alias names of
 units are not considered.

 Option --all may be used to also operate on inactive units
 which are referenced by other loaded units. Note that this is
 not the same as operating on "all" possible units, because as
 the previous paragraph describes, such a list is ill-defined.
 Nevertheless, systemctl start --all GLOB may be useful if all
 the units that should match the pattern are pulled in by some
 target which is known to be loaded.

 stop PATTERN...
 Stop (deactivate) one or more units specified on the command
 line.

 This command will fail if the unit does not exist or if
 stopping of the unit is prohibited (see RefuseManualStop= in
 systemd.unit(5)). It will not fail if any of the commands
 configured to stop the unit (ExecStop=, etc.) fail, because
 the manager will still forcibly terminate the unit.

 If a unit that gets stopped can still be triggered by other
 units, a warning containing the names of the triggering units
 is shown. --no-warn can be used to suppress the warning.

 reload PATTERN...
 Asks all units listed on the command line to reload their
 configuration. Note that this will reload the service-specific
 configuration, not the unit configuration file of systemd. If
 you want systemd to reload the configuration file of a unit,
 use the daemon-reload command. In other words: for the example
 case of Apache, this will reload Apache's httpd.conf in the
 web server, not the apache.service systemd unit file.

 This command should not be confused with the daemon-reload
 command.

 restart PATTERN...
 Stop and then start one or more units specified on the command
 line. If the units are not running yet, they will be started.

 Note that restarting a unit with this command does not
 necessarily flush out all of the unit's resources before it is
 started again. For example, the per-service file descriptor
 storage facility (see FileDescriptorStoreMax= in
 systemd.service(5)) will remain intact as long as the unit has
 a job pending, and is only cleared when the unit is fully
 stopped and no jobs are pending anymore. If it is intended
 that the file descriptor store is flushed out, too, during a
 restart operation an explicit systemctl stop command followed
 by systemctl start should be issued.

 try-restart PATTERN...
 Stop and then start one or more units specified on the command
 line if the units are running. This does nothing if units are
 not running.

 enqueue-marked
 Enqueue start/stop/restart/reload jobs for all units that have
 the respective "needs-*" markers set. When a unit marked for
 reload does not support reload, restart will be queued. Those
 properties can be set using set-property Markers=....

 Unless --no-block is used, systemctl will wait for the queued
 jobs to finish.

 Added in version 260.

 reload-or-restart PATTERN...
 Reload one or more units if they support it. If not, stop and
 then start them instead. If the units are not running yet,
 they will be started.

 When used in combination with --marked, it is a deprecated
 alias of enqueue-marked.

 try-reload-or-restart PATTERN...
 Reload one or more units if they support it. If not, stop and
 then start them instead. This does nothing if the units are
 not running.

 Added in version 229.

 isolate UNIT
 Start the unit specified on the command line and its
 dependencies and stop all others, unless they have
 IgnoreOnIsolate=yes (see systemd.unit(5)). If a unit name with
 no extension is given, an extension of ".target" will be
 assumed.

 This command is dangerous, since it will immediately stop
 processes that are not enabled in the new target, possibly
 including the graphical environment or terminal you are
 currently using.

 Note that this operation is allowed only on units where
 AllowIsolate= is enabled. See systemd.unit(5) for details.

 kill PATTERN...
 Send a UNIX process signal to one or more processes of the
 unit. Use --kill-whom= to select which process to send the
 signal to. Use --signal= to select the signal to send. Combine
 with --kill-value= to enqueue a POSIX Realtime Signal with an
 associated value.

 clean PATTERN...
 Remove the configuration, state, cache, logs, runtime or file
 descriptor store data of the specified units. Use --what= to
 select which kind of resource to remove. For service units
 this may be used to remove the directories configured with
 ConfigurationDirectory=, StateDirectory=, CacheDirectory=,
 LogsDirectory= and RuntimeDirectory=, see systemd.exec(5) for
 details. It may also be used to clear the file descriptor
 store as enabled via FileDescriptorStoreMax=, see
 systemd.service(5) for details. For timer units this may be
 used to clear out the persistent timestamp data if Persistent=
 is used and --what=state is selected, see systemd.timer(5).
 This command only applies to units that use either of these
 settings. If --what= is not specified, the cache and runtime
 data as well as the file descriptor store are removed (as
 these three types of resources are generally redundant and
 reproducible on the next invocation of the unit). Multiple
 values can be separated by commas. Note that the specified
 units must be stopped to invoke this operation.

 Table 2. Possible values for --what=
 ┌─────────────────┬──────────────────────────────┐
 │ Value │ Unit Setting │
 ├─────────────────┼──────────────────────────────┤
 │ "runtime" │ RuntimeDirectory= │
 ├─────────────────┼──────────────────────────────┤
 │ "state" │ StateDirectory= │
 ├─────────────────┼──────────────────────────────┤
 │ "cache" │ CacheDirectory= │
 ├─────────────────┼──────────────────────────────┤
 │ "logs" │ LogsDirectory= │
 ├─────────────────┼──────────────────────────────┤
 │ "configuration" │ ConfigurationDirectory= │
 ├─────────────────┼──────────────────────────────┤
 │ "fdstore" │ FileDescriptorStorePreserve= │
 ├─────────────────┼──────────────────────────────┤
 │ "all" │ All of the above │
 ├─────────────────┼──────────────────────────────┤
 │ "help" │ Show the supported values │
 │ │ and exit │
 └─────────────────┴──────────────────────────────┘

 Added in version 243.

 freeze PATTERN...
 Freeze one or more units specified on the command line using
 cgroup freezer

 Freezing the unit will cause all processes contained within
 the cgroup corresponding to the unit to be suspended. Being
 suspended means that unit's processes will not be scheduled to
 run on CPU until thawed. Note that this command is supported
 only on systems that use unified cgroup hierarchy. Unit is
 automatically thawed just before we execute a job against the
 unit, e.g. before the unit is stopped.

 Added in version 246.

 thaw PATTERN...
 Thaw (unfreeze) one or more units specified on the command
 line.

 This is the inverse operation to the freeze command and
 resumes the execution of processes in the unit's cgroup.

 Added in version 246.

 set-property UNIT PROPERTY=VALUE...
 Set the specified unit properties at runtime where this is
 supported. This allows changing configuration parameter
 properties such as resource control settings at runtime. Not
 all properties may be changed at runtime, but many resource
 control settings (primarily those in
 systemd.resource-control(5)) may. The changes are applied
 immediately, and stored on disk for future boots, unless
 --runtime is passed, in which case the settings only apply
 until the next reboot. The syntax of the property assignment
 follows closely the syntax of assignments in unit files.

 Example: systemctl set-property foobar.service CPUWeight=200

 If the specified unit appears to be inactive, the changes will
 be only stored on disk as described previously hence they will
 be effective when the unit will be started.

 Note that this command allows changing multiple properties at
 the same time, which is preferable over setting them
 individually.

 Example: systemctl set-property foobar.service CPUWeight=200
 MemoryMax=2G IPAccounting=yes

 Like with unit file configuration settings, assigning an empty
 setting usually resets a property to its defaults.

 Example: systemctl set-property avahi-daemon.service
 IPAddressDeny=

 Added in version 206.

 bind UNIT PATH [PATH]
 Bind-mounts a file or directory from the host into the
 specified unit's mount namespace. The first path argument is
 the source file or directory on the host, the second path
 argument is the destination file or directory in the unit's
 mount namespace. When the latter is omitted, the destination
 path in the unit's mount namespace is the same as the source
 path on the host. When combined with the --read-only switch, a
 read-only bind mount is created. When combined with the
 --mkdir switch, the destination path is first created before
 the mount is applied.

 Note that this option is currently only supported for units
 that run within a mount namespace (e.g.: with RootImage=,
 PrivateMounts=, etc.). This command supports bind-mounting
 directories, regular files, device nodes, AF_UNIX socket
 nodes, as well as FIFOs. The bind mount is ephemeral, and it
 is undone as soon as the current unit process exists. Note
 that the namespace mentioned here, where the bind mount will
 be added to, is the one where the main service process runs.
 Other processes (those exececuted by ExecReload=,
 ExecStartPre=, etc.) run in distinct namespaces.

 If supported by the kernel, any prior mount on the selected
 target will be replaced by the new mount. If not supported,
 any prior mount will be over-mounted, but remain pinned and
 inaccessible.

 Added in version 248.

 mount-image UNIT IMAGE [PATH [PARTITION_NAME:MOUNT_OPTIONS]]
 Mounts an image from the host into the specified unit's mount
 namespace. The first path argument is the source image on the
 host, the second path argument is the destination directory in
 the unit's mount namespace (i.e. inside
 RootImage=/RootDirectory=). The following argument, if any, is
 interpreted as a colon-separated tuple of partition name and
 comma-separated list of mount options for that partition. The
 format is the same as the service MountImages= setting. When
 combined with the --read-only switch, a ready-only mount is
 created. When combined with the --mkdir switch, the
 destination path is first created before the mount is applied.

 Note that this option is currently only supported for units
 that run within a mount namespace (i.e. with RootImage=,
 PrivateMounts=, etc.). Note that the namespace mentioned here
 where the image mount will be added to, is the one where the
 main service process runs. Note that the namespace mentioned
 here, where the bind mount will be added to, is the one where
 the main service process runs. Other processes (those
 exececuted by ExecReload=, ExecStartPre=, etc.) run in
 distinct namespaces.

 If supported by the kernel, any prior mount on the selected
 target will be replaced by the new mount. If not supported,
 any prior mount will be over-mounted, but remain pinned and
 inaccessible.

 Example:

 systemctl mount-image foo.service /tmp/img.raw /var/lib/image root:ro,nosuid

 systemctl mount-image --mkdir bar.service /tmp/img.raw /var/lib/baz/img

 Added in version 248.

 service-log-level SERVICE [LEVEL]
 If the LEVEL argument is not given, print the current log
 level as reported by service SERVICE.

 If the optional argument LEVEL is provided, then change the
 current log level of the service to LEVEL. The log level
 should be a typical syslog log level, i.e. a value in the
 range 0...7 or one of the strings emerg, alert, crit, err,
 warning, notice, info, debug; see syslog(3) for details.

 The service must have the appropriate BusName=destination
 property and also implement the generic
 org.freedesktop.LogControl1(5) interface. (systemctl will use
 the generic D-Bus protocol to access the
 org.freedesktop.LogControl1.LogLevel interface for the D-Bus
 name destination.)

 Added in version 247.

 service-log-target SERVICE [TARGET]
 If the TARGET argument is not given, print the current log
 target as reported by service SERVICE.

 If the optional argument TARGET is provided, then change the
 current log target of the service to TARGET. The log target
 should be one of the strings console (for log output to the
 service's standard error stream), kmsg (for log output to the
 kernel log buffer), journal (for log output to
 systemd-journald.service(8) using the native journal
 protocol), syslog (for log output to the classic syslog socket
 /dev/log), null (for no log output whatsoever) or auto (for an
 automatically determined choice, typically equivalent to
 console if the service is invoked interactively, and journal
 or syslog otherwise).

 For most services, only a small subset of log targets make
 sense. In particular, most "normal" services should only
 implement console, journal, and null. Anything else is only
 appropriate for low-level services that are active in very
 early boot before proper logging is established.

 The service must have the appropriate BusName=destination
 property and also implement the generic
 org.freedesktop.LogControl1(5) interface. (systemctl will use
 the generic D-Bus protocol to access the
 org.freedesktop.LogControl1.LogLevel interface for the D-Bus
 name destination.)

 Added in version 247.

 reset-failed [PATTERN...]
 Reset the "failed" state of the specified units, or if no unit
 name is passed, reset the state of all units. When a unit
 fails in some way (i.e. process exiting with non-zero error
 code, terminating abnormally or timing out), it will
 automatically enter the "failed" state and its exit code and
 status is recorded for introspection by the administrator
 until the service is stopped/re-started or reset with this
 command.

 In addition to resetting the "failed" state of a unit it also
 resets various other per-unit properties: the start rate limit
 counter of all unit types is reset to zero, as is the restart
 counter of service units. Thus, if a unit's start limit (as
 configured with StartLimitIntervalSec=/StartLimitBurst=) is
 hit and the unit refuses to be started again, use this command
 to make it startable again.

 whoami [PID...]
 Returns the units the processes referenced by the given PIDs
 belong to (one per line). If no PID is specified returns the
 unit the systemctl command is invoked in.

 Added in version 254.

 Unit File Commands
 list-unit-files [PATTERN...]
 List unit files installed on the system, in combination with
 their enablement state (as reported by is-enabled). If one or
 more PATTERNs are specified, only unit files whose name
 matches one of them are shown (patterns matching unit file
 system paths are not supported).

 Unlike list-units this command will list template units in
 addition to explicitly instantiated units.

 Added in version 233.

 enable UNIT..., enable PATH...
 Enable one or more units or unit instances. This will create a
 set of symlinks, as encoded in the [Install] sections of the
 indicated unit files. After the symlinks have been created,
 the system manager configuration is reloaded (in a way
 equivalent to daemon-reload), in order to ensure the changes
 are taken into account immediately. Note that this does not
 have the effect of also starting any of the units being
 enabled. If this is desired, combine this command with the
 --now switch, or invoke start with appropriate arguments
 later. Note that in case of unit instance enablement (i.e.
 enablement of units of the form foo@bar.service), symlinks
 named the same as instances are created in the unit
 configuration directory, however they point to the single
 template unit file they are instantiated from.

 This command expects either valid unit names (in which case
 various unit file directories are automatically searched for
 unit files with appropriate names), or absolute paths to unit
 files (in which case these files are read directly). If a
 specified unit file is located outside of the usual unit file
 directories, an additional symlink is created, linking it into
 the unit configuration path, thus ensuring it is found when
 requested by commands such as start. The file system where the
 linked unit files are located must be accessible when systemd
 is started (e.g. anything underneath /home/ or /var/ is not
 allowed, unless those directories are located on the root file
 system).

 This command will print the file system operations executed.
 This output may be suppressed by passing --quiet.

 Note that this operation creates only the symlinks suggested
 in the [Install] section of the unit files. While this command
 is the recommended way to manipulate the unit configuration
 directory, the administrator is free to make additional
 changes manually by placing or removing symlinks below this
 directory. This is particularly useful to create
 configurations that deviate from the suggested default
 installation. In this case, the administrator must make sure
 to invoke daemon-reload manually as necessary, in order to
 ensure the changes are taken into account.

 When using this operation on units without install
 information, a warning about it is shown. --no-warn can be
 used to suppress the warning.

 Enabling units should not be confused with starting
 (activating) units, as done by the start command. Enabling and
 starting units is orthogonal: units may be enabled without
 being started and started without being enabled. Enabling
 simply hooks the unit into various suggested places (for
 example, so that the unit is automatically started on boot or
 when a particular kind of hardware is plugged in). Starting
 actually spawns the daemon process (in case of service units),
 or binds the socket (in case of socket units), and so on.

 Depending on whether --system, --user, --runtime, or --global
 is specified, this enables the unit for the system, for the
 calling user only, for only this boot of the system, or for
 all future logins of all users. Note that in the last case, no
 systemd daemon configuration is reloaded.

 Using enable on masked units is not supported and results in
 an error.

 disable UNIT...
 Disables one or more units. This removes all symlinks to the
 unit files backing the specified units from the unit
 configuration directory, and hence undoes any changes made by
 enable or link. Note that this removes all symlinks to
 matching unit files, including manually created symlinks, and
 not just those actually created by enable or link. Note that
 while disable undoes the effect of enable, the two commands
 are otherwise not symmetric, as disable may remove more
 symlinks than a prior enable invocation of the same unit
 created.

 This command expects valid unit names only, it does not accept
 paths to unit files.

 In addition to the units specified as arguments, all units are
 disabled that are listed in the Also= setting contained in the
 [Install] section of any of the unit files being operated on.

 This command implicitly reloads the system manager
 configuration after completing the operation. Note that this
 command does not implicitly stop the units that are being
 disabled. If this is desired, either combine this command with
 the --now switch, or invoke the stop command with appropriate
 arguments later.

 This command will print information about the file system
 operations (symlink removals) executed. This output may be
 suppressed by passing --quiet.

 If a unit gets disabled but its triggering units are still
 active, a warning containing the names of the triggering units
 is shown. --no-warn can be used to suppress the warning.

 When this command is used with --user, the units being
 operated on might still be enabled in global scope, and thus
 get started automatically even after a successful disablement
 in user scope. In this case, a warning about it is shown,
 which can be suppressed using --no-warn.

 This command honors --system, --user, --runtime, --global and
 --no-warn in a similar way as enable.

 Added in version 238.

 reenable UNIT...
 Reenable one or more units, as specified on the command line.
 This is a combination of disable and enable and is useful to
 reset the symlinks a unit file is enabled with to the defaults
 configured in its [Install] section. This command expects a
 unit name only, it does not accept paths to unit files.

 This command implicitly reloads the system manager
 configuration after completing the operation. Note that this
 command does not implicitly restart the units that are being
 disabled. If this is desired, either combine this command with
 the --now switch, or invoke the try-restart command with
 appropriate arguments later.

 Added in version 238.

 preset UNIT...
 Reset the enable/disable status of one or more unit files, as
 specified on the command line, to the defaults configured in
 the preset policy files. This has the same effect as disable
 or enable, depending how the unit is listed in the preset
 files.

 Use --preset-mode= to control whether units shall be enabled
 and disabled, or only enabled, or only disabled.

 If the unit carries no install information, it will be
 silently ignored by this command. UNIT must be the real unit
 name, any alias names are ignored silently.

 For more information on the preset policy format, see
 systemd.preset(5).

 Added in version 238.

 preset-all
 Resets all installed unit files to the defaults configured in
 the preset policy file (see above).

 Use --preset-mode= to control whether units shall be enabled
 and disabled, or only enabled, or only disabled.

 Added in version 215.

 is-enabled UNIT...
 Checks whether any of the specified unit files are enabled (as
 with enable). Returns an exit code of 0 if at least one is
 enabled, non-zero otherwise. Prints the current enable status
 (see table). To suppress this output, use --quiet. To show
 installation targets, use --full.

 Table 3. is-enabled output
 ┌───────────────────┬─────────────────────────┬───────────┐
 │ Name │ Description │ Exit Code │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "enabled" │ Enabled via │ │
 ├───────────────────┤ .wants/, │ │
 │ "enabled-runtime" │ .requires/ or │ │
 │ │ Alias= symlinks │ 0 │
 │ │ (permanently in │ │
 │ │ /etc/systemd/system/, │ │
 │ │ or transiently in │ │
 │ │ /run/systemd/system/). │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "linked" │ Made available through │ │
 ├───────────────────┤ one or more symlinks │ │
 │ "linked-runtime" │ to the unit file │ │
 │ │ (permanently in │ │
 │ │ /etc/systemd/system/ │ │
 │ │ or transiently in │ > 0 │
 │ │ /run/systemd/system/), │ │
 │ │ even though the unit │ │
 │ │ file might reside │ │
 │ │ outside of the unit │ │
 │ │ file search path. │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "alias" │ The name is an alias │ 0 │
 │ │ (symlink to another │ │
 │ │ unit file). │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "masked" │ Completely disabled, │ │
 ├───────────────────┤ so that any start │ │
 │ "masked-runtime" │ operation on it fails │ │
 │ │ (permanently in │ > 0 │
 │ │ /etc/systemd/system/ │ │
 │ │ or transiently in │ │
 │ │ /run/systemd/systemd/). │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "static" │ The unit file is not │ 0 │
 │ │ enabled, and has no │ │
 │ │ provisions for enabling │ │
 │ │ in the [Install] unit │ │
 │ │ file section. │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "indirect" │ The unit file itself is │ 0 │
 │ │ not enabled, but it has │ │
 │ │ a non-empty Also= │ │
 │ │ setting in the │ │
 │ │ [Install] unit file │ │
 │ │ section, listing other │ │
 │ │ unit files that might │ │
 │ │ be enabled, or it has │ │
 │ │ an alias under a │ │
 │ │ different name through │ │
 │ │ a symlink that is not │ │
 │ │ specified in Also=. For │ │
 │ │ template unit files, an │ │
 │ │ instance different than │ │
 │ │ the one specified in │ │
 │ │ DefaultInstance= is │ │
 │ │ enabled. │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "disabled" │ The unit file is not │ > 0 │
 │ │ enabled, but contains │ │
 │ │ an [Install] section │ │
 │ │ with installation │ │
 │ │ instructions. │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "generated" │ The unit file was │ 0 │
 │ │ generated dynamically │ │
 │ │ via a generator tool. │ │
 │ │ See │ │
 │ │ systemd.generator(7). │ │
 │ │ Generated unit files │ │
 │ │ may not be enabled, │ │
 │ │ they are enabled │ │
 │ │ implicitly by their │ │
 │ │ generator. │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "transient" │ The unit file has been │ 0 │
 │ │ created dynamically │ │
 │ │ with the runtime API. │ │
 │ │ Transient units may not │ │
 │ │ be enabled. │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "bad" │ The unit file is │ > 0 │
 │ │ invalid or another │ │
 │ │ error occurred. Note │ │
 │ │ that is-enabled will │ │
 │ │ not actually return │ │
 │ │ this state, but print │ │
 │ │ an error message │ │
 │ │ instead. However, the │ │
 │ │ unit file listing │ │
 │ │ printed by │ │
 │ │ list-unit-files might │ │
 │ │ show it. │ │
 ├───────────────────┼─────────────────────────┼───────────┤
 │ "not-found" │ The unit file does not │ 4 │
 │ │ exist. │ │
 └───────────────────┴─────────────────────────┴───────────┘

 Added in version 238.

 mask UNIT...
 Mask one or more units, as specified on the command line. This
 will link these unit files to /dev/null, making it impossible
 to start them. This is a stronger version of disable, since it
 prohibits all kinds of activation of the unit, including
 enablement and manual activation. Use this option with care.
 This honors the --runtime option to only mask temporarily
 until the next reboot of the system. The --now option may be
 used to ensure that the units are also stopped. This command
 expects valid unit names only, it does not accept unit file
 paths.

 Note that this will create a symlink under the unit's name in
 /etc/systemd/system/ (in case --runtime is not specified) or
 /run/systemd/system/ (in case --runtime is specified). If a
 matching unit file already exists under these directories this
 operation will hence fail. This means that the operation is
 primarily useful to mask units shipped by the vendor (as those
 are shipped in /usr/lib/systemd/system/ and not the
 aforementioned two directories), but typically does not work
 for units created locally (as those are typically placed
 precisely in the two aforementioned directories). Similar
 restrictions apply for --user mode, in which case the
 directories are below the user's home directory however.

 If a unit gets masked but its triggering units are still
 active, a warning containing the names of the triggering units
 is shown. --no-warn can be used to suppress the warning.

 Added in version 238.

 unmask UNIT...
 Unmask one or more unit files, as specified on the command
 line. This will undo the effect of mask. This command expects
 valid unit names only, it does not accept unit file paths.

 Added in version 238.

 link PATH...
 Link a unit file that is not in the unit file search path into
 the unit file search path. This command expects an absolute
 path to a unit file. The effect of this may be undone with
 disable. The effect of this command is that a unit file is
 made available for commands such as start, even though it is
 not installed directly in the unit search path. The file
 system where the linked unit files are located must be
 accessible when systemd is started (e.g. anything underneath
 /home/ or /var/ is not allowed, unless those directories are
 located on the root file system).

 Added in version 233.

 revert UNIT...
 Revert one or more unit files to their vendor versions. This
 command removes drop-in configuration files that modify the
 specified units, as well as any user-configured unit file that
 overrides a matching vendor supplied unit file. Specifically,
 for a unit "foo.service" the matching directories
 "foo.service.d/" with all their contained files are removed,
 both below the persistent and runtime configuration
 directories (i.e. below /etc/systemd/system and
 /run/systemd/system); if the unit file has a vendor-supplied
 version (i.e. a unit file located below /usr/) any matching
 persistent or runtime unit file that overrides it is removed,
 too. Note that if a unit file has no vendor-supplied version
 (i.e. is only defined below /etc/systemd/system or
 /run/systemd/system, but not in a unit file stored below
 /usr/), then it is not removed. Also, if a unit is masked, it
 is unmasked.

 Effectively, this command may be used to undo all changes made
 with systemctl edit, systemctl set-property and systemctl mask
 and puts the original unit file with its settings back in
 effect.

 Added in version 230.

 add-wants TARGET UNIT..., add-requires TARGET UNIT...
 Adds "Wants=" or "Requires=" dependencies, respectively, to
 the specified TARGET for one or more units.

 This command honors --system, --user, --runtime and --global
 in a way similar to enable.

 Added in version 217.

 edit UNIT...
 Edit or replace a drop-in snippet or the main unit file, to
 extend or override the definition of the specified unit.

 Depending on whether --system (the default), --user, or
 --global is specified, this command will operate on the system
 unit files, unit files for the calling user, or the unit files
 shared between all users.

 The editor (see the "Environment" section below) is invoked on
 temporary files which will be written to the real location if
 the editor exits successfully. After the editing is finished,
 configuration is reloaded, equivalent to systemctl
 daemon-reload --system or systemctl daemon-reload --user. For
 edit --global, the reload is not performed and the edits will
 take effect only for subsequent logins (or after a reload is
 requested in a different way).

 If --full is specified, a replacement for the main unit file
 will be created or edited. Otherwise, a drop-in file will be
 created or edited.

 If --drop-in= is specified, the given drop-in file name will
 be used instead of the default override.conf.

 The unit must exist, i.e. its main unit file must be present.
 If --force is specified, this requirement is ignored and a new
 unit may be created (with --full), or a drop-in for a
 nonexistent unit may be created.

 If --runtime is specified, the changes will be made
 temporarily in /run/ and they will be lost on the next reboot.

 If --stdin is specified, the new contents will be read from
 standard input. In this mode, the old contents of the file are
 discarded.

 If the temporary file is empty upon exit, the modification of
 the related unit is canceled.

 Note that this command cannot be used to remotely edit units
 and that you cannot temporarily edit units which are in /etc/,
 since they take precedence over /run/.

 Added in version 218.

 get-default
 Return the default target to boot into. This returns the
 target unit name default.target is aliased (symlinked) to.

 Added in version 205.

 set-default TARGET
 Set the default target to boot into. This sets (symlinks) the
 default.target alias to the given target unit.

 Added in version 205.

 Machine Commands
 list-machines [PATTERN...]
 List the host and all running local containers with their
 state. If one or more PATTERNs are specified, only containers
 matching one of them are shown.

 Added in version 212.

 Job Commands
 list-jobs [PATTERN...]
 List jobs that are in progress. If one or more PATTERNs are
 specified, only jobs for units matching one of them are shown.

 When combined with --after or --before the list is augmented
 with information on which other job each job is waiting for,
 and which other jobs are waiting for it, see above.

 Added in version 233.

 cancel [JOB...]
 Cancel one or more jobs specified on the command line by their
 numeric job IDs. If no job ID is specified, cancel all pending
 jobs.

 Added in version 233.

 Environment Commands
 systemd supports an environment block that is passed to processes
 the manager spawns. The names of the variables can contain ASCII
 letters, digits, and the underscore character. Variable names
 cannot be empty or start with a digit. In variable values, most
 characters are allowed, but the whole sequence must be valid
 UTF-8. (Note that control characters like newline (NL), tab (TAB),
 or the escape character (ESC), are valid ASCII and thus valid
 UTF-8). The total length of the environment block is limited to
 _SC_ARG_MAX value defined by sysconf(3).

 show-environment
 Dump the systemd manager environment block. This is the
 environment block that is passed to all processes the manager
 spawns. The environment block will be dumped in
 straightforward form suitable for sourcing into most shells.
 If no special characters or whitespace is present in the
 variable values, no escaping is performed, and the assignments
 have the form "VARIABLE=value". If whitespace or characters
 which have special meaning to the shell are present,
 dollar-single-quote escaping is used, and assignments have the
 form "VARIABLE=$'value'". This syntax is known to be supported
 by bash(1), zsh(1), ksh(1), and busybox(1)'s ash(1), but not
 dash(1) or fish(1).

 Note that this shows the effective block, i.e. the combination
 of environment variables configured via configuration files,
 environment generators and via IPC (i.e. via the
 set-environment described below). At the moment a unit process
 is forked off, this combined environment block will be further
 combined with per-unit environment variables, which are not
 visible in this command.

 set-environment VARIABLE=VALUE...
 Set one or more service manager environment variables, as
 specified on the command line. This command will fail if
 variable names and values do not conform to the rules listed
 above.

 Note that this operates on an environment block separate from
 the environment block configured from service manager
 configuration and environment generators. Whenever a process
 is invoked the two blocks are combined (also incorporating any
 per-service environment variables), and passed to it. The
 show-environment verb will show the combination of the blocks,
 see above.

 Added in version 233.

 unset-environment VARIABLE...
 Unset one or more systemd manager environment variables. If
 only a variable name is specified, it will be removed
 regardless of its value. If a variable and a value are
 specified, the variable is only removed if it has the
 specified value.

 Note that this operates on an environment block separate from
 the environment block configured from service manager
 configuration and environment generators. Whenever a process
 is invoked the two blocks are combined (also incorporating any
 per-service environment variables), and passed to it. The
 show-environment verb will show the combination of the blocks,
 see above. Note that this means this command cannot be used to
 unset environment variables defined in the service manager
 configuration files or via generators.

 Added in version 233.

 import-environment VARIABLE...
 Import all, one or more environment variables set on the
 client into the systemd manager environment block. If a list
 of environment variable names is passed, client-side values
 are then imported into the manager's environment block. If any
 names are not valid environment variable names or have invalid
 values according to the rules described above, an error is
 raised. If no arguments are passed, the entire environment
 block inherited by the systemctl process is imported. In this
 mode, any inherited invalid environment variables are quietly
 ignored.

 Importing of the full inherited environment block (calling
 this command without any arguments) is deprecated. A shell
 will set dozens of variables which only make sense locally and
 are only meant for processes which are descendants of the
 shell. Such variables in the global environment block are
 confusing to other processes.

 Added in version 209.

 Manager State Commands
 daemon-reload
 Reload the systemd manager configuration. This will rerun all
 generators (see systemd.generator(7)), reload all unit files,
 and recreate the entire dependency tree. While the daemon is
 being reloaded, all sockets systemd listens on behalf of user
 configuration will stay accessible.

 This command should not be confused with the reload command.

 daemon-reexec
 Reexecute the systemd manager. This will serialize the manager
 state, reexecute the process and deserialize the state again.
 This command is of little use except for debugging and package
 upgrades. Sometimes, it might be helpful as a heavy-weight
 daemon-reload. While the daemon is being reexecuted, all
 sockets systemd listening on behalf of user configuration will
 stay accessible.

 log-level [LEVEL]
 If no argument is given, print the current log level of the
 manager. If an optional argument LEVEL is provided, then the
 command changes the current log level of the manager to LEVEL
 (accepts the same values as --log-level= described in
 systemd(1)).

 Added in version 244.

 log-target [TARGET]
 If no argument is given, print the current log target of the
 manager. If an optional argument TARGET is provided, then the
 command changes the current log target of the manager to
 TARGET (accepts the same values as --log-target=, described in
 systemd(1)).

 Added in version 244.

 service-watchdogs [yes|no]
 If no argument is given, print the current state of service
 runtime watchdogs of the manager. If an optional boolean
 argument is provided, then globally enables or disables the
 service runtime watchdogs (WatchdogSec=) and emergency actions
 (e.g. OnFailure= or StartLimitAction=); see
 systemd.service(5). The hardware watchdog is not affected by
 this setting.

 Added in version 244.

 System Commands
 is-system-running
 Checks whether the system is operational. This returns success
 (exit code 0) when the system is fully up and running,
 specifically not in startup, shutdown or maintenance mode, and
 with no failed services. Failure is returned otherwise (exit
 code non-zero). In addition, the current state is printed in a
 short string to standard output, see the table below. Use
 --quiet to suppress this output.

 Use --wait to wait until the boot process is completed before
 printing the current state and returning the appropriate error
 status. If --wait is in use, states initializing or starting
 will not be reported, instead the command will block until a
 later state (such as running or degraded) is reached.

 Table 4. is-system-running output
 ┌──────────────┬────────────────────┬───────────┐
 │ Name │ Description │ Exit Code │
 ├──────────────┼────────────────────┼───────────┤
 │ initializing │ Early bootup, │ > 0 │
 │ │ before │ │
 │ │ basic.target is │ │
 │ │ reached or the │ │
 │ │ maintenance state │ │
 │ │ entered. │ │
 ├──────────────┼────────────────────┼───────────┤
 │ starting │ Late bootup, │ > 0 │
 │ │ before the job │ │
 │ │ queue becomes idle │ │
 │ │ for the first │ │
 │ │ time, or one of │ │
 │ │ the rescue targets │ │
 │ │ are reached. │ │
 ├──────────────┼────────────────────┼───────────┤
 │ running │ The system is │ 0 │
 │ │ fully operational. │ │
 ├──────────────┼────────────────────┼───────────┤
 │ degraded │ The system is │ > 0 │
 │ │ operational but │ │
 │ │ one or more units │ │
 │ │ failed. │ │
 ├──────────────┼────────────────────┼───────────┤
 │ maintenance │ The rescue or │ > 0 │
 │ │ emergency target │ │
 │ │ is active. │ │
 ├──────────────┼────────────────────┼───────────┤
 │ stopping │ The manager is │ > 0 │
 │ │ shutting down. │ │
 ├──────────────┼────────────────────┼───────────┤
 │ offline │ The manager is not │ > 0 │
 │ │ running. │ │
 │ │ Specifically, this │ │
 │ │ is the operational │ │
 │ │ state if an │ │
 │ │ incompatible │ │
 │ │ program is running │ │
 │ │ as system manager │ │
 │ │ (PID 1). │ │
 ├──────────────┼────────────────────┼───────────┤
 │ unknown │ The operational │ > 0 │
 │ │ state could not be │ │
 │ │ determined, due to │ │
 │ │ lack of resources │ │
 │ │ or another error │ │
 │ │ cause. │ │
 └──────────────┴────────────────────┴───────────┘

 Added in version 215.

 default
 Enter default mode. This is equivalent to systemctl isolate
 default.target. This operation is blocking by default, use
 --no-block to request asynchronous behavior.

 rescue
 Enter rescue mode. This is equivalent to systemctl isolate
 rescue.target. This operation is blocking by default, use
 --no-block to request asynchronous behavior.

 emergency
 Enter emergency mode. This is equivalent to systemctl isolate
 emergency.target. This operation is blocking by default, use
 --no-block to request asynchronous behavior.

 halt
 Shut down and halt the system. This is mostly equivalent to
 systemctl start halt.target --job-mode=replace-irreversibly
 --no-block, but also prints a wall message to all users. This
 command is asynchronous; it will return after the halt
 operation is enqueued, without waiting for it to complete.
 Note that this operation will simply halt the OS kernel after
 shutting down, leaving the hardware powered on. Use systemctl
 poweroff for powering off the system (see below).

 If combined with --force, shutdown of all running services is
 skipped, however all processes are killed and all file systems
 are unmounted or mounted read-only, immediately followed by
 the system halt. If --force is specified twice, the operation
 is immediately executed without terminating any processes or
 unmounting any file systems. This may result in data loss.
 Note that when --force is specified twice the halt operation
 is executed by systemctl itself, and the system manager is not
 contacted. This means the command should succeed even when the
 system manager has crashed.

 If combined with --when=, shutdown will be scheduled after the
 given timestamp. And --when=cancel will cancel the shutdown.

 poweroff
 Shut down and power-off the system. This is mostly equivalent
 to systemctl start poweroff.target
 --job-mode=replace-irreversibly --no-block, but also prints a
 wall message to all users. This command is asynchronous; it
 will return after the power-off operation is enqueued, without
 waiting for it to complete.

 This command honors --force and --when= in a similar way as
 halt.

 reboot
 Shut down and reboot the system.

 This command is mostly equivalent to systemctl start
 reboot.target --job-mode=replace-irreversibly --no-block, but
 also prints a wall message to all users. This command is
 asynchronous; it will return after the reboot operation is
 enqueued, without waiting for it to complete.

 If the switch --reboot-argument= is given, it will be passed
 as the optional argument to the reboot(2) system call.

 Options --boot-loader-entry=, --boot-loader-menu=, and
 --firmware-setup can be used to select what to do after the
 reboot. See the descriptions of those options for details.

 This command honors --force and --when= in a similar way as
 halt.

 If a new kernel has been loaded via kexec --load, a kexec will
 be performed instead of a reboot, unless
 "SYSTEMCTL_SKIP_AUTO_KEXEC=1" has been set. If a new root file
 system has been set up on "/run/nextroot/", a soft-reboot will
 be performed instead of a reboot, unless
 "SYSTEMCTL_SKIP_AUTO_SOFT_REBOOT=1" has been set.

 Added in version 246.

 kexec
 Shut down and reboot the system via kexec. This command will
 load a kexec kernel if one was not loaded yet or fail. A
 kernel may be loaded earlier by a separate step, this is
 particularly useful if a custom initrd or additional kernel
 command line options are desired. The --force can be used to
 continue without a kexec kernel, i.e. to perform a normal
 reboot. The final reboot step is equivalent to systemctl start
 kexec.target --job-mode=replace-irreversibly --no-block.

 To load a kernel, an enumeration is performed following the
 UAPI.1 Boot Loader Specification[1], and the default boot
 entry is loaded. For this step to succeed, the system must be
 using UEFI and the boot loader entries must be configured
 appropriately. bootctl list may be used to list boot entries,
 see bootctl(1).

 This command is asynchronous; it will return after the reboot
 operation is enqueued, without waiting for it to complete.

 This command honors --force and --when= similarly to halt.

 If a new kernel has been loaded via kexec --load, a kexec will
 be performed when reboot is invoked, unless
 "SYSTEMCTL_SKIP_AUTO_KEXEC=1" has been set.

 soft-reboot
 Shut down and reboot userspace. This is equivalent to
 systemctl start soft-reboot.target
 --job-mode=replace-irreversibly --no-block. This command is
 asynchronous; it will return after the reboot operation is
 enqueued, without waiting for it to complete.

 This command honors --force and --when= in a similar way as
 halt.

 This operation only reboots userspace, leaving the kernel
 running. See systemd-soft-reboot.service(8) for details.

 If a new root file system has been set up on "/run/nextroot/",
 a soft-reboot will be performed when reboot is invoked, unless
 "SYSTEMCTL_SKIP_AUTO_SOFT_REBOOT=1" has been set.

 Added in version 254.

 exit [EXIT_CODE]
 Ask the service manager to quit. This is only supported for
 user service managers (i.e. in conjunction with the --user
 option) or in containers and is equivalent to poweroff
 otherwise. This command is asynchronous; it will return after
 the exit operation is enqueued, without waiting for it to
 complete.

 The service manager will exit with the specified exit code, if
 EXIT_CODE is passed.

 Added in version 227.

 switch-root [ROOT [INIT]]
 Switches to a different root directory and executes a new
 system manager process below it. This is intended for use in
 the initrd, and will transition from the initrd's system
 manager process (a.k.a. "init" process, PID 1) to the main
 system manager process which is loaded from the actual host
 root files system. This call takes two arguments: the
 directory that is to become the new root directory, and the
 path to the new system manager binary below it to execute as
 PID 1. If both are omitted or the former is an empty string it
 defaults to /sysroot/. If the latter is omitted or is an empty
 string, a systemd binary will automatically be searched for
 and used as service manager. If the system manager path is
 omitted, equal to the empty string or identical to the path to
 the systemd binary, the state of the initrd's system manager
 process is passed to the main system manager, which allows
 later introspection of the state of the services involved in
 the initrd boot phase.

 Added in version 209.

 sleep
 Put the system to sleep, through suspend, hibernate,
 hybrid-sleep, or suspend-then-hibernate. The sleep operation
 to use is automatically selected by systemd-logind.service(8).
 By default, suspend-then-hibernate is used, and falls back to
 suspend and then hibernate if not supported. Refer to
 SleepOperation= setting in logind.conf(5) for more details.
 This command is asynchronous, and will return after the sleep
 operation is successfully enqueued. It will not wait for the
 sleep/resume cycle to complete.

 Added in version 256.

 suspend
 Suspend the system. This will trigger activation of the
 special target unit suspend.target. This command is
 asynchronous, and will return after the suspend operation is
 successfully enqueued. It will not wait for the suspend/resume
 cycle to complete.

 If --force is specified, and systemd-logind returned error for
 the operation, the error will be ignored and the operation
 will be tried again directly through starting the target unit.

 hibernate
 Hibernate the system. This will trigger activation of the
 special target unit hibernate.target. This command is
 asynchronous, and will return after the hibernation operation
 is successfully enqueued. It will not wait for the
 hibernate/thaw cycle to complete.

 This command honors --force in the same way as suspend.

 hybrid-sleep
 Hibernate and suspend the system. This will trigger activation
 of the special target unit hybrid-sleep.target. This command
 is asynchronous, and will return after the hybrid sleep
 operation is successfully enqueued. It will not wait for the
 sleep/wake-up cycle to complete.

 This command honors --force in the same way as suspend.

 Added in version 196.

 suspend-then-hibernate
 Suspend the system and hibernate it when the battery is low,
 or when the delay specified in systemd-sleep.conf elapsed.
 This will trigger activation of the special target unit
 suspend-then-hibernate.target. This command is asynchronous,
 and will return after the hybrid sleep operation is
 successfully enqueued. It will not wait for the sleep/wake-up
 or hibernate/thaw cycle to complete.

 This command honors --force in the same way as suspend.

 Added in version 240.

 Parameter Syntax
 Unit commands listed above take either a single unit name
 (designated as UNIT), or multiple unit specifications (designated
 as PATTERN...). In the first case, the unit name with or without a
 suffix must be given. If the suffix is not specified (unit name is
 "abbreviated"), systemctl will append a suitable suffix,
 ".service" by default, and a type-specific suffix in case of
 commands which operate only on specific unit types. For example,

 # systemctl start sshd

 and

 # systemctl start sshd.service

 are equivalent, as are

 # systemctl isolate default

 and

 # systemctl isolate default.target

 Note that (absolute) paths to device nodes are automatically
 converted to device unit names, and other (absolute) paths to
 mount unit names.

 # systemctl status /dev/sda
 # systemctl status /home

 are equivalent to:

 # systemctl status dev-sda.device
 # systemctl status home.mount

 In the second case, shell-style globs will be matched against the
 primary names of all units currently in memory; literal unit
 names, with or without a suffix, will be treated as in the first
 case. This means that literal unit names always refer to exactly
 one unit, but globs may match zero units and this is not
 considered an error.

 Glob patterns use fnmatch(3), so normal shell-style globbing rules
 are used, and "*", "?", "[]" may be used. See glob(7) for more
 details. The patterns are matched against the primary names of
 units currently in memory, and patterns which do not match
 anything are silently skipped. For example:

 # systemctl stop "sshd@*.service"

 will stop all sshd@.service instances. Note that alias names of
 units, and units that are not in memory are not considered for
 glob expansion.

 For unit file commands, the specified UNIT should be the name of
 the unit file (possibly abbreviated, see above), or the absolute
 path to the unit file:

 # systemctl enable foo.service

 or

 # systemctl link /path/to/foo.service

## systemctl / OPTIONS top

The following options are understood:

 -t, --type=
 The argument is a comma-separated list of unit types such as
 service and socket. When units are listed with list-units,
 list-dependencies, show, or status, only units of the
 specified types will be shown. By default, units of all types
 are shown. Use --type= to reset the filter.

 As a special case, if one of the arguments is help, a list of
 allowed values will be printed and the program will exit.

 --state=
 The argument is a comma-separated list of unit LOAD, SUB, or
 ACTIVE states. When listing units with list-units,
 list-dependencies, show or status, show only those in the
 specified states. Use --state=failed or --failed to show only
 failed units. Use --state= to reset the filter.

 As a special case, if one of the arguments is help, a list of
 allowed values will be printed and the program will exit.

 Added in version 206.

 -p, --property=
 When showing unit/job/manager properties with the show
 command, limit display to properties specified in the
 argument. The argument should be a comma-separated list of
 property names, such as "MainPID". Unless specified, all known
 properties are shown. If specified more than once, all
 properties with the specified names are shown. Shell
 completion is implemented for property names.

 For the manager itself, systemctl show will show all available
 properties, most of which are derived or closely match the
 options described in systemd-system.conf(5).

 Properties for units vary by unit type, so showing any unit
 (even a non-existent one) is a way to list properties
 pertaining to this type. Similarly, showing any job will list
 properties pertaining to all jobs. Properties for units are
 documented in systemd.unit(5), and the pages for individual
 unit types systemd.service(5), systemd.socket(5), etc.

 -P
 Equivalent to --value --property=, i.e. shows the value of the
 property without the property name or "=". Note that using -P
 once will also affect all properties listed with
 -p/--property=.

 Added in version 246.

 -a, --all
 When listing units with list-units, also show inactive units
 and units which are following other units. When showing
 unit/job/manager properties, show all properties regardless
 whether they are set or not.

 To list all units installed in the file system, use the
 list-unit-files command instead.

 When listing units with list-dependencies, recursively show
 dependencies of all dependent units (by default only
 dependencies of target units are shown).

 When used with status, show journal messages in full, even if
 they include unprintable characters or are very long. By
 default, fields with unprintable characters are abbreviated as
 "blob data". (Note that the pager may escape unprintable
 characters again.)

 -r, --recursive
 When listing units, also show units of local containers. Units
 of local containers will be prefixed with the container name,
 separated by a single colon character (":").

 Added in version 212.

 --reverse
 Show reverse dependencies between units with
 list-dependencies, i.e. follow dependencies of type WantedBy=,
 RequiredBy=, UpheldBy=, PartOf=, BoundBy=, instead of Wants=
 and similar.

 Added in version 203.

 --after
 With list-dependencies, show the units that are ordered before
 the specified unit. In other words, recursively list units
 following the After= dependency.

 Note that any After= dependency is automatically mirrored to
 create a Before= dependency. Temporal dependencies may be
 specified explicitly, but are also created implicitly for
 units which are WantedBy= targets (see systemd.target(5)), and
 as a result of other directives (for example
 RequiresMountsFor=). Both explicitly and implicitly introduced
 dependencies are shown with list-dependencies.

 When passed to the list-jobs command, for each printed job
 show which other jobs are waiting for it. May be combined with
 --before to show both the jobs waiting for each job as well as
 all jobs each job is waiting for.

 Added in version 203.

 --before
 With list-dependencies, show the units that are ordered after
 the specified unit. In other words, recursively list units
 following the Before= dependency.

 When passed to the list-jobs command, for each printed job
 show which other jobs it is waiting for. May be combined with
 --after to show both the jobs waiting for each job as well as
 all jobs each job is waiting for.

 Added in version 212.

 --with-dependencies
 When used with status, cat, list-units, and list-unit-files,
 those commands print all specified units and the dependencies
 of those units.

 Options --reverse, --after, --before may be used to change
 what types of dependencies are shown.

 Added in version 245.

 -l, --full
 Do not ellipsize unit names, process tree entries, journal
 output, or truncate unit descriptions in the output of status,
 list-units, list-jobs, and list-timers.

 Also, show installation targets in the output of is-enabled.

 --value
 When printing properties with show, only print the value, and
 skip the property name and "=". Also see option -P above.

 Added in version 230.

 --show-types
 When showing sockets, show the type of the socket.

 Added in version 202.

 --job-mode=
 When queuing a new job, this option controls how to deal with
 already queued jobs. It takes one of "fail", "lenient",
 "replace", "replace-irreversibly", "isolate",
 "ignore-dependencies", "ignore-requirements", "flush",
 "triggering", or "restart-dependencies". Defaults to
 "replace", except when the isolate command is used which
 implies the "isolate" job mode.

 If "fail" is specified and a requested operation on weak
 dependencies conflicts with a pending job (more specifically:
 causes an already pending start job to be reversed into a stop
 job or vice versa), cause the operation to fail.

 If "lenient" is specified and a requested operation conflicts
 with any active/activating unit, cause the operation to fail.

 If "replace" (the default) is specified, any conflicting
 pending job will be replaced, as necessary.

 If "replace-irreversibly" is specified, operate like
 "replace", but also mark the new jobs as irreversible. This
 prevents future conflicting transactions from replacing these
 jobs (or even being enqueued while the irreversible jobs are
 still pending). Irreversible jobs can still be cancelled using
 the cancel command. This job mode should be used on any
 transaction which pulls in shutdown.target.

 "isolate" is only valid for start operations and causes all
 other units to be stopped when the specified unit is started.
 This mode is always used when the isolate command is used.

 "flush" will cause all queued jobs to be canceled when the new
 job is enqueued.

 If "ignore-dependencies" is specified, then all unit
 dependencies are ignored for this new job and the operation is
 executed immediately. If passed, no required units of the unit
 passed will be pulled in, and no ordering dependencies will be
 honored. This is mostly a debugging and rescue tool for the
 administrator and should not be used by applications.

 "ignore-requirements" is similar to "ignore-dependencies", but
 only causes the requirement dependencies to be ignored, the
 ordering dependencies will still be honored.

 "triggering" may only be used with systemctl stop. In this
 mode, the specified unit and any active units that trigger it
 are stopped. See the discussion of Triggers= in
 systemd.unit(5) for more information about triggering units.

 "restart-dependencies" may only be used with systemctl start.
 In this mode, dependencies of the specified unit will receive
 restart propagation, as if a restart job had been enqueued for
 the unit.

 Added in version 209.

 -T, --show-transaction
 When enqueuing a unit job (for example as effect of a
 systemctl start invocation or similar), show brief information
 about all jobs enqueued, covering both the requested job and
 any added because of unit dependencies. Note that the output
 will only include jobs immediately part of the transaction
 requested. It is possible that service start-up program code
 run as effect of the enqueued jobs might request further jobs
 to be pulled in. This means that completion of the listed jobs
 might ultimately entail more jobs than the listed ones.

 Added in version 242.

 --fail
 Shorthand for --job-mode=fail.

 When used with the kill command, if no units were killed, the
 operation results in an error.

 Added in version 227.

 --check-inhibitors=
 When system shutdown or sleep state is requested, this option
 controls checking of inhibitor locks. It takes one of "auto",
 "yes", and "no". Defaults to "auto", which means logind will
 perform the check and respect active inhibitor locks, but
 systemctl will only do a client-side check for interactive
 invocations (i.e. from a TTY), so that a more friendly and
 informative error can be returned to users. "no" disables the
 checks both in systemctl and systemd-logind(8).

 Applications can establish inhibitor locks to prevent certain
 important operations (such as CD burning) from being
 interrupted by system shutdown or sleep. Any user may take
 these locks and privileged users may override these locks. If
 any locks are taken, shutdown and sleep state requests will
 normally fail (unless explicitly overridden with "no").

 Option --force provides another way to override inhibitors.

 Added in version 248.

 -i
 Shortcut for --check-inhibitors=no.

 Added in version 198.

 --dry-run
 Just print what would be done. Currently supported by verbs
 halt, poweroff, reboot, kexec, suspend, hibernate,
 hybrid-sleep, suspend-then-hibernate, default, rescue,
 emergency, and exit.

 Added in version 236.

 -q, --quiet
 Suppress printing of the results of various commands and also
 the hints about truncated log lines. This does not suppress
 output of commands for which the printed output is the only
 result (like show). Errors are always printed.

 -v, --verbose
 Display unit log output while executing unit operations.

 Added in version 258.

 --no-warn
 Do not generate the warnings shown by default in the following
 cases:

 • when systemctl is invoked without procfs mounted on
 /proc/,

 • when using enable or disable on units without install
 information (i.e. do not have or have an empty [Install]
 section),

 • when using disable combined with --user on units that are
 enabled in global scope,

 • when a stop-ped, disable-d, or mask-ed unit still has
 active triggering units,

 • when a unit file is changed and requires daemon-reload.

 Added in version 253.

 --no-block
 Do not synchronously wait for the requested operation to
 finish. If this is not specified, the job will be verified,
 enqueued and systemctl will wait until the unit's start-up is
 completed. By passing this argument, it is only verified and
 enqueued. This option may not be combined with --wait.

 --wait
 When used with start or restart, synchronously wait for
 started units to terminate again. This option may not be
 combined with --no-block. Note that this will wait forever if
 any given unit never terminates (by itself or by getting
 stopped explicitly); particularly services which use
 "RemainAfterExit=yes".

 When used with is-system-running, wait until the boot process
 is completed before returning.

 When used with kill, wait until the signalled units terminate.
 Note that this will wait forever if any given unit never
 terminates.

 Added in version 232.

 --user
 Talk to the service manager of the calling user, rather than
 the service manager of the system.

 --system
 Talk to the service manager of the system. This is the implied
 default.

 --failed
 List units in failed state. This is equivalent to
 --state=failed.

 Added in version 233.

 --no-wall
 Do not send wall message before halt, power-off and reboot.

 --global
 When used with enable and disable, operate on the global user
 configuration directory, thus enabling or disabling a unit
 file globally for all future logins of all users.

 --no-reload
 When used with enable, disable, preset, mask, or unmask, do
 not implicitly reload daemon configuration after executing the
 changes.

 --kill-whom=
 When used with kill, choose which processes to send a UNIX
 process signal to. Must be one of main, control, cgroup or all
 to select whether to kill only the main process, the control
 process, all processes in the unit's control group or all
 processes of the unit. The main process of the unit is the one
 that defines the life-time of it. A control process of a unit
 is one that is invoked by the manager to induce state changes
 of it. For example, all processes started due to the
 ExecStartPre=, ExecStop= or ExecReload= settings of service
 units are control processes. Note that there is only one
 control process per unit at a time, as only one state change
 is executed at a time. For services of type Type=forking, the
 initial process started by the manager for ExecStart= is a
 control process, while the process ultimately forked off by
 that one is then considered the main process of the unit (if
 it can be determined). This is different for service units of
 other types, where the process forked off by the manager for
 ExecStart= is always the main process itself. A service unit
 consists of zero or one main process, zero or one control
 process plus any number of additional processes part of the
 unit's control group. Not all unit types manage processes of
 these types however. For example, for mount units, control
 processes are defined (which are the invocations of
 /usr/bin/mount and /usr/bin/umount), but no main process is
 defined. If omitted, defaults to all, except if
 --kill-subgroup= is used in which case defaults to cgroup.

 Added in version 252.

 --kill-value=INT
 If used with the kill command, enqueues a signal along with
 the specified integer value parameter to the specified
 process(es). This operation is only available for POSIX
 Realtime Signals (i.e. --signal=SIGRTMIN+... or
 --signal=SIGRTMAX-...), and ensures the signals are generated
 via the sigqueue(3) system call, rather than kill(3). The
 specified value must be a 32-bit signed integer, and may be
 specified either in decimal, in hexadecimal (if prefixed with
 "0x"), octal (if prefixed with "0o") or binary (if prefixed
 with "0b")

 If this option is used the signal will only be enqueued on the
 control or main process of the unit, never on other processes
 belonging to the unit, i.e. --kill-whom=all will only affect
 main and control processes but no other processes.

 Added in version 254.

 --kill-subgroup=PATH
 Takes a control group sub-path to send signals to, for use
 with the kill command. By default the chosen signal is
 delivered to all processes of the unit's cgroups (as well as
 the main/control processes (if outside) – subject to
 --kill-whom=). But with this option a subgroup can be
 selelected instead. This functionality is only available if
 "cgroup" or "cgroup-fail" are used with --kill-whom=, and in
 fact the former is the default if --kill-subgroup= is used.

 The specified path may, but doesn't have to be prefixed with a
 slash, and its absence or presence has no effect, the path is
 either way taken relative to the unit's main control group
 path.

 This functionality is only available on units where control
 group delegation is enabled (see Delegate= in
 systemd.resource-control(5)).

 Added in version 258.

 -s, --signal=
 When used with kill, choose which signal to send to selected
 processes. Must be one of the well-known signal specifiers
 such as SIGTERM, SIGINT or SIGSTOP. If omitted, defaults to
 SIGTERM.

 The special value "help" will list the known values and the
 program will exit immediately, and the special value "list"
 will list known values along with the numerical signal numbers
 and the program will exit immediately.

 --what=
 Select what type of per-unit resources to remove when the
 clean command is invoked, see above. Takes one of
 configuration, state, cache, logs, runtime, fdstore to select
 the type of resource. This option may be specified more than
 once, in which case all specified resource types are removed.
 Also accepts the special value all as a shortcut for
 specifying all six resource types. If this option is not
 specified defaults to the combination of cache, runtime and
 fdstore, i.e. the three kinds of resources that are generally
 considered to be redundant and can be reconstructed on next
 invocation. The empty argument can be used to reset to this
 default.

 Note that the explicit removal of the fdstore resource type is
 only useful if the FileDescriptorStorePreserve= option is
 enabled, since the file descriptor store is otherwise cleaned
 automatically when the unit is stopped.

 Added in version 243.

 -f, --force
 When used with enable, overwrite any existing conflicting
 symlinks.

 When used with edit, create all of the specified units which
 do not already exist.

 When used with suspend, hibernate, hybrid-sleep, or
 suspend-then-hibernate, the error returned by systemd-logind
 will be ignored, and the operation will be performed directly
 through starting the corresponding units.

 When used with halt, poweroff, reboot, or kexec, execute the
 selected operation without shutting down all units. However,
 all processes will be killed forcibly and all file systems are
 unmounted or remounted read-only. This is hence a drastic but
 relatively safe option to request an immediate reboot. If
 --force is specified twice for these operations (with the
 exception of kexec), they will be executed immediately,
 without terminating any processes or unmounting any file
 systems.

 Warning
 Specifying --force twice with any of these operations
 might result in data loss. Note that when --force is
 specified twice the selected operation is executed by
 systemctl itself, and the system manager is not contacted.
 This means the command should succeed even when the system
 manager has crashed.

 --message=
 When used with halt, poweroff or reboot, set a short message
 explaining the reason for the operation. The message will be
 logged together with the default shutdown message.

 Added in version 225.

 --now
 When used with enable, disable, mask, or reenable, also
 start/stop/try-restart the units after the specified unit file
 operations succeed.

 Added in version 220.

 --root=
 When used with enable/disable/is-enabled (and related
 commands), use the specified root path when looking for unit
 files. If this option is present, systemctl will operate on
 the file system directly, instead of communicating with the
 systemd daemon to carry out changes.

 --image=image
 Takes a path to a disk image file or block device node. If
 specified, all operations are applied to file system in the
 indicated disk image. This option is similar to --root=, but
 operates on file systems stored in disk images or block
 devices. The disk image should either contain just a file
 system or a set of file systems within a GPT partition table,
 following the UAPI.2 Discoverable Partitions Specification[2].
 For further information on supported disk images, see
 systemd-nspawn(1)'s switch of the same name.

 Added in version 252.

 --image-policy=policy
 Takes an image policy string as argument, as per
 systemd.image-policy(7). The policy is enforced when operating
 on the disk image specified via --image=, see above. If not
 specified, defaults to the "*" policy, i.e. all recognized
 file systems in the image are used.

 --runtime
 When used with enable, disable, edit, (and related commands),
 make changes only temporarily, so that they are lost on the
 next reboot. This will have the effect that changes are not
 made in subdirectories of /etc/ but in /run/, with identical
 immediate effects, however, since the latter is lost on
 reboot, the changes are lost too.

 Similarly, when used with set-property, make changes only
 temporarily, so that they are lost on the next reboot.

 --preset-mode=
 Takes one of "full" (the default), "enable-only",
 "disable-only". When used with the preset or preset-all
 commands, controls whether units shall be disabled and enabled
 according to the preset rules, or only enabled, or only
 disabled.

 Added in version 215.

 -n, --lines=
 When used with status, controls the number of journal lines to
 show, counting from the most recent ones. Takes a positive
 integer argument, or 0 to disable journal output. Defaults to
 10.

 -o, --output=
 When used with status, controls the formatting of the journal
 entries that are shown. For the available choices, see
 journalctl(1). Defaults to "short".

 --firmware-setup
 When used with the reboot, poweroff, or halt command, indicate
 to the system's firmware to reboot into the firmware setup
 interface for the next boot. Note that this functionality is
 not available on all systems.

 Added in version 220.

 --boot-loader-menu=timeout
 When used with the reboot, poweroff, or halt command, indicate
 to the system's boot loader to show the boot loader menu on
 the following boot. Takes a time value as parameter —
 indicating the menu timeout. Pass zero in order to disable the
 menu timeout. Note that not all boot loaders support this
 functionality.

 Added in version 242.

 --boot-loader-entry=ID
 When used with the reboot, poweroff, or halt command, indicate
 to the system's boot loader to boot into a specific boot
 loader entry on the following boot. Takes a boot loader entry
 identifier as argument, or "help" in order to list available
 entries. Note that not all boot loaders support this
 functionality.

 Added in version 242.

 --reboot-argument=
 This switch is used with reboot. The value is architecture and
 firmware specific. As an example, "recovery" might be used to
 trigger system recovery, and "fota" might be used to trigger a
 “firmware over the air” update.

 Added in version 246.

 --kernel-cmdline=
 When used with kexec, append the specified string to the
 kernel command line options of the kexec kernel. The kernel
 command line is taken from the boot loader entry of the
 currently booted kernel (as selected automatically when no
 kexec kernel is preloaded, see kexec above). This string is
 appended, separated from the existing options by a single
 space. This option may be specified more than once, in which
 case the strings are appended in the order given. systemctl
 kexec will fail if this option is specified when a kexec
 kernel is already loaded.

 The kexec kernel command line is assembled in a fixed order,
 independent of the order in which the options are specified on
 the command line: first the command line from the boot loader
 entry, then the command line of the currently running kernel
 (if --kernel-cmdline-reuse is used), and finally the strings
 specified with --kernel-cmdline=. Afterwards, arguments that
 are exactly identical and appear more than once are removed,
 keeping the last occurrence. Note that only byte-for-byte
 identical arguments are deduplicated: for example "foo=bar"
 and "foo=quux" are both kept, as they are not identical (the
 latter takes effect, as the kernel uses the last assignment of
 a given parameter).

 Added in version 261.

 --kernel-cmdline-reuse
 Like --kernel-cmdline=, but instead of taking the string to
 append as an argument, the command line of the currently
 running kernel is reused. This is useful to boot the kexec
 kernel with the same command line options the running system
 was booted with, including any modifications applied at boot
 time. As with --kernel-cmdline=, the reused command line is
 added to the command line taken from the boot loader entry,
 and systemctl kexec will fail if this option is specified when
 a kexec kernel is already loaded. This option may be combined
 with --kernel-cmdline=; see --kernel-cmdline= above for the
 order in which the various command line sources are combined
 and deduplicated.

 Added in version 262.

 --plain
 When used with list-dependencies, list-units or list-machines,
 the output is printed as a list instead of a tree, and the
 bullet circles are omitted.

 Added in version 203.

 --timestamp=
 Change the format of printed timestamps. The following values
 may be used:

 pretty (this is the default)
 "Day YYYY-MM-DD HH:MM:SS TZ"

 Added in version 248.

 unix
 "@seconds-since-the-epoch"

 Added in version 251.

 us, μs
 "Day YYYY-MM-DD HH:MM:SS.UUUUUU TZ"

 Added in version 248.

 utc
 "Day YYYY-MM-DD HH:MM:SS UTC"

 Added in version 248.

 us+utc, μs+utc
 "Day YYYY-MM-DD HH:MM:SS.UUUUUU UTC"

 Added in version 248.

 Added in version 247.

 --mkdir
 When used with bind, creates the destination file or directory
 before applying the bind mount. Note that even though the name
 of this option suggests that it is suitable only for
 directories, this option also creates the destination file
 node to mount over if the object to mount is not a directory,
 but a regular file, device node, socket or FIFO.

 Added in version 248.

 --read-only
 When used with bind, creates a read-only bind mount.

 Added in version 248.

 --drop-in=NAME
 When used with edit, use NAME as the drop-in file name instead
 of override.conf.

 Added in version 253.

 --when=
 When used with halt, poweroff, reboot or kexec, schedule the
 action to be performed at the given timestamp, which should
 adhere to the syntax documented in systemd.time(7) section
 "PARSING TIMESTAMPS". Specially, if "show" is given, the
 currently scheduled action will be shown, which can be
 canceled by passing an empty string or "cancel". "auto" will
 schedule the action according to maintenance window or one
 minute in the future.

 The specified timestamp is a lower bound only: it declares the
 earliest point in time the requested action may take place,
 i.e. the action is executed as soon as possible, but not
 before the given timestamp. It is not a condition that is
 checked, and specifying a timestamp in the past is not an
 error: the action is then executed immediately. This is
 intentional, as the alternative would be racy and surprising —
 consider --when=now, which by the time the request is
 processed necessarily refers to the past, or --when=+50ms,
 which might well already have elapsed due to scheduling
 latencies before the request is dispatched. In both cases the
 requested action is still carried out, as the user asked for
 it.

 If a timestamp in the past shall not result in the action
 being executed, this must be checked for explicitly before
 invoking systemctl.

 Added in version 254.

 --stdin
 When used with edit, the contents of the file will be read
 from standard input and the editor will not be launched. In
 this mode, the old contents of the file are completely
 replaced. This is useful to "edit" unit files from scripts:

 $ systemctl edit --drop-in=limits.conf --stdin some-service.service <<EOF
 [Unit]
 AllowedCPUs=7,11
 EOF

 Multiple drop-ins may be "edited" in this mode; the same
 contents will be written to all of them.

 Added in version 256.

 -H, --host=
 Execute the operation remotely. Specify a hostname, or a
 username and hostname separated by "@", to connect to. The
 hostname may optionally be suffixed by a port ssh is listening
 on, separated by ":", and then a container name, separated by
 "/", which connects directly to a specific container on the
 specified host. This will use SSH to talk to the remote
 machine manager instance. Container names may be enumerated
 with machinectl -H HOST. Put IPv6 addresses in brackets.

 -M, --machine=
 Execute operation on a local container. Specify a container
 name to connect to, optionally prefixed by a user name to
 connect as and a separating "@" character. If the special
 string ".host" is used in place of the container name, a
 connection to the local system is made (which is useful to
 connect to a specific user's user bus: "--user
 --machine=lennart@.host"). If the "@" syntax is not used, the
 connection is made as root user. If the "@" syntax is used
 either the left hand side or the right hand side may be
 omitted (but not both) in which case the local user name and
 ".host" are implied.

 -C, --capsule=
 Execute operation on a capsule. Specify a capsule name to
 connect to. See capsule@.service(5) for details about
 capsules.

 Added in version 256.

 --no-ask-password
 Do not query the user for authentication for privileged
 operations.

 --no-pager
 Do not pipe output into a pager.

 --legend=BOOL
 Enable or disable printing of the legend, i.e. column headers
 and the footer with hints. The legend is printed by default,
 unless disabled with --quiet or similar.

 -h, --help
 Print a short help text and exit.

 --version
 Print a short version string and exit.

## systemctl / EXIT STATUS top

On success, 0 is returned, a non-zero failure code otherwise.

 systemctl uses the return codes defined by LSB, as defined in LSB
 3.0.0[3].

 Table 5. LSB return codes
 ┌───────┬────────────────────┬────────────────────┐
 │ Value │ Description in LSB │ Use in systemd │
 ├───────┼────────────────────┼────────────────────┤
 │ 0 │ "program is │ unit is active │
 │ │ running or service │ │
 │ │ is OK" │ │
 ├───────┼────────────────────┼────────────────────┤
 │ 1 │ "program is dead │ unit not failed │
 │ │ and /var/run pid │ (used by │
 │ │ file exists" │ is-failed) │
 ├───────┼────────────────────┼────────────────────┤
 │ 2 │ "program is dead │ unused │
 │ │ and /var/lock lock │ │
 │ │ file exists" │ │
 ├───────┼────────────────────┼────────────────────┤
 │ 3 │ "program is not │ unit is not active │
 │ │ running" │ │
 ├───────┼────────────────────┼────────────────────┤
 │ 4 │ "program or │ no such unit │
 │ │ service status is │ │
 │ │ unknown" │ │
 └───────┴────────────────────┴────────────────────┘

 The mapping of LSB service states to systemd unit states is
 imperfect, so it is better to not rely on those return values but
 to look for specific unit states and substates instead.

## systemctl / ENVIRONMENT top

$SYSTEMD_EDITOR
 Editor to use when editing units; overrides $EDITOR and
 $VISUAL. If neither $SYSTEMD_EDITOR nor $EDITOR nor $VISUAL
 are present or if it is set to an empty string or if their
 execution failed, systemctl will try to execute well known
 editors in this order: editor(1), nano(1), vim(1), vi(1).

 Added in version 218.

 $SYSTEMD_LOG_LEVEL
 The maximum log level of emitted messages (messages with a
 higher log level, i.e. less important ones, will be
 suppressed). Takes a comma-separated list of values. A value
 may be either one of (in order of decreasing importance)
 emerg, alert, crit, err, warning, notice, info, debug, or an
 integer in the range 0...7. See syslog(3) for more
 information. Each value may optionally be prefixed with one of
 console, syslog, kmsg or journal followed by a colon to set
 the maximum log level for that specific log target (e.g.
 SYSTEMD_LOG_LEVEL=debug,console:info specifies to log at debug
 level except when logging to the console which should be at
 info level). Note that the global maximum log level takes
 priority over any per target maximum log levels.

 $SYSTEMD_LOG_COLOR
 A boolean. If true, messages written to the tty will be
 colored according to priority.

 This setting is only useful when messages are written directly
 to the terminal, because journalctl(1) and other tools that
 display logs will color messages based on the log level on
 their own.

 $SYSTEMD_LOG_TIME
 A boolean. If true, console log messages will be prefixed with
 a timestamp.

 This setting is only useful when messages are written directly
 to the terminal or a file, because journalctl(1) and other
 tools that display logs will attach timestamps based on the
 entry metadata on their own.

 $SYSTEMD_LOG_LOCATION
 A boolean. If true, messages will be prefixed with a filename
 and line number in the source code where the message
 originates.

 Note that the log location is often attached as metadata to
 journal entries anyway. Including it directly in the message
 text can nevertheless be convenient when debugging programs.

 $SYSTEMD_LOG_TARGET
 The destination for log messages. One of console (log to the
 attached tty), console-prefixed (log to the attached tty but
 with prefixes encoding the log level and "facility", see
 syslog(3), kmsg (log to the kernel circular log buffer),
 journal (log to the journal), journal-or-kmsg (log to the
 journal if available, and to kmsg otherwise), auto (determine
 the appropriate log target automatically, the default), null
 (disable log output).

 $SYSTEMD_PAGER, $PAGER
 Pager to use when --no-pager is not given. $SYSTEMD_PAGER is
 used if set; otherwise $PAGER is used. If neither
 $SYSTEMD_PAGER nor $PAGER are set, a set of well-known pager
 implementations is tried in turn, including less(1) and
 more(1), until one is found. If no pager implementation is
 discovered, no pager is invoked. Setting those environment
 variables to an empty string or the value "cat" is equivalent
 to passing --no-pager.

 Note: if $SYSTEMD_PAGERSECURE is not set, $SYSTEMD_PAGER and
 $PAGER can only be used to disable the pager (with "cat" or
 ""), and are otherwise ignored.

 $SYSTEMD_LESS
 Override the options passed to less (by default "FRSXMK").

 Users might want to change two options in particular:

 K
 This option instructs the pager to exit immediately when
 Ctrl+C is pressed. To allow less to handle Ctrl+C itself
 to switch back to the pager command prompt, unset this
 option.

 If the value of $SYSTEMD_LESS does not include "K", and
 the pager that is invoked is less, Ctrl+C will be ignored
 by the executable, and needs to be handled by the pager.

 X
 This option instructs the pager to not send termcap
 initialization and deinitialization strings to the
 terminal. It is set by default to allow command output to
 remain visible in the terminal even after the pager exits.
 Nevertheless, this prevents some pager functionality from
 working, in particular paged output cannot be scrolled
 with the mouse.

 Note that setting the regular $LESS environment variable has
 no effect for less invocations by systemd tools.

 See less(1) for more discussion.

 $SYSTEMD_LESSCHARSET
 Override the charset passed to less (by default "utf-8", if
 the invoking terminal is determined to be UTF-8 compatible).

 Note that setting the regular $LESSCHARSET environment
 variable has no effect for less invocations by systemd tools.

 $SYSTEMD_PAGERSECURE
 Common pager commands like less(1), in addition to "paging",
 i.e. scrolling through the output, support opening of or
 writing to other files and running arbitrary shell commands.
 When commands are invoked with elevated privileges, for
 example under sudo(8) or pkexec(1), the pager becomes a
 security boundary. Care must be taken that only programs with
 strictly limited functionality are used as pagers, and
 unintended interactive features like opening or creation of
 new files or starting of subprocesses are not allowed. "Secure
 mode" for the pager may be enabled as described below, if the
 pager supports that (most pagers are not written in a way that
 takes this into consideration). It is recommended to either
 explicitly enable "secure mode" or to completely disable the
 pager using --no-pager or PAGER=cat when allowing untrusted
 users to execute commands with elevated privileges.

 This option takes a boolean argument. When set to true, the
 "secure mode" of the pager is enabled. In "secure mode",
 LESSSECURE=1 will be set when invoking the pager, which
 instructs the pager to disable commands that open or create
 new files or start new subprocesses. Currently only less(1) is
 known to understand this variable and implement "secure mode".

 When set to false, no limitation is placed on the pager.
 Setting SYSTEMD_PAGERSECURE=0 or not removing it from the
 inherited environment may allow the user to invoke arbitrary
 commands.

 When $SYSTEMD_PAGERSECURE is not set, systemd tools attempt to
 automatically figure out if "secure mode" should be enabled
 and whether the pager supports it. "Secure mode" is enabled if
 the effective UID is not the same as the owner of the login
 session, see geteuid(2) and sd_pid_get_owner_uid(3), or when
 running under sudo(8) or similar tools ($SUDO_UID is set [4]).
 In those cases, SYSTEMD_PAGERSECURE=1 will be set and pagers
 which are not known to implement "secure mode" will not be
 used at all. Note that this autodetection only covers the most
 common mechanisms to elevate privileges and is intended as
 convenience. It is recommended to explicitly set
 $SYSTEMD_PAGERSECURE or disable the pager.

 Note that if the $SYSTEMD_PAGER or $PAGER variables are to be
 honoured, other than to disable the pager,
 $SYSTEMD_PAGERSECURE must be set too.

 $SYSTEMD_COLORS
 Takes a boolean argument, or a special value. By default
 (unset), systemd and related utilities will use colors in
 their output if possible. If $COLORTERM is set to "truecolor"
 or "24bit", 24-bit colors will be enabled, 256 colors
 otherwise, unless $NO_COLOR or $TERM indicates colors are
 disabled.

 true
 Same as unset, except that $NO_COLOR is ignored.

 false
 The output will be monochrome.

 "16", "256", "24bit"
 Always use the base 16 ANSI colors, 256 colors, or 24 bit
 color, respectively.

 "auto-16", "auto-256", "auto-24bit"
 Use the given quantity of colours, subject to $TERM, and
 what the console is connected to.

 $SYSTEMD_URLIFY
 The value must be a boolean. Controls whether clickable links
 should be generated in the output for terminal emulators
 supporting this. This can be specified to override the
 decision that systemd makes based on $TERM and other
 conditions.

## systemctl / SEE ALSO top

systemd(1), journalctl(1), loginctl(1), machinectl(1),
 systemd.unit(5), systemd.resource-control(5), systemd.special(7),
 wall(1), systemd.preset(5), systemd.generator(7), glob(7)

## systemctl / NOTES top

1. UAPI.1 Boot Loader Specification
 https://uapi-group.org/specifications/specs/boot_loader_specification

 2. UAPI.2 Discoverable Partitions Specification
 https://uapi-group.org/specifications/specs/discoverable_partitions_specification

 3. LSB 3.0.0
 http://refspecs.linuxbase.org/LSB_3.0.0/LSB-PDA/LSB-PDA/iniscrptact.html

 4. It is recommended for other tools to set and check $SUDO_UID
 as appropriate, treating it is a common interface.

## systemctl / COLOPHON top

This page is part of the systemd (systemd system and service
 manager) project. Information about the project can be found at
 ⟨http://www.freedesktop.org/wiki/Software/systemd⟩. If you have a
 bug report for this manual page, see
 ⟨http://www.freedesktop.org/wiki/Software/systemd/#bugreports⟩.
 This page was obtained from the project's upstream Git repository
 ⟨https://github.com/systemd/systemd.git⟩ on 2026-08-04. (At that
 time, the date of the most recent commit that was found in the
 repository was 2026-08-03.) If you discover any rendering
 problems in this HTML version of the page, or you believe there is
 a better or more up-to-date source for the page, or you have
 corrections or improvements to the information in this COLOPHON
 (which is not part of the original manual page), send a mail to
 man-pages@man7.org

systemd 262~devel SYSTEMCTL(1)

Pages that refer to this page:
 bootctl(1),
 hostnamectl(1),
 htop(1),
 journalctl(1),
 localectl(1),
 loginctl(1),
 pcp-check(1),
 pcpintro(1),
 pmie(1),
 pmlogger(1),
 run0(1),
 systemd(1),
 systemd-analyze(1),
 systemd-ask-password(1),
 systemd-cat(1),
 systemd-cgls(1),
 systemd-cgtop(1),
 systemd-escape(1),
 systemd-mount(1),
 systemd-notify(1),
 systemd-run(1),
 systemd-tty-ask-password-agent(1),
 timedatectl(1),
 reboot(2),
 sd_notify(3),
 capsule@.service(5),
 org.freedesktop.LogControl1(5),
 org.freedesktop.login1(5),
 org.freedesktop.systemd1(5),
 srp_daemon_port@.service(5),
 srp_daemon.service(5),
 systemd.automount(5),
 systemd.device(5),
 systemd.exec(5),
 systemd.kill(5),
 systemd.mount(5),
 systemd.path(5),
 systemd.preset(5),
 systemd.service(5),
 systemd.socket(5),
 systemd.swap(5),
 systemd.target(5),
 systemd.timer(5),
 systemd.unit(5),
 daemon(7),
 systemd-boot(7),
 systemd.directives(7),
 systemd.environment-generator(7),
 systemd.generator(7),
 systemd.index(7),
 systemd.special(7),
 systemd.time(7),
 autofs(8),
 poweroff(8),
 shutdown(8),
 systemd-debug-generator(8),
 systemd-environment-d-generator(8),
 systemd-machined.service(8),
 systemd-poweroff.service(8),
 systemd-run-generator(8),
 systemd-socket-proxyd(8),
 systemd-soft-reboot.service(8),
 systemd-suspend.service(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## journalctl / Overview

journalctl(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

journalctl(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | SOURCE OPTIONS | FILTERING OPTIONS | OUTPUT OPTIONS | PAGER CONTROL OPTIONS | FORWARD SECURE SEALING (FSS) OPTIONS | COMMANDS | EXIT STATUS | ENVIRONMENT | EXAMPLES | SEE ALSO | NOTES | COLOPHON

JOURNALCTL(1) journalctl JOURNALCTL(1)

## journalctl / NAME top

journalctl - Print log entries from the systemd journal

## journalctl / SYNOPSIS top

journalctl [OPTIONS...] [MATCHES...]

## journalctl / DESCRIPTION top

journalctl is used to print the log entries stored in the journal
 by systemd-journald.service(8) and
 systemd-journal-remote.service(8).

 If called without parameters, it will show the contents of the
 journal accessible to the calling user, starting with the oldest
 entry collected.

 If one or more match arguments are passed, the output is filtered
 accordingly. A match is in the format "FIELD=VALUE", e.g.
 "_SYSTEMD_UNIT=httpd.service", referring to the components of a
 structured journal entry. See systemd.journal-fields(7) for a list
 of well-known fields. If multiple matches are specified matching
 different fields, the log entries are filtered by both, i.e. the
 resulting output will show only entries matching all the specified
 matches of this kind. If two matches apply to the same field, then
 they are automatically matched as alternatives, i.e. the resulting
 output will show entries matching any of the specified matches for
 the same field. Finally, the character "+" may appear as a
 separate word between other terms on the command line. This causes
 all matches before and after to be combined in a disjunction (i.e.
 logical OR).

 It is also possible to filter the entries by specifying an
 absolute file path as an argument. The file path may be a file or
 a symbolic link and the file must exist at the time of the query.
 If a file path refers to an executable binary, an "_EXE=" match
 for the canonicalized binary path is added to the query. If a file
 path refers to an executable script, a "_COMM=" match for the
 script name is added to the query. If a file path refers to a
 device node, "_KERNEL_DEVICE=" matches for the kernel name of the
 device and for each of its ancestor devices is added to the query.
 Symbolic links are dereferenced, kernel names are synthesized, and
 parent devices are identified from the environment at the time of
 the query. In general, a device node is the best proxy for an
 actual device, as log entries do not usually contain fields that
 identify an actual device. For the resulting log entries to be
 correct for the actual device, the relevant parts of the
 environment at the time the entry was logged, in particular the
 actual device corresponding to the device node, must have been the
 same as those at the time of the query. Because device nodes
 generally change their corresponding devices across reboots,
 specifying a device node path causes the resulting entries to be
 restricted to those from the current boot.

 Additional constraints may be added using options --boot, --unit=,
 etc., to further limit what entries will be shown (logical AND).

 Output is interleaved from all accessible journal files, whether
 they are rotated or currently being written, and regardless of
 whether they belong to the system itself or are accessible user
 journals. The --header option can be used to identify which files
 are being shown.

 The set of journal files which will be used can be modified using
 the --user, --system, --directory=, and --file= options, see
 below.

 All users are granted access to their private per-user journals.
 However, by default, only root and users who are members of a few
 special groups are granted access to the system journal and the
 journals of other users. Members of the groups "systemd-journal",
 "adm", and "wheel" can read all journal files. Note that the two
 latter groups traditionally have additional privileges specified
 by the distribution. Members of the "wheel" group can often
 perform administrative tasks.

 The output is paged through less by default, and long lines are
 "truncated" to screen width. The hidden part can be viewed by
 using the left-arrow and right-arrow keys. Paging can be disabled;
 see the --no-pager option and the "Environment" section below.

 When outputting to a tty, lines are colored according to priority:
 lines of level ERROR and higher are colored red; lines of level
 WARNING are colored yellow; lines of level NOTICE are highlighted;
 lines of level INFO are displayed normally; lines of level DEBUG
 are colored grey.

 To write entries to the journal, a few methods may be used. In
 general, output from systemd units is automatically connected to
 the journal, see systemd-journald.service(8). In addition,
 systemd-cat(1) may be used to send messages to the journal
 directly.

## journalctl / SOURCE OPTIONS top

The following options control where to read journal records from:

 --system, --user
 Show messages from system services and the kernel (with
 --system). Show messages from service of current user (with
 --user). If neither is specified, show all messages that the
 user can see.

 The --user option affects how --unit= arguments are treated.
 See --unit=.

 Note that --user only works if persistent logging is enabled,
 via the Storage= setting in journald.conf(5).

 Added in version 205.

 -M, --machine=
 Show messages from a running, local container. Specify a
 container name to connect to.

 Added in version 209.

 -m, --merge
 Show entries interleaved from all available journals,
 including remote ones.

 Added in version 190.

 -D DIR, --directory=DIR
 Takes a directory path as argument. If specified, journalctl
 will operate on the specified journal directory DIR instead of
 the default runtime and system journal paths.

 Added in version 187.

 -i GLOB, --file=GLOB
 Takes a file glob as an argument. If specified, journalctl
 will operate on the specified journal files matching GLOB
 instead of the default runtime and system journal paths. May
 be specified multiple times, in which case files will be
 suitably interleaved.

 Added in version 205.

 --root=ROOT
 Takes a directory path as an argument. If specified,
 journalctl will operate on journal directories and catalog
 file hierarchy underneath the specified directory instead of
 the root directory (e.g. --update-catalog will create
 ROOT/var/lib/systemd/catalog/database, and journal files under
 ROOT/run/journal/ or ROOT/var/log/journal/ will be displayed).

 Added in version 201.

 --image=IMAGE
 Takes a path to a disk image file or block device node. If
 specified, journalctl will operate on the file system in the
 indicated disk image. This option is similar to --root=, but
 operates on file systems stored in disk images or block
 devices, thus providing an easy way to extract log data from
 disk images. The disk image should either contain just a file
 system or a set of file systems within a GPT partition table,
 following the UAPI.2 Discoverable Partitions Specification[1].
 For further information on supported disk images, see
 systemd-nspawn(1)'s switch of the same name.

 Added in version 247.

 --image-policy=policy
 Takes an image policy string as argument, as per
 systemd.image-policy(7). The policy is enforced when operating
 on the disk image specified via --image=, see above. If not
 specified, defaults to the "*" policy, i.e. all recognized
 file systems in the image are used.

 --namespace=NAMESPACE
 Takes a journal namespace identifier string as argument. If
 not specified, the data collected by the default namespace is
 shown. If specified, shows the log data of the specified
 namespace instead. If the namespace is specified as "*" data
 from all namespaces is shown, interleaved. If the namespace
 identifier is prefixed with "+" data from the specified
 namespace and the default namespace is shown, interleaved, but
 no other. For details about journal namespaces see
 systemd-journald.service(8).

 Added in version 245.

## journalctl / FILTERING OPTIONS top

The following options control how to filter journal records:

 -S, --since=, -U, --until=
 Start showing entries on or newer than the specified date, or
 on or older than the specified date, respectively. Date
 specifications should be of the format "2012-10-30 18:17:16".
 If the time part is omitted, "00:00:00" is assumed. If only
 the seconds component is omitted, ":00" is assumed. If the
 date component is omitted, the current day is assumed.
 Alternatively the strings "yesterday", "today", "tomorrow" are
 understood, which refer to 00:00:00 of the day before the
 current day, the current day, or the day after the current
 day, respectively. "now" refers to the current time. Finally,
 relative times may be specified, prefixed with "-" or "+",
 referring to times before or after the current time,
 respectively. For complete time and date specification, see
 systemd.time(7). Note that --output=short-full prints
 timestamps that follow precisely this format.

 Added in version 195.

 -c, --cursor=
 Start showing entries from the location in the journal
 specified by the passed cursor.

 Added in version 193.

 --after-cursor=
 Start showing entries from the location in the journal after
 the location specified by the passed cursor. The cursor is
 shown when the --show-cursor option is used.

 Added in version 206.

 --cursor-file=FILE
 If FILE exists and contains a cursor, start showing entries
 after this location. Otherwise, show entries according to the
 other given options. At the end, write the cursor of the last
 entry to FILE. Use this option to continually read the journal
 by sequentially calling journalctl.

 Added in version 242.

 -b [[ID][±offset]|all], --boot[=[ID][±offset]|all]
 Show messages from a specific boot. This will add a match for
 "_BOOT_ID=".

 The argument may be empty, in which case logs for the current
 boot will be shown.

 If the boot ID is omitted, a positive offset will look up the
 boots starting from the beginning of the journal, and an
 equal-or-less-than zero offset will look up boots starting
 from the end of the journal. Thus, 1 means the first boot
 found in the journal in chronological order, 2 the second and
 so on; while -0 is the last boot, -1 the boot before last, and
 so on. An empty offset is equivalent to specifying -0, except
 when the current boot is not the last boot (e.g. because
 --directory= was specified to look at logs from a different
 machine).

 If the 32-character ID is specified, it may optionally be
 followed by offset which identifies the boot relative to the
 one given by boot ID. Negative values mean earlier boots and
 positive values mean later boots. If offset is not specified,
 a value of zero is assumed, and the logs for the boot given by
 ID are shown.

 The special argument all can be used to negate the effect of
 an earlier use of -b.

 Added in version 186.

 -u, --unit=UNIT|PATTERN
 Show messages for the specified systemd unit UNIT (such as a
 service unit), or for any of the units matched by PATTERN. If
 a pattern is specified, a list of unit names found in the
 journal is compared with the specified pattern and all that
 match are used. For each unit name, a match is added for
 messages from the unit ("_SYSTEMD_UNIT=UNIT"), along with
 additional matches for messages from systemd and messages
 about coredumps for the specified unit. A match is also added
 for "_SYSTEMD_SLICE=UNIT", such that if the provided UNIT is a
 systemd.slice(5) unit, all logs of children of the slice will
 be shown.

 With --user, all --unit= arguments will be converted to match
 user messages as if specified with --user-unit=.

 This parameter can be specified multiple times.

 Added in version 195.

 --user-unit=
 Show messages for the specified user session unit. This will
 add a match for messages from the unit ("_SYSTEMD_USER_UNIT="
 and "_UID=") and additional matches for messages from session
 systemd and messages about coredumps for the specified unit. A
 match is also added for "_SYSTEMD_USER_SLICE=UNIT", such that
 if the provided UNIT is a systemd.slice(5) unit, all logs of
 children of the unit will be shown.

 This parameter can be specified multiple times.

 Added in version 198.

 -I, --invocation=ID[±offset]|offset
 Show messages from a specific invocation of unit. This will
 add a match for "_SYSTEMD_INVOCATION_ID=",
 "OBJECT_SYSTEMD_INVOCATION_ID=", "INVOCATION_ID=",
 "USER_INVOCATION_ID=".

 A positive offset will look up the invocations of a systemd
 unit from the beginning of the journal, and zero or a negative
 offset will look up invocations starting from the end of the
 journal. Thus, 1 means the first invocation found in the
 journal in chronological order, 2 the second and so on; while
 0 is the latest invocation, -1 the invocation before the
 latest, and so on.

 If the 32-character ID is specified, it may optionally be
 followed by ±offset which identifies the invocation relative
 to the one given by invocation ID. Negative values mean
 earlier invocations and positive values mean later
 invocations. If ±offset is not specified, a value of zero is
 assumed, and the logs for the invocation given by ID will be
 shown.

 -I is equivalent to --invocation=0, and logs for the latest
 invocation will be shown.

 When an offset is specified, a unit name must be specified
 with -u/--unit= or --user-unit= option.

 When specified with -b/--boot=, then invocations are searched
 within the specified boot.

 Added in version 257.

 -t, --identifier=SYSLOG_IDENTIFIER
 Show messages for the specified syslog identifier
 SYSLOG_IDENTIFIER.

 This parameter can be specified multiple times.

 Added in version 217.

 -T, --exclude-identifier=SYSLOG_IDENTIFIER
 Exclude messages for the specified syslog identifier
 SYSLOG_IDENTIFIER.

 This parameter can be specified multiple times.

 Added in version 256.

 -p, --priority=
 Filter output by message priorities or priority ranges. Takes
 either a single numeric or textual log level (i.e. between
 0/"emerg" and 7/"debug"), or a range of numeric/text log
 levels in the form FROM..TO. The log levels are the usual
 syslog log levels as documented in syslog(3), i.e.
 "emerg" (0), "alert" (1), "crit" (2), "err" (3),
 "warning" (4), "notice" (5), "info" (6), "debug" (7). If a
 single log level is specified, all messages with this log
 level or a lower (hence more important) log level are shown.
 If a range is specified, all messages within the range are
 shown, including both the start and the end value of the
 range. This will add "PRIORITY=" matches for the specified
 priorities.

 Added in version 188.

 --facility=
 Filter output by syslog facility. Takes a comma-separated list
 of numbers or facility names. The names are the usual syslog
 facilities as documented in syslog(3). --facility=help may be
 used to display a list of known facility names and exit.

 Added in version 245.

 -g, --grep=
 Filter output to entries where the MESSAGE= field matches the
 specified regular expression. PERL-compatible regular
 expressions are used, see pcre2pattern(3) for a detailed
 description of the syntax.

 If the pattern is all lowercase, matching is case insensitive.
 Otherwise, matching is case sensitive. This can be overridden
 with the --case-sensitive option, see below.

 When used with --lines= (not prefixed with "+"), --reverse is
 implied.

 Added in version 237.

 --case-sensitive[=BOOLEAN]
 Make pattern matching case sensitive or case insensitive.

 Added in version 237.

 -k, --dmesg
 Show only kernel messages. This adds the match
 "_TRANSPORT=kernel". This implies --boot=0 unless explicitly
 specified otherwise.

 Added in version 205.

## journalctl / OUTPUT OPTIONS top

The following options control how journal records are printed:

 -o, --output=
 Controls the formatting of the journal entries that are shown.
 Takes one of the following options:

 short
 is the default and generates an output that is mostly
 identical to the formatting of classic syslog files,
 showing one line per journal entry.

 Added in version 206.

 short-full
 is very similar, but shows timestamps in the format the
 --since= and --until= options accept. Unlike the timestamp
 information shown in short output mode this mode includes
 weekday, year and timezone information in the output, and
 is locale-independent.

 Added in version 232.

 short-iso
 is very similar, but shows timestamps in the RFC 3339[2]
 profile of ISO 8601.

 Added in version 206.

 short-iso-precise
 as for short-iso but includes full microsecond precision.

 Added in version 234.

 short-precise
 is very similar, but shows classic syslog timestamps with
 full microsecond precision.

 Added in version 207.

 short-monotonic
 is very similar, but shows monotonic timestamps instead of
 wallclock timestamps.

 Added in version 206.

 short-delta
 as for short-monotonic but includes the time difference to
 the previous entry. Maybe unreliable time differences are
 marked by a "*".

 Added in version 252.

 short-unix
 is very similar, but shows seconds passed since January
 1st 1970 UTC instead of wallclock timestamps ("UNIX
 time"). The time is shown with microsecond accuracy.

 Added in version 230.

 verbose
 shows the full-structured entry items with all fields.

 Added in version 206.

 export
 serializes the journal into a binary (but mostly
 text-based) stream suitable for backups and network
 transfer (see Journal Export Format[3] for more
 information). To import the binary stream back into native
 journald format use systemd-journal-remote(8).

 Added in version 206.

 json
 formats entries as JSON objects, separated by newline
 characters (see Journal JSON Format[4] for more
 information). Field values are generally encoded as JSON
 strings, with three exceptions:

 1. Fields larger than 4096 bytes are encoded as null
 values. (This may be turned off by passing --all, but
 be aware that this may allocate overly long JSON
 objects.)

 2. Journal entries permit non-unique fields within the
 same log entry. JSON does not allow non-unique fields
 within objects. Due to this, if a non-unique field is
 encountered a JSON array is used as field value,
 listing all field values as elements.

 3. Fields containing non-printable or non-UTF8 bytes are
 encoded as arrays containing the raw bytes
 individually formatted as unsigned numbers.

 Note that this encoding is reversible (with the exception
 of the size limit).

 Added in version 206.

 json-pretty
 formats entries as JSON data structures, but formats them
 in multiple lines in order to make them more readable by
 humans.

 Added in version 206.

 json-sse
 formats entries as JSON data structures, but wraps them in
 a format suitable for Server-Sent Events[5].

 Added in version 206.

 json-seq
 formats entries as JSON data structures, but prefixes them
 with an ASCII Record Separator character (0x1E) and
 suffixes them with an ASCII Line Feed character (0x0A), in
 accordance with JavaScript Object Notation (JSON) Text
 Sequences[6] ("application/json-seq").

 Added in version 240.

 cat
 generates a very terse output, only showing the actual
 message of each journal entry with no metadata, not even a
 timestamp. If combined with the --output-fields= option
 will output the listed fields for each log record, instead
 of the message.

 Added in version 206.

 with-unit
 similar to short-full, but prefixes the unit and user unit
 names instead of the traditional syslog identifier. Useful
 when using templated instances, as it will include the
 arguments in the unit names.

 Added in version 239.

 --truncate-newline
 Truncate each log message at the first newline character on
 output, so that only the first line of each message is
 displayed.

 Added in version 254.

 --output-fields=
 A comma separated list of the fields which should be included
 in the output. This has an effect only for the output modes
 which would normally show all fields (verbose, export, json,
 json-pretty, json-sse and json-seq), as well as on cat. For
 the former, the "__CURSOR", "__REALTIME_TIMESTAMP",
 "__MONOTONIC_TIMESTAMP", and "_BOOT_ID" fields are always
 printed.

 Added in version 236.

 -n, --lines=
 Show the most recent journal events and limit the number of
 events shown. The argument is a positive integer or "all" to
 disable the limit. Additionally, if the number is prefixed
 with "+", the oldest journal events are used instead. The
 default value is 10 if no argument is given.

 If --follow is used, this option is implied. When not prefixed
 with "+" and used with --grep=, --reverse is implied.

 -r, --reverse
 Reverse output so that the newest entries are displayed first.

 Added in version 198.

 --show-cursor
 The cursor is shown after the last entry after two dashes:

 -- cursor: s=0639...

 The format of the cursor is private and subject to change.

 Added in version 209.

 --utc
 Express time in Coordinated Universal Time (UTC).

 Added in version 217.

 -x, --catalog
 Augment log lines with explanation texts from the message
 catalog. This will add explanatory help texts to log messages
 in the output where this is available. These short help texts
 will explain the context of an error or log event, possible
 solutions, as well as pointers to support forums, developer
 documentation, and any other relevant manuals. Note that help
 texts are not available for all messages, but only for
 selected ones. For more information on the message catalog,
 see Journal Message Catalogs[7].

 Note: when attaching journalctl output to bug reports, please
 do not use -x.

 Added in version 196.

 -W, --no-hostname
 Do not show the hostname field of log messages. This switch
 has an effect only on the short family of output modes (see
 above).

 Note: this option does not remove occurrences of the hostname
 from log entries themselves, so it does not prevent the
 hostname from being visible in the logs.

 Added in version 230.

 --no-full, --full, -l
 Ellipsize fields when they do not fit in available columns.
 The default is to show full fields, allowing them to wrap or
 be truncated by the pager, if one is used.

 The old options -l/--full are not useful anymore, except to
 undo --no-full.

 Added in version 196.

 -a, --all
 Show all fields in full, even if they include unprintable
 characters or are very long. By default, fields with
 unprintable characters are abbreviated as "blob data". (Note
 that the pager may escape unprintable characters again.)

 -f, --follow
 Show only the most recent journal entries, and continuously
 print new entries as they are appended to the journal, until
 Ctrl-C is hit (or the tool is otherwise terminated).

 journalctl will send an sd_notify(3) "READY=1" message once it
 initialized and successfully established its watch on the
 journal.

 --no-tail
 Show all stored output lines, even in follow mode. Undoes the
 effect of --lines=.

 -q, --quiet
 Suppresses all informational messages (i.e. "-- Journal begins
 at ...", "-- Reboot --"), any warning messages regarding
 inaccessible system journals when run as a normal user.

 --synchronize-on-exit=
 Takes a boolean argument. If true and operating in --follow
 mode, a journal synchronization request (equivalent to
 journalctl --sync) is issued when SIGTERM/SIGINT is received,
 and log output continues until this request completes. This is
 useful for synchronizing journal log output to the runtime of
 services or external events, ensuring that any log data
 enqueued to the logging subsystem by the time SIGTERM/SIGINT
 is issued is guaranteed to be processed and displayed by the
 time log output ends. Defaults to false.

 Added in version 258.

## journalctl / PAGER CONTROL OPTIONS top

The following options control page support:

 --no-pager
 Do not pipe output into a pager.

 -e, --pager-end
 Immediately jump to the end of the journal inside the implied
 pager tool. This implies --lines=1000 and --boot=0 unless
 explicitly specified otherwise, to guarantee that the pager
 will not buffer logs of unbounded size. Note that this option
 is only supported for the less(1) pager.

 Added in version 198.

## journalctl / FORWARD SECURE SEALING (FSS) OPTIONS top

The following options may be used together with the --setup-keys
 command described below:

 --interval=
 Specifies the change interval for the sealing key when
 generating an FSS key pair with --setup-keys. Shorter
 intervals increase CPU consumption but shorten the time range
 of undetectable journal alterations. Defaults to 15min.

 Note, --output=json-sse and --output=json-seq are silently
 migrated to --output=json.

 Added in version 189.

 --verify-key=
 Specifies the FSS verification key to use for the --verify
 operation.

 Added in version 189.

 --force
 When --setup-keys is passed and Forward Secure Sealing (FSS)
 has already been configured, recreate FSS keys.

 Added in version 206.

## journalctl / COMMANDS top

The following commands are understood. If none is specified the
 default is to display journal records:

 -N, --fields
 Print all field names currently used in all entries of the
 journal.

 Added in version 229.

 -F, --field=
 Print all possible data values the specified field can take in
 all entries of the journal.

 Added in version 195.

 --list-boots
 Show a tabular list of boot numbers (relative to the current
 boot), their IDs, and the timestamps of the first and last
 message pertaining to the boot. When specified with
 -n/--lines=[+]N option, only the first (when the number
 prefixed with "+") or the last (without prefix) N entries will
 be shown. When specified with -r/--reverse, the list will be
 shown in the reverse order.

 Added in version 209.

 --list-invocations
 List invocation IDs of a unit. Requires a unit name with
 -u/--unit= or --user-unit=. Show a tabular list of invocation
 numbers (relative to the current or latest invocation), their
 IDs, and the timestamps of the first and last message
 pertaining to the invocation. When -b/-boot is specified,
 invocations in the boot will be shown. When specified with
 -n/--lines=[+]N option, only the first (when the number
 prefixed with "+") or the last (without prefix) N entries will
 be shown. When specified with -r/--reverse, the list will be
 shown in the reverse order.

 Added in version 257.

 --disk-usage
 Shows the current disk usage of all journal files. This shows
 the sum of the disk usage of all archived and active journal
 files.

 Added in version 190.

 --vacuum-size=, --vacuum-time=, --vacuum-files=
 --vacuum-size= removes the oldest archived journal files until
 the disk space they use falls below the specified size.
 Accepts the usual "K", "M", "G" and "T" suffixes (to the base
 of 1024).

 --vacuum-time= removes archived journal files older than the
 specified timespan. Accepts the usual "s" (default), "m", "h",
 "days", "weeks", "months", and "years" suffixes, see
 systemd.time(7) for details.

 --vacuum-files= leaves only the specified number of separate
 journal files.

 Note that running --vacuum-size= has only an indirect effect
 on the output shown by --disk-usage, as the latter includes
 active journal files, while the vacuuming operation only
 operates on archived journal files. Similarly, --vacuum-files=
 might not actually reduce the number of journal files to below
 the specified number, as it will not remove active journal
 files.

 --vacuum-size=, --vacuum-time= and --vacuum-files= may be
 combined in a single invocation to enforce any combination of
 a size, a time and a number of files limit on the archived
 journal files. Specifying any of these three parameters as
 zero is equivalent to not enforcing the specific limit, and is
 thus redundant.

 These three switches may also be combined with --rotate into
 one command. If so, all active files are rotated first, and
 the requested vacuuming operation is executed right after. The
 rotation has the effect that all currently active files are
 archived (and potentially new, empty journal files opened as
 replacement), and hence the vacuuming operation has the
 greatest effect as it can take all log data written so far
 into account.

 Added in version 218.

 --verify
 Check the journal file for internal consistency. If the file
 has been generated with FSS enabled and the FSS verification
 key has been specified with --verify-key=, authenticity of the
 journal file is verified.

 Added in version 189.

 --sync
 Asks the journal daemon to write all yet unwritten journal
 data to the backing file system and synchronize all journals.
 This call does not return until the synchronization operation
 is complete. This command guarantees that any log messages
 written before its invocation are safely stored on disk at the
 time it returns.

 Added in version 228.

 --relinquish-var
 Asks the journal daemon for the reverse operation to --flush:
 if requested the daemon will write further log data to
 /run/log/journal/ and stops writing to /var/log/journal/. A
 subsequent call to --flush causes the log output to switch
 back to /var/log/journal/, see above.

 Added in version 243.

 --smart-relinquish-var
 Similar to --relinquish-var, but executes no operation if the
 root file system and /var/log/journal/ reside on the same
 mount point. This operation is used during system shutdown in
 order to make the journal daemon stop writing data to
 /var/log/journal/ in case that directory is located on a mount
 point that needs to be unmounted.

 Added in version 243.

 --flush
 Asks the journal daemon to flush any log data stored in
 /run/log/journal/ into /var/log/journal/, if persistent
 storage is enabled. This call does not return until the
 operation is complete. Note that this call is idempotent: the
 data is only flushed from /run/log/journal/ into
 /var/log/journal/ once during system runtime (but see
 --relinquish-var below), and this command exits cleanly
 without executing any operation if this has already happened.
 This command effectively guarantees that all data is flushed
 to /var/log/journal/ at the time it returns.

 Added in version 217.

 --rotate
 Asks the journal daemon to rotate journal files. This call
 does not return until the rotation operation is complete.
 Journal file rotation has the effect that all currently active
 journal files are marked as archived and renamed, so that they
 are never written to in future. New (empty) journal files are
 then created in their place. This operation may be combined
 with --vacuum-size=, --vacuum-time= and --vacuum-file= into a
 single command, see above.

 Added in version 227.

 --header
 Instead of showing journal contents, show internal header
 information of the journal fields accessed.

 This option is particularly useful when trying to identify
 out-of-order journal entries, as happens for example when the
 machine is booted with the wrong system time.

 Added in version 187.

 --list-catalog [128-bit-ID...]
 List the contents of the message catalog as a table of message
 IDs, plus their short description strings.

 If any 128-bit-IDs are specified, only those entries are
 shown.

 Added in version 196.

 --dump-catalog [128-bit-ID...]
 Show the contents of the message catalog, with entries
 separated by a line consisting of two dashes and the ID (the
 format is the same as .catalog files).

 If any 128-bit-IDs are specified, only those entries are
 shown.

 Added in version 199.

 --update-catalog
 Update the message catalog index. This command needs to be
 executed each time new catalog files are installed, removed,
 or updated to rebuild the binary catalog index.

 Added in version 196.

 --setup-keys
 Instead of showing journal contents, generate a new key pair
 for Forward Secure Sealing (FSS). This will generate a sealing
 key and a verification key. The sealing key is stored in the
 journal data directory and shall remain on the host. The
 verification key should be stored externally. Refer to the
 Seal= option in journald.conf(5) for information on Forward
 Secure Sealing and for a link to a refereed scholarly paper
 detailing the cryptographic theory it is based on.

 Added in version 189.

 -h, --help
 Print a short help text and exit.

 --version
 Print a short version string and exit.

## journalctl / EXIT STATUS top

On success, 0 is returned; otherwise, a non-zero failure code is
 returned.

## journalctl / ENVIRONMENT top

$SYSTEMD_LOG_LEVEL
 The maximum log level of emitted messages (messages with a
 higher log level, i.e. less important ones, will be
 suppressed). Takes a comma-separated list of values. A value
 may be either one of (in order of decreasing importance)
 emerg, alert, crit, err, warning, notice, info, debug, or an
 integer in the range 0...7. See syslog(3) for more
 information. Each value may optionally be prefixed with one of
 console, syslog, kmsg or journal followed by a colon to set
 the maximum log level for that specific log target (e.g.
 SYSTEMD_LOG_LEVEL=debug,console:info specifies to log at debug
 level except when logging to the console which should be at
 info level). Note that the global maximum log level takes
 priority over any per target maximum log levels.

 $SYSTEMD_LOG_COLOR
 A boolean. If true, messages written to the tty will be
 colored according to priority.

 This setting is only useful when messages are written directly
 to the terminal, because journalctl(1) and other tools that
 display logs will color messages based on the log level on
 their own.

 $SYSTEMD_LOG_TIME
 A boolean. If true, console log messages will be prefixed with
 a timestamp.

 This setting is only useful when messages are written directly
 to the terminal or a file, because journalctl(1) and other
 tools that display logs will attach timestamps based on the
 entry metadata on their own.

 $SYSTEMD_LOG_LOCATION
 A boolean. If true, messages will be prefixed with a filename
 and line number in the source code where the message
 originates.

 Note that the log location is often attached as metadata to
 journal entries anyway. Including it directly in the message
 text can nevertheless be convenient when debugging programs.

 $SYSTEMD_LOG_TID
 A boolean. If true, messages will be prefixed with the current
 numerical thread ID (TID).

 Note that the this information is attached as metadata to
 journal entries anyway. Including it directly in the message
 text can nevertheless be convenient when debugging programs.

 $SYSTEMD_LOG_TARGET
 The destination for log messages. One of console (log to the
 attached tty), console-prefixed (log to the attached tty but
 with prefixes encoding the log level and "facility", see
 syslog(3), kmsg (log to the kernel circular log buffer),
 journal (log to the journal), journal-or-kmsg (log to the
 journal if available, and to kmsg otherwise), auto (determine
 the appropriate log target automatically, the default), null
 (disable log output).

 $SYSTEMD_LOG_RATELIMIT_KMSG
 Whether to ratelimit kmsg or not. Takes a boolean. Defaults to
 "true". If disabled, systemd will not ratelimit messages
 written to kmsg.

 $SYSTEMD_PAGER, $PAGER
 Pager to use when --no-pager is not given. $SYSTEMD_PAGER is
 used if set; otherwise $PAGER is used. If neither
 $SYSTEMD_PAGER nor $PAGER are set, a set of well-known pager
 implementations is tried in turn, including less(1) and
 more(1), until one is found. If no pager implementation is
 discovered, no pager is invoked. Setting those environment
 variables to an empty string or the value "cat" is equivalent
 to passing --no-pager.

 Note: if $SYSTEMD_PAGERSECURE is not set, $SYSTEMD_PAGER and
 $PAGER can only be used to disable the pager (with "cat" or
 ""), and are otherwise ignored.

 $SYSTEMD_LESS
 Override the options passed to less (by default "FRSXMK").

 Users might want to change two options in particular:

 K
 This option instructs the pager to exit immediately when
 Ctrl+C is pressed. To allow less to handle Ctrl+C itself
 to switch back to the pager command prompt, unset this
 option.

 If the value of $SYSTEMD_LESS does not include "K", and
 the pager that is invoked is less, Ctrl+C will be ignored
 by the executable, and needs to be handled by the pager.

 X
 This option instructs the pager to not send termcap
 initialization and deinitialization strings to the
 terminal. It is set by default to allow command output to
 remain visible in the terminal even after the pager exits.
 Nevertheless, this prevents some pager functionality from
 working, in particular paged output cannot be scrolled
 with the mouse.

 Note that setting the regular $LESS environment variable has
 no effect for less invocations by systemd tools.

 See less(1) for more discussion.

 $SYSTEMD_LESSCHARSET
 Override the charset passed to less (by default "utf-8", if
 the invoking terminal is determined to be UTF-8 compatible).

 Note that setting the regular $LESSCHARSET environment
 variable has no effect for less invocations by systemd tools.

 $SYSTEMD_PAGERSECURE
 Common pager commands like less(1), in addition to "paging",
 i.e. scrolling through the output, support opening of or
 writing to other files and running arbitrary shell commands.
 When commands are invoked with elevated privileges, for
 example under sudo(8) or pkexec(1), the pager becomes a
 security boundary. Care must be taken that only programs with
 strictly limited functionality are used as pagers, and
 unintended interactive features like opening or creation of
 new files or starting of subprocesses are not allowed. "Secure
 mode" for the pager may be enabled as described below, if the
 pager supports that (most pagers are not written in a way that
 takes this into consideration). It is recommended to either
 explicitly enable "secure mode" or to completely disable the
 pager using --no-pager or PAGER=cat when allowing untrusted
 users to execute commands with elevated privileges.

 This option takes a boolean argument. When set to true, the
 "secure mode" of the pager is enabled. In "secure mode",
 LESSSECURE=1 will be set when invoking the pager, which
 instructs the pager to disable commands that open or create
 new files or start new subprocesses. Currently only less(1) is
 known to understand this variable and implement "secure mode".

 When set to false, no limitation is placed on the pager.
 Setting SYSTEMD_PAGERSECURE=0 or not removing it from the
 inherited environment may allow the user to invoke arbitrary
 commands.

 When $SYSTEMD_PAGERSECURE is not set, systemd tools attempt to
 automatically figure out if "secure mode" should be enabled
 and whether the pager supports it. "Secure mode" is enabled if
 the effective UID is not the same as the owner of the login
 session, see geteuid(2) and sd_pid_get_owner_uid(3), or when
 running under sudo(8) or similar tools ($SUDO_UID is set [8]).
 In those cases, SYSTEMD_PAGERSECURE=1 will be set and pagers
 which are not known to implement "secure mode" will not be
 used at all. Note that this autodetection only covers the most
 common mechanisms to elevate privileges and is intended as
 convenience. It is recommended to explicitly set
 $SYSTEMD_PAGERSECURE or disable the pager.

 Note that if the $SYSTEMD_PAGER or $PAGER variables are to be
 honoured, other than to disable the pager,
 $SYSTEMD_PAGERSECURE must be set too.

 $SYSTEMD_COLORS
 Takes a boolean argument, or a special value. By default
 (unset), systemd and related utilities will use colors in
 their output if possible. If $COLORTERM is set to "truecolor"
 or "24bit", 24-bit colors will be enabled, 256 colors
 otherwise, unless $NO_COLOR or $TERM indicates colors are
 disabled.

 true
 Same as unset, except that $NO_COLOR is ignored.

 false
 The output will be monochrome.

 "16", "256", "24bit"
 Always use the base 16 ANSI colors, 256 colors, or 24 bit
 color, respectively.

 "auto-16", "auto-256", "auto-24bit"
 Use the given quantity of colours, subject to $TERM, and
 what the console is connected to.

 $SYSTEMD_URLIFY
 The value must be a boolean. Controls whether clickable links
 should be generated in the output for terminal emulators
 supporting this. This can be specified to override the
 decision that systemd makes based on $TERM and other
 conditions.

## journalctl / EXAMPLES top

Without arguments, all collected logs are shown unfiltered:

 journalctl

 With one match specified, all entries with a field matching the
 expression are shown:

 journalctl _SYSTEMD_UNIT=avahi-daemon.service
 journalctl _SYSTEMD_CGROUP=/user.slice/user-42.slice/session-c1.scope

 If two different fields are matched, only entries matching both
 expressions at the same time are shown:

 journalctl _SYSTEMD_UNIT=avahi-daemon.service _PID=28097

 If two matches refer to the same field, all entries matching
 either expression are shown:

 journalctl _SYSTEMD_UNIT=avahi-daemon.service _SYSTEMD_UNIT=dbus.service

 If the separator "+" is used, two expressions may be combined in a
 logical OR. The following will show all messages from the Avahi
 service process with the PID 28097 plus all messages from the
 D-Bus service (from any of its processes):

 journalctl _SYSTEMD_UNIT=avahi-daemon.service _PID=28097 + _SYSTEMD_UNIT=dbus.service

 To show all fields emitted by a unit and about the unit, option
 -u/--unit= should be used. journalctl -u name expands to a
 complex filter similar to

 _SYSTEMD_UNIT=name.service
 + UNIT=name.service _PID=1
 + OBJECT_SYSTEMD_UNIT=name.service _UID=0
 + COREDUMP_UNIT=name.service _UID=0 MESSAGE_ID=fc2e22bc6ee647b6b90729ab34a250b1

 (see systemd.journal-fields(7) for an explanation of those
 patterns).

 Show all logs generated by the D-Bus executable:

 journalctl /usr/bin/dbus-daemon

 Show all kernel logs from previous boot:

 journalctl -k -b -1

 Show a live log display from a system service apache.service:

 journalctl -f -u apache

## journalctl / SEE ALSO top

systemd(1), systemd-cat(1), systemd-journald.service(8),
 systemctl(1), coredumpctl(1), systemd.journal-fields(7),
 journald.conf(5), systemd.time(7),
 systemd-journal-remote.service(8),
 systemd-journal-upload.service(8)

## journalctl / NOTES top

1. UAPI.2 Discoverable Partitions Specification
 https://uapi-group.org/specifications/specs/discoverable_partitions_specification

 2. RFC 3339
 https://tools.ietf.org/html/rfc3339

 3. Journal Export Format
 https://systemd.io/JOURNAL_EXPORT_FORMATS#journal-export-format

 4. Journal JSON Format
 https://systemd.io/JOURNAL_EXPORT_FORMATS#journal-json-format

 5. Server-Sent Events
 https://developer.mozilla.org/en-US/docs/Server-sent_events/Using_server-sent_events

 6. JavaScript Object Notation (JSON) Text Sequences
 https://tools.ietf.org/html/rfc7464

 7. Journal Message Catalogs
 https://systemd.io/CATALOG

 8. It is recommended for other tools to set and check $SUDO_UID
 as appropriate, treating it is a common interface.

## journalctl / COLOPHON top

This page is part of the systemd (systemd system and service
 manager) project. Information about the project can be found at
 ⟨http://www.freedesktop.org/wiki/Software/systemd⟩. If you have a
 bug report for this manual page, see
 ⟨http://www.freedesktop.org/wiki/Software/systemd/#bugreports⟩.
 This page was obtained from the project's upstream Git repository
 ⟨https://github.com/systemd/systemd.git⟩ on 2026-08-04. (At that
 time, the date of the most recent commit that was found in the
 repository was 2026-08-03.) If you discover any rendering
 problems in this HTML version of the page, or you believe there is
 a better or more up-to-date source for the page, or you have
 corrections or improvements to the information in this COLOPHON
 (which is not part of the original manual page), send a mail to
 man-pages@man7.org

systemd 262~devel JOURNALCTL(1)

Pages that refer to this page:
 coredumpctl(1),
 flatpak-history(1),
 homectl(1),
 importctl(1),
 journalctl(1),
 localectl(1),
 logger(1),
 loginctl(1),
 machinectl(1),
 pmdasystemd(1),
 portablectl(1),
 storagectl(1),
 systemctl(1),
 systemd(1),
 systemd-analyze(1),
 systemd-inhibit(1),
 systemd-nspawn(1),
 systemd-run(1),
 systemd-vmspawn(1),
 timedatectl(1),
 updatectl(1),
 userdbctl(1),
 sd-id128(3),
 sd-journal(3),
 syslog(3),
 journald.conf(5),
 org.freedesktop.LogControl1(5),
 systemd.exec(5),
 systemd.kill(5),
 systemd.directives(7),
 systemd.index(7),
 systemd.journal-fields(7),
 systemd.time(7),
 rpm-plugin-syslog(8),
 systemd-coredump(8),
 systemd-journald.service(8),
 systemd-journal-gatewayd.service(8),
 systemd-journal-remote.service(8),
 systemd-journal-upload.service(8),
 systemd-machined.service(8),
 systemd-pstore.service(8),
 systemd-tmpfiles(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## sudo / Overview

sudo(8) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

sudo(8) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | COMMAND EXECUTION | EXIT VALUE | SECURITY NOTES | ENVIRONMENT | FILES | EXAMPLES | DIAGNOSTICS | SEE ALSO | HISTORY | AUTHORS | CAVEATS | BUGS | SUPPORT | DISCLAIMER | COLOPHON

SUDO(8) System Manager's Manual SUDO(8)

## sudo / NAME top

sudo, sudoedit — execute a command as another user

## sudo / SYNOPSIS top

sudo -h | -K | -k | -V sudo -v [-ABkNnS] [-g group] [-h host] [-p
 prompt] [-u user] sudo -l [-ABkNnS] [-g group] [-h host] [-p
 prompt] [-U user] [-u user] [command [arg ...]] sudo [-ABbEHnPS]
 [-C num] [-D directory] [-g group] [-h host] [-p prompt] [-R
 directory] [-T timeout] [-u user] [VAR=value] [-i | -s] [command
 [arg ...]] sudoedit [-ABkNnS] [-C num] [-D directory] [-g group]
 [-h host] [-p prompt] [-R directory] [-T timeout] [-u user]
 file ...

## sudo / DESCRIPTION top

sudo, allows a permitted user to execute a command as the
 superuser or another user, as specified by the security policy.
 The invoking user's real (not effective) user-ID is used to
 determine the user name with which to query the security policy.

 sudo, supports a plugin architecture for security policies,
 auditing, and input/output logging. Third parties can develop and
 distribute their own plugins to work seamlessly with the sudo,
 front-end. The default security policy is sudoers, which is
 configured via the file /etc/sudoers, or via LDAP. See the
 “Plugins” section for more information.

 The security policy determines what privileges, if any, a user has
 to run sudo,. The policy may require that users authenticate
 themselves with a password or another authentication mechanism.
 If authentication is required, sudo, will exit if the user's
 password is not entered within a configurable time limit. This
 limit is policy-specific; the default password prompt timeout for
 the sudoers security policy is 5 minutes.

 Security policies may support credential caching to allow the user
 to run sudo, again for a period of time without requiring
 authentication. By default, the sudoers policy caches credentials
 on a per-terminal basis for 5 minutes. See the timestamp_type and
 timestamp_timeout options in sudoers(5) for more information. By
 running sudo, with the -v option, a user can update the cached
 credentials without running a command.

 On systems where sudo, is the primary method of gaining superuser
 privileges, it is imperative to avoid syntax errors in the
 security policy configuration files. For the default security
 policy, sudoers(5), changes to the configuration files should be
 made using the visudo(8) utility which will ensure that no syntax
 errors are introduced.

 When invoked as sudoedit, the -e option (described below), is
 implied.

 Security policies and audit plugins may log successful and failed
 attempts to run sudo,. If an I/O plugin is configured, the
 running command's input and output may be logged as well.

 The options are as follows:

 -A, --askpass
 Normally, if sudo, requires a password, it will read it
 from the user's terminal. If the -A (askpass) option is
 specified, a (possibly graphical) helper program is
 executed to read the user's password and output the
 password to the standard output. If the SUDO_ASKPASS
 environment variable is set, it specifies the path to the
 helper program. Otherwise, if sudo.conf(5) contains a
 line specifying the askpass program, that value will be
 used. For example:

 # Path to askpass helper program
 Path askpass /usr/X11R6/bin/ssh-askpass

 If no askpass program is available, sudo, will exit with
 an error.

 -B, --bell
 Ring the bell as part of the password prompt when a
 terminal is present. This option has no effect if an
 askpass program is used.

 -b, --background
 Run the given command in the background. It is not
 possible to use shell job control to manipulate background
 processes started by sudo,. Most interactive commands
 will fail to work properly in background mode.

 -C num, --close-from=num
 Close all file descriptors greater than or equal to num
 before executing a command. Values less than three are
 not permitted. By default, sudo, will close all open file
 descriptors other than standard input, standard output,
 and standard error when executing a command. The security
 policy may restrict the user's ability to use this option.
 The sudoers policy only permits use of the -C option when
 the administrator has enabled the closefrom_override
 option.

 -D directory, --chdir=directory
 Run the command in the specified directory instead of the
 current working directory. The security policy may return
 an error if the user does not have permission to specify
 the working directory.

 -E, --preserve-env
 Indicates to the security policy that the user wishes to
 preserve their existing environment variables. The
 security policy may return an error if the user does not
 have permission to preserve the environment.

 --preserve-env=list
 Indicates to the security policy that the user wishes to
 add the comma-separated list of environment variables to
 those preserved from the user's environment. The security
 policy may return an error if the user does not have
 permission to preserve the environment. This option may
 be specified multiple times.

 -e, --edit
 Edit one or more files instead of running a command. In
 lieu of a path name, the string "sudoedit" is used when
 consulting the security policy. If the user is authorized
 by the policy, the following steps are taken:

 1. Temporary copies are made of the files to be
 edited with the owner set to the invoking user.

 2. The editor specified by the policy is run to edit
 the temporary files. The sudoers policy uses the
 SUDO_EDITOR, VISUAL and EDITOR environment
 variables (in that order). If none of
 SUDO_EDITOR, VISUAL or EDITOR are set, the first
 program listed in the editor sudoers(5) option is
 used.

 3. If they have been modified, the temporary files
 are copied back to their original location and
 the temporary versions are removed.

 To help prevent the editing of unauthorized files, the
 following restrictions are enforced unless explicitly
 allowed by the security policy:

 • Symbolic links may not be edited (version 1.8.15 and
 higher).

 • Symbolic links along the path to be edited are not
 followed when the parent directory is writable by the
 invoking user unless that user is root (version 1.8.16
 and higher).

 • Files located in a directory that is writable by the
 invoking user may not be edited unless that user is
 root (version 1.8.16 and higher).

 Users are never allowed to edit device special files.

 If the specified file does not exist, it will be created.
 Unlike most commands run by sudo, the editor is run with
 the invoking user's environment unmodified. If the
 temporary file becomes empty after editing, the user will
 be prompted before it is installed. If, for some reason,
 sudo, is unable to update a file with its edited version,
 the user will receive a warning and the edited copy will
 remain in a temporary file.

 -g group, --group=group
 Run the command with the primary group set to group
 instead of the primary group specified by the target
 user's password database entry. The group may be either a
 group name or a numeric group-ID (GID) prefixed with the
 ‘#’ character (e.g., ‘#0’ for GID 0). When running a
 command as a GID, many shells require that the ‘#’ be
 escaped with a backslash (‘\’). If no -u option is
 specified, the command will be run as the invoking user.
 In either case, the primary group will be set to group.
 The sudoers policy permits any of the target user's groups
 to be specified via the -g option as long as the -P option
 is not in use.

 -H, --set-home
 Request that the security policy set the HOME environment
 variable to the home directory specified by the target
 user's password database entry. Depending on the policy,
 this may be the default behavior.

 -h, --help
 Display a short help message to the standard output and
 exit.

 -h host, --host=host
 Run the command on the specified host if the security
 policy plugin supports remote commands. The sudoers plugin
 does not currently support running remote commands. This
 may also be used in conjunction with the -l option to list
 a user's privileges for the remote host.

 -i, --login
 Run the shell specified by the target user's password
 database entry as a login shell. This means that login-
 specific resource files such as .profile, .bash_profile,
 or .login will be read by the shell. If a command is
 specified, it is passed to the shell as a simple command
 using the -c option. The command and any args are
 concatenated, separated by spaces, after escaping each
 character (including white space) with a backslash (‘\’)
 except for alphanumerics, underscores, hyphens, and dollar
 signs. If no command is specified, an interactive shell
 is executed. sudo, attempts to change to that user's home
 directory before running the shell. The command is run
 with an environment similar to the one a user would
 receive at log in. Most shells behave differently when a
 command is specified as compared to an interactive
 session; consult the shell's manual for details. The
 Command environment section in the sudoers(5) manual
 documents how the -i option affects the environment in
 which a command is run when the sudoers policy is in use.

 -K, --remove-timestamp
 Similar to the -k option, except that it removes every
 cached credential for the user, regardless of the terminal
 or parent process ID. The next time sudo, is run, a
 password must be entered if the security policy requires
 authentication. It is not possible to use the -K option
 in conjunction with a command or other option. This
 option does not require a password. Not all security
 policies support credential caching.

 -k, --reset-timestamp
 When used without a command, invalidates the user's cached
 credentials for the current session. The next time sudo,
 is run in the session, a password must be entered if the
 security policy requires authentication. By default, the
 sudoers policy uses a separate record in the credential
 cache for each terminal (or parent process ID if no
 terminal is present). This prevents the -k option from
 interfering with sudo, commands run in a different
 terminal session. See the timestamp_type option in
 sudoers(5) for more information. This option does not
 require a password, and was added to allow a user to
 revoke sudo, permissions from a .logout file.

 When used in conjunction with a command or an option that
 may require a password, this option will cause sudo, to
 ignore the user's cached credentials. As a result, sudo,
 will prompt for a password (if one is required by the
 security policy) and will not update the user's cached
 credentials.

 Not all security policies support credential caching.

 -l, --list
 If no command is specified, list the privileges for the
 invoking user (or the user specified by the -U option) on
 the current host. A longer list format is used if this
 option is specified multiple times and the security policy
 supports a verbose output format.

 If a command is specified and is permitted by the security
 policy for the invoking user (or the, user specified by
 the -U option) on the current host, the fully-qualified
 path to the command is displayed along with any args. If
 -l is specified more than once (and the security policy
 supports it), the matching rule is displayed in a verbose
 format along with the command. If a command is specified
 but not allowed by the policy, sudo, will exit with a
 status value of 1.

 -N, --no-update
 Do not update the user's cached credentials, even if the
 user successfully authenticates. Unlike the -k flag,
 existing cached credentials are used if they are valid.
 To detect when the user's cached credentials are valid (or
 when no authentication is required), the following can be
 used:

 sudo -Nnv

 Not all security policies support credential caching.

 -n, --non-interactive
 Avoid prompting the user for input of any kind. If a
 password is required for the command to run, sudo, will
 display an error message and exit.

 -P, --preserve-groups
 Preserve the invoking user's group vector unaltered. By
 default, the sudoers policy will initialize the group
 vector to the list of groups the target user is a member
 of. The real and effective group-IDs, however, are still
 set to match the target user.

 -p prompt, --prompt=prompt
 Use a custom password prompt with optional escape
 sequences. The following percent (‘%’) escape sequences
 are supported by the sudoers policy:

 %H expanded to the host name including the domain name
 (only if the machine's host name is fully qualified or
 the fqdn option is set in sudoers(5))

 %h expanded to the local host name without the domain
 name

 %p expanded to the name of the user whose password is
 being requested (respects the rootpw, targetpw, and
 runaspw flags in sudoers(5))

 %U expanded to the login name of the user the command
 will be run as (defaults to root unless the -u option
 is also specified)

 %u expanded to the invoking user's login name

 %% two consecutive ‘%’ characters are collapsed into a
 single ‘%’ character

 The custom prompt will override the default prompt
 specified by either the security policy or the SUDO_PROMPT
 environment variable. On systems that use PAM, the custom
 prompt will also override the prompt specified by a PAM
 module unless the passprompt_override flag is disabled in
 sudoers.

 -R directory, --chroot=directory
 Change to the specified root directory (see chroot(8))
 before running the command. The security policy may
 return an error if the user does not have permission to
 specify the root directory.

 This option is deprecated and will be removed in a future
 version of sudo,.

 -S, --stdin
 Write the prompt to the standard error and read the
 password from the standard input instead of using the
 terminal device.

 -s, --shell
 Run the shell specified by the SHELL environment variable
 if it is set or the shell specified by the invoking user's
 password database entry. If a command is specified, it is
 passed to the shell as a simple command using the -c
 option. The command and any args are concatenated,
 separated by spaces, after escaping each character
 (including white space) with a backslash (‘\’) except for
 alphanumerics, underscores, hyphens, and dollar signs. If
 no command is specified, an interactive shell is executed.
 Most shells behave differently when a command is specified
 as compared to an interactive session; consult the shell's
 manual for details.

 -U user, --other-user=user
 Used in conjunction with the -l option to list the
 privileges for user instead of for the invoking user. The
 security policy may restrict listing other users'
 privileges. When using the sudoers policy, the -U option
 is restricted to the root user and users with either the
 “list” priviege for the specified user or the ability to
 run any command as root or user on the current host.

 -T timeout, --command-timeout=timeout
 Used to set a timeout for the command. If the timeout
 expires before the command has exited, the command will be
 terminated. The security policy may restrict the user's
 ability to set timeouts. The sudoers policy requires that
 user-specified timeouts be explicitly enabled.

 -u user, --user=user
 Run the command as a user other than the default target
 user (usually root). The user may be either a user name
 or a numeric user-ID (UID) prefixed with the ‘#’ character
 (e.g., ‘#0’ for UID 0). When running commands as a UID,
 many shells require that the ‘#’ be escaped with a
 backslash (‘\’). Some security policies may restrict UIDs
 to those listed in the password database. The sudoers
 policy allows UIDs that are not in the password database
 as long as the targetpw option is not set. Other security
 policies may not support this.

 -V, --version
 Print the sudo, version string as well as the version
 string of any configured plugins. If the invoking user is
 already root, the -V option will display the options
 passed to configure when sudo, was built; plugins may
 display additional information such as default options.

 -v, --validate
 Update the user's cached credentials, authenticating the
 user if necessary. For the sudoers plugin, this extends
 the sudo, timeout for another 5 minutes by default, but
 does not run a command. Not all security policies support
 cached credentials.

 -- The -- is used to delimit the end of the sudo, options.
 Subsequent options are passed to the command.

 Options that take a value may only be specified once unless
 otherwise indicated in the description. This is to help guard
 against problems caused by poorly written scripts that invoke sudo
 with user-controlled input.

 Environment variables to be set for the command may also be passed
 as options to sudo, in the form VAR=value, for example
 LD_LIBRARY_PATH=/usr/local/pkg/lib. Environment variables may be
 subject to restrictions imposed by the security policy plugin.
 The sudoers policy subjects environment variables passed as
 options to the same restrictions as existing environment variables
 with one important difference. If the setenv option is set in
 sudoers, the command to be run has the SETENV tag set or the
 command matched is ALL, the user may set variables that would
 otherwise be forbidden. See sudoers(5) for more information.

## sudo / COMMAND EXECUTION top

When sudo, executes a command, the security policy specifies the
 execution environment for the command. Typically, the real and
 effective user and group and IDs are set to match those of the
 target user, as specified in the password database, and the group
 vector is initialized based on the group database (unless the -P
 option was specified).

 The following parameters may be specified by security policy:

 • real and effective user-ID

 • real and effective group-ID

 • supplementary group-IDs

 • the environment list

 • current working directory

 • file creation mode mask (umask)

 • scheduling priority (aka nice value)

 Process model
 There are two distinct ways sudo, can run a command.

 If an I/O logging plugin is configured to log terminal I/O, or if
 the security policy explicitly requests it, a new pseudo-terminal
 (“pty”) is allocated and fork(2) is used to create a second sudo,
 process, referred to as the monitor. The monitor creates a new
 terminal session with itself as the leader and the pty as its
 controlling terminal, calls fork(2) again, sets up the execution
 environment as described above, and then uses the execve(2) system
 call to run the command in the child process. The monitor exists
 to relay job control signals between the user's terminal and the
 pty the command is being run in. This makes it possible to
 suspend and resume the command normally. Without the monitor, the
 command would be in what POSIX terms an “orphaned process group”
 and it would not receive any job control signals from the kernel.
 When the command exits or is terminated by a signal, the monitor
 passes the command's exit status to the main sudo, process and
 exits. After receiving the command's exit status, the main sudo,
 process passes the command's exit status to the security policy's
 close function, as well as the close function of any configured
 audit plugin, and exits. This mode is the default for sudo
 versions 1.9.14 and above when using the sudoers policy.

 If no pty is used, sudo, calls fork(2), sets up the execution
 environment as described above, and uses the execve(2) system call
 to run the command in the child process. The main sudo, process
 waits until the command has completed, then passes the command's
 exit status to the security policy's close function, as well as
 the close function of any configured audit plugins, and exits. As
 a special case, if the policy plugin does not define a close
 function, sudo, will execute the command directly instead of
 calling fork(2) first. The sudoers policy plugin will only define
 a close function when I/O logging is enabled, a pty is required,
 an SELinux role is specified, the command has an associated
 timeout, or the pam_session or pam_setcred options are enabled.
 Both pam_session and pam_setcred are enabled by default on systems
 using PAM. This mode is the default for sudo versions prior to
 1.9.14 when using the sudoers policy.

 On systems that use PAM, the security policy's close function is
 responsible for closing the PAM session. It may also log the
 command's exit status.

 Signal handling
 When the command is run as a child of the sudo, process, sudo,
 will relay signals it receives to the command. The SIGINT and
 SIGQUIT signals are only relayed when the command is being run in
 a new pty or when the signal was sent by a user process, not the
 kernel. This prevents the command from receiving SIGINT twice
 each time the user enters control-C. Some signals, such as
 SIGSTOP and SIGKILL, cannot be caught and thus will not be relayed
 to the command. As a general rule, SIGTSTP should be used instead
 of SIGSTOP when you wish to suspend a command being run by sudo,.

 As a special case, sudo, will not relay signals that were sent by
 the command it is running. This prevents the command from
 accidentally killing itself. On some systems, the reboot(8)
 utility sends SIGTERM to all non-system processes other than
 itself before rebooting the system. This prevents sudo, from
 relaying the SIGTERM signal it received back to reboot(8), which
 might then exit before the system was actually rebooted, leaving
 it in a half-dead state similar to single user mode. Note,
 however, that this check only applies to the command run by sudo,
 and not any other processes that the command may create. As a
 result, running a script that calls reboot(8) or shutdown(8) via
 sudo, may cause the system to end up in this undefined state
 unless the reboot(8) or shutdown(8) are run using the exec()
 family of functions instead of system() (which interposes a shell
 between the command and the calling process).

 Plugins
 Plugins may be specified via Plugin directives in the sudo.conf(5)
 file. They may be loaded as dynamic shared objects (on systems
 that support them), or compiled directly into the sudo, binary.
 If no sudo.conf(5) file is present, or if it doesn't contain any
 Plugin lines, sudo, will use sudoers(5) for the policy, auditing,
 and I/O logging plugins. See the sudo.conf(5) manual for details
 of the /etc/sudo.conf file and the sudo_plugin(5) manual for more
 information about the sudo, plugin architecture.

## sudo / EXIT VALUE top

Upon successful execution of a command, the exit status from sudo,
 will be the exit status of the program that was executed. If the
 command terminated due to receipt of a signal, sudo, will send
 itself the same signal that terminated the command.

 If the -l option was specified without a command, sudo, will exit
 with a value of 0 if the user is allowed to run sudo, and they
 authenticated successfully (as required by the security policy).
 If a command is specified with the -l option, the exit value will
 only be 0 if the command is permitted by the security policy,
 otherwise it will be 1.

 If there is an authentication failure, a configuration/permission
 problem, or if the given command cannot be executed, sudo, exits
 with a value of 1. In the latter case, the error string is
 printed to the standard error. If sudo, cannot stat(2) one or
 more entries in the user's PATH, an error is printed to the
 standard error. (If the directory does not exist or if it is not
 really a directory, the entry is ignored and no error is printed.)
 This should not happen under normal circumstances. The most
 common reason for stat(2) to return “permission denied” is if you
 are running an automounter and one of the directories in your PATH
 is on a machine that is currently unreachable.

## sudo / SECURITY NOTES top

sudo, tries to be safe when executing external commands.

 To prevent command spoofing, sudo, checks "." and "" (both
 denoting current directory) last when searching for a command in
 the user's PATH (if one or both are in the PATH). Depending on
 the security policy, the user's PATH environment variable may be
 modified, replaced, or passed unchanged to the program that sudo,
 executes.

 Users should never be granted sudo, privileges to execute files
 that are writable by the user or that reside in a directory that
 is writable by the user. If the user can modify or replace the
 command there is no way to limit what additional commands they can
 run.

 By default, sudo, will only log the command it explicitly runs.
 If a user runs a command such as ‘sudo su’ or ‘sudo sh’,
 subsequent commands run from that shell are not subject to sudo's
 security policy. The same is true for commands that offer shell
 escapes (including most editors). If I/O logging is enabled,
 subsequent commands will have their input and/or output logged,
 but there will not be traditional logs for those commands. Because
 of this, care must be taken when giving users access to commands
 via sudo, to verify that the command does not inadvertently give
 the user an effective root shell. For information on ways to
 address this, see the Preventing shell escapes section in
 sudoers(5).

 To prevent the disclosure of potentially sensitive information,
 sudo, disables core dumps by default while it is executing (they
 are re-enabled for the command that is run). This historical
 practice dates from a time when most operating systems allowed
 set-user-ID processes to dump core by default. To aid in
 debugging sudo, crashes, you may wish to re-enable core dumps by
 setting “disable_coredump” to false in the sudo.conf(5) file as
 follows:

 Set disable_coredump false

 See the sudo.conf(5) manual for more information.

## sudo / ENVIRONMENT top

sudo, utilizes the following environment variables. The security
 policy has control over the actual content of the command's
 environment.

 EDITOR Default editor to use in -e (sudoedit) mode if
 neither SUDO_EDITOR nor VISUAL is set.

 MAIL Set to the mail spool of the target user when the
 -i option is specified, or when env_reset is
 enabled in sudoers (unless MAIL is present in the
 env_keep list).

 HOME Set to the home directory of the target user when
 the -i or -H options are specified, when the -s
 option is specified and set_home is set in
 sudoers, when always_set_home is enabled in
 sudoers, or when env_reset is enabled in sudoers
 and HOME is not present in the env_keep list.

 LOGNAME Set to the login name of the target user when the
 -i option is specified, when the set_logname
 option is enabled in sudoers, or when the
 env_reset option is enabled in sudoers (unless
 LOGNAME is present in the env_keep list).

 PATH May be overridden by the security policy.

 SHELL Used to determine shell to run with -s option.

 SUDO_ASKPASS Specifies the path to a helper program used to
 read the password if no terminal is available or
 if the -A option is specified.

 SUDO_COMMAND Set to the command run by sudo, including any
 args. The args are truncated at 4096 characters
 to prevent a potential execution error.

 SUDO_EDITOR Default editor to use in -e (sudoedit) mode.

 SUDO_GID Set to the group-ID of the user who invoked sudo.

 SUDO_HOME Set to the home directory of the user who invoked
 sudo.

 SUDO_PROMPT Used as the default password prompt unless the -p
 option was specified.

 SUDO_PS1 If set, PS1 will be set to its value for the
 program being run.

 SUDO_TTY Set to the terminal device of the user who
 invoked sudo, if one is present.

 SUDO_UID Set to the user-ID of the user who invoked sudo.

 SUDO_USER Set to the login name of the user who invoked
 sudo.

 USER Set to the same value as LOGNAME, described
 above.

 VISUAL Default editor to use in -e (sudoedit) mode if
 SUDO_EDITOR is not set.

## sudo / FILES top

/etc/sudo.conf sudo, front-end configuration

## sudo / EXAMPLES top

The following examples assume a properly configured security
 policy.

 To get a file listing of an unreadable directory:

 $ sudo ls /usr/local/protected

 To list the home directory of user yaz on a machine where the file
 system holding ~yaz is not exported as root:

 $ sudo -u yaz ls ~yaz

 To edit the index.html file as user www:

 $ sudoedit -u www ~www/htdocs/index.html

 To view system logs only accessible to root and users in the adm
 group:

 $ sudo -g adm more /var/log/syslog

 To run an editor as jim with a different primary group:

 $ sudoedit -u jim -g audio ~jim/sound.txt

 To shut down a machine:

 $ sudo shutdown -r +15 "quick reboot"

 To make a usage listing of the directories in the /home partition.
 The commands are run in a sub-shell to allow the ‘cd’ command and
 file redirection to work.

 $ sudo sh -c "cd /home ; du -s * | sort -rn > USAGE"

## sudo / DIAGNOSTICS top

Error messages produced by sudo, include:

 editing files in a writable directory is not permitted
 By default, sudoedit does not permit editing a file when any
 of the parent directories are writable by the invoking user.
 This avoids a race condition that could allow the user to
 overwrite an arbitrary file. See the sudoedit_checkdir option
 in sudoers(5) for more information.

 editing symbolic links is not permitted
 By default, sudoedit does not follow symbolic links when
 opening files. See the sudoedit_follow option in sudoers(5)
 for more information.

 effective uid is not 0, is sudo installed setuid root?
 sudo, was not run with root privileges. The sudo, binary must
 be owned by the root user and have the set-user-ID bit set.
 Also, it must not be located on a file system mounted with the
 ‘nosuid’ option or on an NFS file system that maps uid 0 to an
 unprivileged uid.

 effective uid is not 0, is sudo on a file system with the 'nosuid'
 option set or an NFS file system without root privileges?
 sudo, was not run with root privileges. The sudo, binary has
 the proper owner and permissions but it still did not run with
 root privileges. The most common reason for this is that the
 file system the sudo, binary is located on is mounted with the
 ‘nosuid’ option or it is an NFS file system that maps uid 0 to
 an unprivileged uid.

 fatal error, unable to load plugins
 An error occurred while loading or initializing the plugins
 specified in sudo.conf(5).

 invalid environment variable name
 One or more environment variable names specified via the -E
 option contained an equal sign (‘=’). The arguments to the -E
 option should be environment variable names without an
 associated value.

 no password was provided
 When sudo, tried to read the password, it did not receive any
 characters. This may happen if no terminal is available (or
 the -S option is specified) and the standard input has been
 redirected from /dev/null.

 a terminal is required to read the password
 sudo, needs to read the password but there is no mechanism
 available for it to do so. Remote commands run via ssh(1) do
 not have a terminal available by default; passing the -t
 option to ssh(1) will cause it to allocate a terminal which
 should allow sudo, to read the password. To allow sudo, to
 run local commands without a terminal, the -S option can be
 used to read a password from the standard input, or an askpass
 helper can be configured via either the sudo.conf(5) file or
 by setting the SUDO_ASKPASS environment variable.

 no writable temporary directory found
 sudoedit was unable to find a usable temporary directory in
 which to store its intermediate files.

 The “no new privileges” flag is set, which prevents sudo from
 running as root.
 sudo, was run by a process that has the Linux “no new
 privileges” flag is set. This causes the set-user-ID bit to
 be ignored when running an executable, which will prevent
 sudo, from functioning. The most likely cause for this is
 running sudo, within a container that sets this flag. Check
 the documentation to see if it is possible to configure the
 container such that the flag is not set.

 sudo must be owned by uid 0 and have the setuid bit set
 sudo, was not run with root privileges. The sudo, binary does
 not have the correct owner or permissions. It must be owned
 by the root user and have the set-user-ID bit set.

 sudoedit is not supported on this platform
 It is only possible to run sudoedit on systems that support
 setting the effective user-ID.

 timed out reading password
 The user did not enter a password before the password timeout
 (5 minutes by default) expired.

 you do not exist in the passwd database
 Your user-ID does not appear in the system passwd database.

 you may not specify environment variables in edit mode
 It is only possible to specify environment variables when
 running a command. When editing a file, the editor is run
 with the user's environment unmodified.

## sudo / SEE ALSO top

su(1), stat(2), login_cap(3), passwd(5), sudo.conf(5),
 sudo_plugin(5), sudoers(5), sudoers_timestamp(5), sudoreplay(8),
 visudo(8)

## sudo / HISTORY top

See the HISTORY.md file in the sudo, distribution
 (https://www.sudo.ws/about/history/) for a brief history of sudo.

## sudo / AUTHORS top

Many people have worked on sudo, over the years; this version
 consists of code written primarily by:

 Todd C. Miller

 See the CONTRIBUTORS.md file in the sudo, distribution
 (https://www.sudo.ws/about/contributors/) for an exhaustive list
 of people who have contributed to sudo,.

## sudo / CAVEATS top

There is no easy way to prevent a user from gaining a root shell
 if that user is allowed to run arbitrary commands via sudo,.
 Also, many programs (such as editors) allow the user to run
 commands via shell escapes, thus avoiding sudo's checks. However,
 on most systems it is possible to prevent shell escapes with the
 sudoers(5) plugin's noexec functionality.

 It is not meaningful to run the ‘cd’ command directly via sudo,
 e.g.,

 $ sudo cd /usr/local/protected

 since when the command exits the parent process (your shell) will
 still be the same. The -D option can be used to run a command in
 a specific directory.

 Running shell scripts via sudo, can expose the same kernel bugs
 that make set-user-ID shell scripts unsafe on some operating
 systems (if your OS has a /dev/fd/ directory, set-user-ID shell
 scripts are generally safe).

## sudo / BUGS top

If you believe you have found a bug in sudo,, you can either file
 a bug report in the sudo bug database, https://bugzilla.sudo.ws/,
 or open an issue at https://github.com/sudo-project/sudo/issues.
 If you would prefer to use email, messages may be sent to the
 sudo-workers mailing list,
 https://www.sudo.ws/mailman/listinfo/sudo-workers (public) or
 <sudo@sudo.ws> (private).

 Please do not report security vulnerabilities through public
 GitHub issues, Bugzilla or mailing lists. Instead, report them
 via email to <Todd.Miller@sudo.ws>. You may encrypt your message
 with PGP if you would like, using the key found at
 https://www.sudo.ws/dist/PGPKEYS.

## sudo / SUPPORT top

Limited free support is available via the sudo-users mailing list,
 see https://www.sudo.ws/mailman/listinfo/sudo-users to subscribe
 or search the archives.

## sudo / DISCLAIMER top

sudo, is provided “AS IS” and any express or implied warranties,
 including, but not limited to, the implied warranties of
 merchantability and fitness for a particular purpose are
 disclaimed. See the LICENSE.md file distributed with sudo, or
 https://www.sudo.ws/about/license/ for complete details.

## sudo / COLOPHON top

This page is part of the sudo (execute a command as another user)
 project. Information about the project can be found at
 https://www.sudo.ws/. If you have a bug report for this manual
 page, see ⟨https://bugzilla.sudo.ws/⟩. This page was obtained
 from the project's upstream Git repository
 ⟨https://github.com/sudo-project/sudo⟩ on 2026-08-04. (At that
 time, the date of the most recent commit that was found in the
 repository was 2026-07-19.) If you discover any rendering
 problems in this HTML version of the page, or you believe there is
 a better or more up-to-date source for the page, or you have
 corrections or improvements to the information in this COLOPHON
 (which is not part of the original manual page), send a mail to
 man-pages@man7.org

Sudo 1.9.18 June 7, 2025 SUDO(8)

Pages that refer to this page:
 homectl(1),
 importctl(1),
 journalctl(1),
 localectl(1),
 loginctl(1),
 machinectl(1),
 portablectl(1),
 run0(1),
 setpriv(1),
 storagectl(1),
 systemctl(1),
 systemd(1),
 systemd-analyze(1),
 systemd-inhibit(1),
 systemd-nspawn(1),
 systemd-vmspawn(1),
 timedatectl(1),
 updatectl(1),
 userdbctl(1),
 nsswitch.conf(5),
 credentials(7),
 systemd-tmpfiles(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.

## ssh / Overview

ssh(1) - Linux manual page

 man7.org > Linux > man-pages

Linux/UNIX system programming training

ssh(1) — Linux manual page

NAME | SYNOPSIS | DESCRIPTION | AUTHENTICATION | ESCAPE CHARACTERS | TCP FORWARDING | X11 FORWARDING | VERIFYING HOST KEYS | SSH-BASED VIRTUAL PRIVATE NETWORKS | ENVIRONMENT | FILES | EXIT STATUS | SEE ALSO | STANDARDS | AUTHORS | COLOPHON

SSH(1) General Commands Manual SSH(1)

## ssh / NAME top

ssh — OpenSSH remote login client

## ssh / SYNOPSIS top

ssh [-46AaCfGgKkMNnqsTtVvXxYy] [-B bind_interface] [-b
 bind_address] [-c cipher_spec] [-D [bind_address:]port] [-E
 log_file] [-e escape_char] [-F configfile] [-I pkcs11] [-i
 identity_file] [-J destination] [-L address] [-l login_name] [-m
 mac_spec] [-O ctl_cmd] [-o option] [-P tag] [-p port] [-R address]
 [-S ctl_path] [-W host:port] [-w local_tun[:remote_tun]]
 destination [command [argument ...]] ssh [-Q query_option]

## ssh / DESCRIPTION top

ssh (SSH client) is a program for logging into a remote machine
 and for executing commands on a remote machine. It is intended to
 provide secure encrypted communications between two untrusted
 hosts over an insecure network. X11 connections, arbitrary TCP
 ports and Unix-domain sockets can also be forwarded over the
 secure channel.

 ssh connects and logs into the specified destination, which may be
 specified as either [user@]hostname or a URI of the form
 ssh://[user@]hostname[:port]. The user must prove their identity
 to the remote machine using one of several methods (see below).

 If a command is specified, it will be executed on the remote host
 instead of a login shell. A complete command line may be
 specified as command, or it may have additional arguments. If
 supplied, the arguments will be appended to the command, separated
 by spaces, before it is sent to the server to be executed.

 The options are as follows:

 -4 Forces ssh to use IPv4 addresses only.

 -6 Forces ssh to use IPv6 addresses only.

 -A Enables forwarding of connections from an authentication
 agent such as ssh-agent(1). This can also be specified on
 a per-host basis in a configuration file.

 Agent forwarding should be enabled with caution. Users
 with the ability to bypass file permissions on the remote
 host (for the agent's Unix-domain socket) can access the
 local agent through the forwarded connection. An attacker
 cannot obtain key material from the agent, however they
 can perform operations on the keys that enable them to
 authenticate using the identities loaded into the agent.
 A safer alternative may be to use a jump host (see -J).

 -a Disables forwarding of the authentication agent
 connection.

 -B bind_interface
 Bind to the address of bind_interface before attempting to
 connect to the destination host. This is only useful on
 systems with more than one address.

 -b bind_address
 Use bind_address on the local machine as the source
 address of the connection. Only useful on systems with
 more than one address.

 -C Requests compression of all data (including stdin, stdout,
 stderr, and data for forwarded X11, TCP and Unix-domain
 connections). The compression algorithm is the same used
 by gzip(1). Compression is desirable on modem lines and
 other slow connections, but will only slow down things on
 fast networks. The default value can be set on a host-by-
 host basis in the configuration files; see the Compression
 option in ssh_config(5).

 -c cipher_spec
 Selects the cipher specification for encrypting the
 session. cipher_spec is a comma-separated list of ciphers
 listed in order of preference. See the Ciphers keyword in
 ssh_config(5) for more information.

 -D [bind_address:]port
 Specifies a local “dynamic” application-level port
 forwarding. This works by allocating a socket to listen
 to port on the local side, optionally bound to the
 specified bind_address. Whenever a connection is made to
 this port, the connection is forwarded over the secure
 channel, and the application protocol is then used to
 determine where to connect to from the remote machine.
 Currently the SOCKS4 and SOCKS5 protocols are supported,
 and ssh will act as a SOCKS server. Only root can forward
 privileged ports. Dynamic port forwardings can also be
 specified in the configuration file.

 IPv6 addresses can be specified by enclosing the address
 in square brackets. Only the superuser can forward
 privileged ports. By default, the local port is bound in
 accordance with the GatewayPorts setting. However, an
 explicit bind_address may be used to bind the connection
 to a specific address. The bind_address of “localhost”
 indicates that the listening port be bound for local use
 only, while an empty address or ‘*’ indicates that the
 port should be available from all interfaces.

 -E log_file
 Append debug logs to log_file instead of standard error.

 -e escape_char
 Sets the escape character for sessions with a pty
 (default: ‘~’). The escape character is only recognized
 at the beginning of a line. The escape character followed
 by a dot (‘.’) closes the connection; followed by control-
 Z suspends the connection; and followed by itself sends
 the escape character once. Setting the character to
 “none” disables any escapes and makes the session fully
 transparent.

 -F configfile
 Specifies an alternative per-user configuration file. If
 a configuration file is given on the command line, the
 system-wide configuration file (/etc/ssh/ssh_config) will
 be ignored. The default for the per-user configuration
 file is ~/.ssh/config. If set to “none”, no configuration
 files will be read.

 -f Requests ssh to go to background just before command
 execution. This is useful if ssh is going to ask for
 passwords or passphrases, but the user wants it in the
 background. This implies -n. The recommended way to
 start X11 programs at a remote site is with something like
 ssh -f host xterm.

 If the ExitOnForwardFailure configuration option is set to
 “yes”, then a client started with -f will wait for all
 remote port forwards to be successfully established before
 placing itself in the background. Refer to the
 description of ForkAfterAuthentication in ssh_config(5)
 for details.

 -G Causes ssh to print its configuration after evaluating
 Host and Match blocks and exit.

 -g Allows remote hosts to connect to local forwarded ports.
 If used on a multiplexed connection, then this option must
 be specified on the master process.

 -I pkcs11
 Specify the PKCS#11 shared library ssh should use to
 communicate with a PKCS#11 token providing keys for user
 authentication.

 -i identity_file
 Selects a file from which the identity (private key) for
 public key authentication is read. You can also specify a
 public key file to use the corresponding private key that
 is loaded in ssh-agent(1) when the private key file is not
 present locally. The default is ~/.ssh/id_rsa,
 ~/.ssh/id_ecdsa, ~/.ssh/id_ecdsa_sk, ~/.ssh/id_ed25519 and
 ~/.ssh/id_ed25519_sk. Identity files may also be
 specified on a per-host basis in the configuration file.
 It is possible to have multiple -i options (and multiple
 identities specified in configuration files). If no
 certificates have been explicitly specified by the
 CertificateFile directive, ssh will also try to load
 certificate information from the filename obtained by
 appending -cert.pub to identity filenames.

 -J destination
 Connect to the target host by first making an ssh
 connection to the jump host described by destination and
 then establishing a TCP forwarding to the ultimate
 destination from there. Multiple jump hops may be
 specified separated by comma characters. IPv6 addresses
 can be specified by enclosing the address in square
 brackets. This is a shortcut to specify a ProxyJump
 configuration directive. Note that configuration
 directives supplied on the command-line generally apply to
 the destination host and not any specified jump hosts.
 Use ~/.ssh/config to specify configuration for jump hosts.

 -K Enables GSSAPI-based authentication and forwarding
 (delegation) of GSSAPI credentials to the server.

 -k Disables forwarding (delegation) of GSSAPI credentials to
 the server.

 -L [bind_address:]port:host:hostport
 -L [bind_address:]port:remote_socket
 -L local_socket:host:hostport
 -L local_socket:remote_socket
 Specifies that connections to the given TCP port or Unix
 socket on the local (client) host are to be forwarded to
 the given host and port, or Unix socket, on the remote
 side. This works by allocating a socket to listen to
 either a TCP port on the local side, optionally bound to
 the specified bind_address, or to a Unix socket. Whenever
 a connection is made to the local port or socket, the
 connection is forwarded over the secure channel, and a
 connection is made to either host port hostport, or the
 Unix socket remote_socket, from the remote machine.

 Port forwardings can also be specified in the
 configuration file. Only the superuser can forward
 privileged ports. IPv6 addresses can be specified by
 enclosing the address in square brackets.

 By default, the local port is bound in accordance with the
 GatewayPorts setting. However, an explicit bind_address
 may be used to bind the connection to a specific address.
 The bind_address of “localhost” indicates that the
 listening port be bound for local use only, while an empty
 address or ‘*’ indicates that the port should be available
 from all interfaces.

 -l login_name
 Specifies the user to log in as on the remote machine.
 This also may be specified on a per-host basis in the
 configuration file.

 -M Places the ssh client into “master” mode for connection
 sharing. Multiple -M options places ssh into “master”
 mode but with confirmation required using ssh-askpass(1)
 before each operation that changes the multiplexing state
 (e.g. opening a new session). Refer to the description of
 ControlMaster in ssh_config(5) for details.

 -m mac_spec
 A comma-separated list of MAC (message authentication
 code) algorithms, specified in order of preference. See
 the MACs keyword in ssh_config(5) for more information.

 -N Do not execute a remote command. This is useful for just
 forwarding ports. Refer to the description of SessionType
 in ssh_config(5) for details.

 -n Redirects stdin from /dev/null (actually, prevents reading
 from stdin). This must be used when ssh is run in the
 background. A common trick is to use this to run X11
 programs on a remote machine. For example, ssh -n
 shadows.cs.hut.fi emacs & will start an emacs on
 shadows.cs.hut.fi, and the X11 connection will be
 automatically forwarded over an encrypted channel. The
 ssh program will be put in the background. (This does not
 work if ssh needs to ask for a password or passphrase; see
 also the -f option.) Refer to the description of
 StdinNull in ssh_config(5) for details.

 -O ctl_cmd
 Control an active connection multiplexing master process.
 When the -O option is specified, the ctl_cmd argument is
 interpreted and passed to the master process. Valid
 commands are: “check” (check that the master process is
 running), “forward” (request forwardings without command
 execution), “cancel” (cancel forwardings), “proxy”
 (connect to a running multiplexing master in proxy mode),
 “exit” (request the master to exit), and “stop” (request
 the master to stop accepting further multiplexing
 requests).

 -o option
 Can be used to give options in the format used in the
 configuration file. This is useful for specifying options
 for which there is no separate command-line flag. For
 full details of the options listed below, and their
 possible values, see ssh_config(5).

 AddKeysToAgent
 AddressFamily
 BatchMode
 BindAddress
 CanonicalDomains
 CanonicalizeFallbackLocal
 CanonicalizeHostname
 CanonicalizeMaxDots
 CanonicalizePermittedCNAMEs
 CASignatureAlgorithms
 CertificateFile
 CheckHostIP
 Ciphers
 ClearAllForwardings
 Compression
 ConnectionAttempts
 ConnectTimeout
 ControlMaster
 ControlPath
 ControlPersist
 DynamicForward
 EnableEscapeCommandline
 EscapeChar
 ExitOnForwardFailure
 FingerprintHash
 ForkAfterAuthentication
 ForwardAgent
 ForwardX11
 ForwardX11Timeout
 ForwardX11Trusted
 GatewayPorts
 GlobalKnownHostsFile
 GSSAPIAuthentication
 GSSAPIDelegateCredentials
 HashKnownHosts
 Host
 HostbasedAcceptedAlgorithms
 HostbasedAuthentication
 HostKeyAlgorithms
 HostKeyAlias
 Hostname
 IdentitiesOnly
 IdentityAgent
 IdentityFile
 IPQoS
 KbdInteractiveAuthentication
 KbdInteractiveDevices
 KexAlgorithms
 KnownHostsCommand
 LocalCommand
 LocalForward
 LogLevel
 MACs
 Match
 NoHostAuthenticationForLocalhost
 NumberOfPasswordPrompts
 PasswordAuthentication
 PermitLocalCommand
 PermitRemoteOpen
 PKCS11Provider
 Port
 PreferredAuthentications
 ProxyCommand
 ProxyJump
 ProxyUseFdpass
 PubkeyAcceptedAlgorithms
 PubkeyAuthentication
 RekeyLimit
 RemoteCommand
 RemoteForward
 RequestTTY
 RequiredRSASize
 SendEnv
 ServerAliveInterval
 ServerAliveCountMax
 SessionType
 SetEnv
 StdinNull
 StreamLocalBindMask
 StreamLocalBindUnlink
 StrictHostKeyChecking
 TCPKeepAlive
 Tunnel
 TunnelDevice
 UpdateHostKeys
 User
 UserKnownHostsFile
 VerifyHostKeyDNS
 VisualHostKey
 XAuthLocation

 -P tag Specify a tag name that may be used to select
 configuration in ssh_config(5). Refer to the Tag and
 Match keywords in ssh_config(5) for more information.
 -p port
 Port to connect to on the remote host. This can be
 specified on a per-host basis in the configuration file.

 -Q query_option
 Queries for the algorithms supported by one of the
 following features: cipher (supported symmetric ciphers),
 cipher-auth (supported symmetric ciphers that support
 authenticated encryption), help (supported query terms for
 use with the -Q flag), mac (supported message integrity
 codes), kex (key exchange algorithms), key (key types),
 key-ca-sign (valid CA signature algorithms for
 certificates), key-cert (certificate key types), key-plain
 (non-certificate key types), key-sig (all key types and
 signature algorithms), protocol-version (supported SSH
 protocol versions), and sig (supported signature
 algorithms). Alternatively, any keyword from
 ssh_config(5) or sshd_config(5) that takes an algorithm
 list may be used as an alias for the corresponding
 query_option.

 -q Quiet mode. Causes most warning and diagnostic messages
 to be suppressed.

 -R [bind_address:]port:host:hostport
 -R [bind_address:]port:local_socket
 -R remote_socket:host:hostport
 -R remote_socket:local_socket
 -R [bind_address:]port
 Specifies that connections to the given TCP port or Unix
 socket on the remote (server) host are to be forwarded to
 the local side.

 This works by allocating a socket to listen to either a
 TCP port or to a Unix socket on the remote side. Whenever
 a connection is made to this port or Unix socket, the
 connection is forwarded over the secure channel, and a
 connection is made from the local machine to either an
 explicit destination specified by host port hostport, or
 local_socket, or, if no explicit destination was
 specified, ssh will act as a SOCKS 4/5 proxy and forward
 connections to the destinations requested by the remote
 SOCKS client.

 Port forwardings can also be specified in the
 configuration file. Privileged ports can be forwarded
 only when logging in as root on the remote machine. IPv6
 addresses can be specified by enclosing the address in
 square brackets.

 By default, TCP listening sockets on the server will be
 bound to the loopback interface only. This may be
 overridden by specifying a bind_address. An empty
 bind_address, or the address ‘*’, indicates that the
 remote socket should listen on all interfaces. Specifying
 a remote bind_address will only succeed if the server's
 GatewayPorts option is enabled (see sshd_config(5)).

 If the port argument is ‘0’, the listen port will be
 dynamically allocated on the server and reported to the
 client at run time. When used together with -O forward,
 the allocated port will be printed to the standard output.

 -S ctl_path
 Specifies the location of a control socket for connection
 sharing, or the string “none” to disable connection
 sharing. Refer to the description of ControlPath and
 ControlMaster in ssh_config(5) for details.

 -s May be used to request invocation of a subsystem on the
 remote system. Subsystems facilitate the use of SSH as a
 secure transport for other applications (e.g. sftp(1)).
 The subsystem is specified as the remote command. Refer
 to the description of SessionType in ssh_config(5) for
 details.

 -T Disable pseudo-terminal allocation.

 -t Force pseudo-terminal allocation. This can be used to
 execute arbitrary screen-based programs on a remote
 machine, which can be very useful, e.g. when implementing
 menu services. Multiple -t options force tty allocation,
 even if ssh has no local tty.

 -V Display the version number and exit.

 -v Verbose mode. Causes ssh to print debugging messages
 about its progress. This is helpful in debugging
 connection, authentication, and configuration problems.
 Multiple -v options increase the verbosity. The maximum
 is 3.

 -W host:port
 Requests that standard input and output on the client be
 forwarded to host on port over the secure channel.
 Implies -N, -T, ExitOnForwardFailure and
 ClearAllForwardings, though these can be overridden in the
 configuration file or using -o command line options.

 -w local_tun[:remote_tun]
 Requests tunnel device forwarding with the specified
 tun(4) devices between the client (local_tun) and the
 server (remote_tun).

 The devices may be specified by numerical ID or the
 keyword “any”, which uses the next available tunnel
 device. If remote_tun is not specified, it defaults to
 “any”. See also the Tunnel and TunnelDevice directives in
 ssh_config(5).

 If the Tunnel directive is unset, it will be set to the
 default tunnel mode, which is “point-to-point”. If a
 different Tunnel forwarding mode it desired, then it
 should be specified before -w.

 -X Enables X11 forwarding. This can also be specified on a
 per-host basis in a configuration file.

 X11 forwarding should be enabled with caution. Users with
 the ability to bypass file permissions on the remote host
 (for the user's X authorization database) can access the
 local X11 display through the forwarded connection. An
 attacker may then be able to perform activities such as
 keystroke monitoring.

 For this reason, X11 forwarding is subjected to X11
 SECURITY extension restrictions by default. Refer to the
 ssh -Y option and the ForwardX11Trusted directive in
 ssh_config(5) for more information.

 -x Disables X11 forwarding.

 -Y Enables trusted X11 forwarding. Trusted X11 forwardings
 are not subjected to the X11 SECURITY extension controls.

 -y Send log information using the syslog(3) system module.
 By default this information is sent to stderr.

 ssh may additionally obtain configuration data from a per-user
 configuration file and a system-wide configuration file. The file
 format and configuration options are described in ssh_config(5).

## ssh / AUTHENTICATION top

The OpenSSH SSH client supports SSH protocol 2.

 The methods available for authentication are: GSSAPI-based
 authentication, host-based authentication, public key
 authentication, keyboard-interactive authentication, and password
 authentication. Authentication methods are tried in the order
 specified above, though PreferredAuthentications can be used to
 change the default order.

 Host-based authentication works as follows: If the machine the
 user logs in from is listed in /etc/hosts.equiv or
 /etc/shosts.equiv on the remote machine, the user is non-root and
 the user names are the same on both sides, or if the files
 ~/.rhosts or ~/.shosts exist in the user's home directory on the
 remote machine and contain a line containing the name of the
 client machine and the name of the user on that machine, the user
 is considered for login. Additionally, the server must be able to
 verify the client's host key (see the description of
 /etc/ssh/ssh_known_hosts and ~/.ssh/known_hosts, below) for login
 to be permitted. This authentication method closes security holes
 due to IP spoofing, DNS spoofing, and routing spoofing. [Note to
 the administrator: /etc/hosts.equiv, ~/.rhosts, and the rlogin/rsh
 protocol in general, are inherently insecure and should be
 disabled if security is desired.]

 Public key authentication works as follows: The scheme is based on
 public-key cryptography, using cryptosystems where encryption and
 decryption are done using separate keys, and it is unfeasible to
 derive the decryption key from the encryption key. The idea is
 that each user creates a public/private key pair for
 authentication purposes. The server knows the public key, and
 only the user knows the private key. ssh implements public key
 authentication protocol automatically, using one of the ECDSA,
 Ed25519 or RSA algorithms.

 The file ~/.ssh/authorized_keys lists the public keys that are
 permitted for logging in. When the user logs in, the ssh program
 tells the server which key pair it would like to use for
 authentication. The client proves that it has access to the
 private key and the server checks that the corresponding public
 key is authorized to accept the account.

 The server may inform the client of errors that prevented public
 key authentication from succeeding after authentication completes
 using a different method. These may be viewed by increasing the
 LogLevel to DEBUG or higher (e.g. by using the -v flag).

 The user creates their key pair by running ssh-keygen(1). This
 stores the private key in ~/.ssh/id_ecdsa (ECDSA),
 ~/.ssh/id_ecdsa_sk (authenticator-hosted ECDSA), ~/.ssh/id_ed25519
 (Ed25519), ~/.ssh/id_ed25519_sk (authenticator-hosted Ed25519), or
 ~/.ssh/id_rsa (RSA) and stores the public key in
 ~/.ssh/id_ecdsa.pub (ECDSA), ~/.ssh/id_ecdsa_sk.pub
 (authenticator-hosted ECDSA), ~/.ssh/id_ed25519.pub (Ed25519),
 ~/.ssh/id_ed25519_sk.pub (authenticator-hosted Ed25519), or
 ~/.ssh/id_rsa.pub (RSA) in the user's home directory. The user
 should then copy the public key to ~/.ssh/authorized_keys in their
 home directory on the remote machine. The authorized_keys file
 corresponds to the conventional ~/.rhosts file, and has one key
 per line, though the lines can be very long. After this, the user
 can log in without giving the password.

 A variation on public key authentication is available in the form
 of certificate authentication: instead of a set of public/private
 keys, signed certificates are used. This has the advantage that a
 single trusted certification authority can be used in place of
 many public/private keys. See the CERTIFICATES section of
 ssh-keygen(1) for more information.

 The most convenient way to use public key or certificate
 authentication may be with an authentication agent. See
 ssh-agent(1) and (optionally) the AddKeysToAgent directive in
 ssh_config(5) for more information.

 Keyboard-interactive authentication works as follows: The server
 sends an arbitrary "challenge" text and prompts for a response,
 possibly multiple times. Examples of keyboard-interactive
 authentication include BSD Authentication (see login.conf(5)) and
 PAM (some non-OpenBSD systems).

 Finally, if other authentication methods fail, ssh prompts the
 user for a password. The password is sent to the remote host for
 checking; however, since all communications are encrypted, the
 password cannot be seen by someone listening on the network.

 ssh automatically maintains and checks a database containing
 identification for all hosts it has ever been used with. Host
 keys are stored in ~/.ssh/known_hosts in the user's home
 directory. Additionally, the file /etc/ssh/ssh_known_hosts is
 automatically checked for known hosts. Any new hosts are
 automatically added to the user's file. If a host's
 identification ever changes, ssh warns about this and disables
 password authentication to prevent server spoofing or man-in-the-
 middle attacks, which could otherwise be used to circumvent the
 encryption. The StrictHostKeyChecking option can be used to
 control logins to machines whose host key is not known or has
 changed.

 When the user's identity has been accepted by the server, the
 server either executes the given command in a non-interactive
 session or, if no command has been specified, logs into the
 machine and gives the user a normal shell as an interactive
 session. All communication with the remote command or shell will
 be automatically encrypted.

 If an interactive session is requested, ssh by default will only
 request a pseudo-terminal (pty) for interactive sessions when the
 client has one. The flags -T and -t can be used to override this
 behaviour.

 If a pseudo-terminal has been allocated, the user may use the
 escape characters noted below.

 If no pseudo-terminal has been allocated, the session is
 transparent and can be used to reliably transfer binary data. On
 most systems, setting the escape character to “none” will also
 make the session transparent even if a tty is used.

 The session terminates when the command or shell on the remote
 machine exits and all X11 and TCP connections have been closed.

## ssh / ESCAPE CHARACTERS top

When a pseudo-terminal has been requested, ssh supports a number
 of functions through the use of an escape character.

 A single tilde character can be sent as ~~ or by following the
 tilde by a character other than those described below. The escape
 character must always follow a newline to be interpreted as
 special. The escape character can be changed in configuration
 files using the EscapeChar configuration directive or on the
 command line by the -e option.

 The supported escapes (assuming the default ‘~’) are:

 ~. Disconnect.

 ~^Z Background ssh.

 ~# List forwarded connections.

 ~& Background ssh at logout when waiting for forwarded
 connection / X11 sessions to terminate.

 ~? Display a list of escape characters.

 ~B Send a BREAK to the remote system (only useful if the peer
 supports it).

 ~C Open command line. Currently this allows the addition of
 port forwardings using the -L, -R and -D options (see
 above). It also allows the cancellation of existing port-
 forwardings with -KL[bind_address:]port for local,
 -KR[bind_address:]port for remote and
 -KD[bind_address:]port for dynamic port-forwardings.
 !command allows the user to execute a local command if the
 PermitLocalCommand option is enabled in ssh_config(5).
 Basic help is available, using the -h option.

 ~R Request rekeying of the connection (only useful if the
 peer supports it).

 ~V Decrease the verbosity (LogLevel) when errors are being
 written to stderr.

 ~v Increase the verbosity (LogLevel) when errors are being
 written to stderr.

## ssh / TCP FORWARDING top

Forwarding of arbitrary TCP connections over a secure channel can
 be specified either on the command line or in a configuration
 file. One possible application of TCP forwarding is a secure
 connection to a mail server; another is going through firewalls.

 In the example below, we look at encrypting communication for an
 IRC client, even though the IRC server it connects to does not
 directly support encrypted communication. This works as follows:
 the user connects to the remote host using ssh, specifying the
 ports to be used to forward the connection. After that it is
 possible to start the program locally, and ssh will encrypt and
 forward the connection to the remote server.

 The following example tunnels an IRC session from the client to an
 IRC server at “server.example.com”, joining channel “#users”,
 nickname “pinky”, using the standard IRC port, 6667:

 $ ssh -f -L 6667:localhost:6667 server.example.com sleep 10
 $ irc -c '#users' pinky IRC/127.0.0.1

 The -f option backgrounds ssh and the remote command “sleep 10” is
 specified to allow an amount of time (10 seconds, in the example)
 to start the program which is going to use the tunnel. If no
 connections are made within the time specified, ssh will exit.

## ssh / X11 FORWARDING top

If the ForwardX11 variable is set to “yes” (or see the description
 of the -X, -x, and -Y options above) and the user is using X11
 (the DISPLAY environment variable is set), the connection to the
 X11 display is automatically forwarded to the remote side in such
 a way that any X11 programs started from the shell (or command)
 will go through the encrypted channel, and the connection to the
 real X server will be made from the local machine. The user
 should not manually set DISPLAY. Forwarding of X11 connections
 can be configured on the command line or in configuration files.

 The DISPLAY value set by ssh will point to the server machine, but
 with a display number greater than zero. This is normal, and
 happens because ssh creates a “proxy” X server on the server
 machine for forwarding the connections over the encrypted channel.

 ssh will also automatically set up Xauthority data on the server
 machine. For this purpose, it will generate a random
 authorization cookie, store it in Xauthority on the server, and
 verify that any forwarded connections carry this cookie and
 replace it by the real cookie when the connection is opened. The
 real authentication cookie is never sent to the server machine
 (and no cookies are sent in the plain).

 If the ForwardAgent variable is set to “yes” (or see the
 description of the -A and -a options above) and the user is using
 an authentication agent, the connection to the agent is
 automatically forwarded to the remote side.

## ssh / VERIFYING HOST KEYS top

When connecting to a server for the first time, a fingerprint of
 the server's public key is presented to the user (unless the
 option StrictHostKeyChecking has been disabled). Fingerprints can
 be determined using ssh-keygen(1):

 $ ssh-keygen -l -f /etc/ssh/ssh_host_rsa_key

 If the fingerprint is already known, it can be matched and the key
 can be accepted or rejected. If only legacy (MD5) fingerprints
 for the server are available, the ssh-keygen(1) -E option may be
 used to downgrade the fingerprint algorithm to match.

 Because of the difficulty of comparing host keys just by looking
 at fingerprint strings, there is also support to compare host keys
 visually, using random art. By setting the VisualHostKey option
 to “yes”, a small ASCII graphic gets displayed on every login to a
 server, no matter if the session itself is interactive or not. By
 learning the pattern a known server produces, a user can easily
 find out that the host key has changed when a completely different
 pattern is displayed. Because these patterns are not unambiguous
 however, a pattern that looks similar to the pattern remembered
 only gives a good probability that the host key is the same, not
 guaranteed proof.

 To get a listing of the fingerprints along with their random art
 for all known hosts, the following command line can be used:

 $ ssh-keygen -lv -f ~/.ssh/known_hosts

 If the fingerprint is unknown, an alternative method of
 verification is available: SSH fingerprints verified by DNS. An
 additional resource record (RR), SSHFP, is added to a zonefile and
 the connecting client is able to match the fingerprint with that
 of the key presented.

 In this example, we are connecting a client to a server,
 “host.example.com”. The SSHFP resource records should first be
 added to the zonefile for host.example.com:

 $ ssh-keygen -r host.example.com.

 The output lines will have to be added to the zonefile. To check
 that the zone is answering fingerprint queries:

 $ dig -t SSHFP host.example.com

 Finally the client connects:

 $ ssh -o "VerifyHostKeyDNS ask" host.example.com
 [...]
 Matching host key fingerprint found in DNS.
 Are you sure you want to continue connecting (yes/no)?

 See the VerifyHostKeyDNS option in ssh_config(5) for more
 information.

## ssh / SSH-BASED VIRTUAL PRIVATE NETWORKS top

ssh contains support for Virtual Private Network (VPN) tunnelling
 using the tun(4) network pseudo-device, allowing two networks to
 be joined securely. The sshd_config(5) configuration option
 PermitTunnel controls whether the server supports this, and at
 what level (layer 2 or 3 traffic).

 The following example would connect client network 10.0.50.0/24
 with remote network 10.0.99.0/24 using a point-to-point connection
 from 10.1.1.1 to 10.1.1.2, provided that the SSH server running on
 the gateway to the remote network, at 192.168.1.15, allows it.

 On the client:

 # ssh -f -w 0:1 192.168.1.15 true
 # ifconfig tun0 10.1.1.1 10.1.1.2 netmask 255.255.255.252
 # route add 10.0.99.0/24 10.1.1.2

 On the server:

 # ifconfig tun1 10.1.1.2 10.1.1.1 netmask 255.255.255.252
 # route add 10.0.50.0/24 10.1.1.1

 Client access may be more finely tuned via the
 /root/.ssh/authorized_keys file (see below) and the
 PermitRootLogin server option. The following entry would permit
 connections on tun(4) device 1 from user “jane” and on tun device
 2 from user “john”, if PermitRootLogin is set to
 “forced-commands-only”:

 tunnel="1",command="sh /etc/netstart tun1" ssh-rsa ... jane
 tunnel="2",command="sh /etc/netstart tun2" ssh-rsa ... john

 Since an SSH-based setup entails a fair amount of overhead, it may
 be more suited to temporary setups, such as for wireless VPNs.
 More permanent VPNs are better provided by tools such as
 ipsecctl(8) and isakmpd(8).

## ssh / ENVIRONMENT top

ssh will normally set the following environment variables:

 DISPLAY The DISPLAY variable indicates the location
 of the X11 server. It is automatically set
 by ssh to point to a value of the form
 “hostname:n”, where “hostname” indicates the
 host where the shell runs, and ‘n’ is an
 integer ≥ 1. ssh uses this special value to
 forward X11 connections over the secure
 channel. The user should normally not set
 DISPLAY explicitly, as that will render the
 X11 connection insecure (and will require
 the user to manually copy any required
 authorization cookies).

 HOME Set to the path of the user's home
 directory.

 LOGNAME Synonym for USER; set for compatibility with
 systems that use this variable.

 MAIL Set to the path of the user's mailbox.

 PATH Set to the default PATH, as specified when
 compiling ssh.

 SSH_ASKPASS If ssh needs a passphrase, it will read the
 passphrase from the current terminal if it
 was run from a terminal. If ssh does not
 have a terminal associated with it but
 DISPLAY and SSH_ASKPASS are set, it will
 execute the program specified by SSH_ASKPASS
 and open an X11 window to read the
 passphrase. This is particularly useful
 when calling ssh from a .xsession or related
 script. (Note that on some machines it may
 be necessary to redirect the input from
 /dev/null to make this work.)

 SSH_ASKPASS_REQUIRE Allows further control over the use of an
 askpass program. If this variable is set to
 “never” then ssh will never attempt to use
 one. If it is set to “prefer”, then ssh
 will prefer to use the askpass program
 instead of the TTY when requesting
 passwords. Finally, if the variable is set
 to “force”, then the askpass program will be
 used for all passphrase input regardless of
 whether DISPLAY is set.

 SSH_AUTH_SOCK Identifies the path of a Unix-domain socket
 used to communicate with the agent.

 SSH_CONNECTION Identifies the client and server ends of the
 connection. The variable contains four
 space-separated values: client IP address,
 client port number, server IP address, and
 server port number.

 SSH_ORIGINAL_COMMAND This variable contains the original command
 line if a forced command is executed. It
 can be used to extract the original
 arguments.

 SSH_TTY This is set to the name of the tty (path to
 the device) associated with the current
 shell or command. If the current session
 has no tty, this variable is not set.

 SSH_TUNNEL Optionally set by sshd(8) to contain the
 interface names assigned if tunnel
 forwarding was requested by the client.

 SSH_USER_AUTH Optionally set by sshd(8), this variable may
 contain a pathname to a file that lists the
 authentication methods successfully used
 when the session was established, including
 any public keys that were used.

 TZ This variable is set to indicate the present
 time zone if it was set when the daemon was
 started (i.e. the daemon passes the value on
 to new connections).

 USER Set to the name of the user logging in.

 Additionally, ssh reads ~/.ssh/environment, and adds lines of the
 format “VARNAME=value” to the environment if the file exists and
 users are allowed to change their environment. For more
 information, see the PermitUserEnvironment option in
 sshd_config(5).

## ssh / FILES top

~/.rhosts
 This file is used for host-based authentication (see
 above). On some machines this file may need to be world-
 readable if the user's home directory is on an NFS
 partition, because sshd(8) reads it as root.
 Additionally, this file must be owned by the user, and
 must not have write permissions for anyone else. The
 recommended permission for most machines is read/write for
 the user, and not accessible by others.

 ~/.shosts
 This file is used in exactly the same way as .rhosts, but
 allows host-based authentication without permitting login
 with rlogin/rsh.

 ~/.ssh/
 This directory is the default location for all user-
 specific configuration and authentication information.
 There is no general requirement to keep the entire
 contents of this directory secret, but the recommended
 permissions are read/write/execute for the user, and not
 accessible by others.

 ~/.ssh/authorized_keys
 Lists the public keys (ECDSA, Ed25519, RSA) that can be
 used for logging in as this user. The format of this file
 is described in the sshd(8) manual page. This file is not
 highly sensitive, but the recommended permissions are
 read/write for the user, and not accessible by others.

 ~/.ssh/config
 This is the per-user configuration file. The file format
 and configuration options are described in ssh_config(5).
 Because of the potential for abuse, this file must have
 strict permissions: read/write for the user, and not
 writable by others.

 ~/.ssh/environment
 Contains additional definitions for environment variables;
 see “ENVIRONMENT”, above.

 ~/.ssh/id_ecdsa
 ~/.ssh/id_ecdsa_sk
 ~/.ssh/id_ed25519
 ~/.ssh/id_ed25519_sk
 ~/.ssh/id_rsa
 Contains the private key for authentication. These files
 contain sensitive data and should be readable by the user
 but not accessible by others (read/write/execute). ssh
 will simply ignore a private key file if it is accessible
 by others. It is possible to specify a passphrase when
 generating the key which will be used to encrypt the
 sensitive part of this file using AES-128.

 ~/.ssh/id_ecdsa.pub
 ~/.ssh/id_ecdsa_sk.pub
 ~/.ssh/id_ed25519.pub
 ~/.ssh/id_ed25519_sk.pub
 ~/.ssh/id_rsa.pub
 Contains the public key for authentication. These files
 are not sensitive and can (but need not) be readable by
 anyone.

 ~/.ssh/known_hosts
 Contains a list of host keys for all hosts the user has
 logged into that are not already in the systemwide list of
 known host keys. See sshd(8) for further details of the
 format of this file.

 ~/.ssh/rc
 Commands in this file are executed by ssh when the user
 logs in, just before the user's shell (or command) is
 started. See the sshd(8) manual page for more
 information.

 /etc/hosts.equiv
 This file is for host-based authentication (see above).
 It should only be writable by root.

 /etc/shosts.equiv
 This file is used in exactly the same way as hosts.equiv,
 but allows host-based authentication without permitting
 login with rlogin/rsh.

 /etc/ssh/ssh_config
 Systemwide configuration file. The file format and
 configuration options are described in ssh_config(5).

 /etc/ssh/ssh_host_ecdsa_key
 /etc/ssh/ssh_host_ed25519_key
 /etc/ssh/ssh_host_rsa_key
 These files contain the private parts of the host keys and
 are used for host-based authentication.

 /etc/ssh/ssh_known_hosts
 Systemwide list of known host keys. This file should be
 prepared by the system administrator to contain the public
 host keys of all machines in the organization. It should
 be world-readable. See sshd(8) for further details of the
 format of this file.

 /etc/ssh/sshrc
 Commands in this file are executed by ssh when the user
 logs in, just before the user's shell (or command) is
 started. See the sshd(8) manual page for more
 information.

## ssh / EXIT STATUS top

ssh exits with the exit status of the remote command or with 255
 if an error occurred.

## ssh / SEE ALSO top

scp(1), sftp(1), ssh-add(1), ssh-agent(1), ssh-keygen(1),
 ssh-keyscan(1), tun(4), ssh_config(5), ssh-keysign(8), sshd(8)

## ssh / STANDARDS top

S. Lehtinen and C. Lonvick, The Secure Shell (SSH) Protocol
 Assigned Numbers, RFC 4250, January 2006.

 T. Ylonen and C. Lonvick, The Secure Shell (SSH) Protocol
 Architecture, RFC 4251, January 2006.

 T. Ylonen and C. Lonvick, The Secure Shell (SSH) Authentication
 Protocol, RFC 4252, January 2006.

 T. Ylonen and C. Lonvick, The Secure Shell (SSH) Transport Layer
 Protocol, RFC 4253, January 2006.

 T. Ylonen and C. Lonvick, The Secure Shell (SSH) Connection
 Protocol, RFC 4254, January 2006.

 J. Schlyter and W. Griffin, Using DNS to Securely Publish Secure
 Shell (SSH) Key Fingerprints, RFC 4255, January 2006.

 F. Cusack and M. Forssen, Generic Message Exchange Authentication
 for the Secure Shell Protocol (SSH), RFC 4256, January 2006.

 J. Galbraith and P. Remaker, The Secure Shell (SSH) Session
 Channel Break Extension, RFC 4335, January 2006.

 M. Bellare, T. Kohno, and C. Namprempre, The Secure Shell (SSH)
 Transport Layer Encryption Modes, RFC 4344, January 2006.

 B. Harris, Improved Arcfour Modes for the Secure Shell (SSH)
 Transport Layer Protocol, RFC 4345, January 2006.

 M. Friedl, N. Provos, and W. Simpson, Diffie-Hellman Group
 Exchange for the Secure Shell (SSH) Transport Layer Protocol, RFC
 4419, March 2006.

 J. Galbraith and R. Thayer, The Secure Shell (SSH) Public Key File
 Format, RFC 4716, November 2006.

 D. Stebila and J. Green, Elliptic Curve Algorithm Integration in
 the Secure Shell Transport Layer, RFC 5656, December 2009.

 A. Perrig and D. Song, Hash Visualization: a New Technique to
 improve Real-World Security, 1999, International Workshop on
 Cryptographic Techniques and E-Commerce (CrypTEC '99).

## ssh / AUTHORS top

OpenSSH is a derivative of the original and free ssh 1.2.12
 release by Tatu Ylonen. Aaron Campbell, Bob Beck, Markus Friedl,
 Niels Provos, Theo de Raadt and Dug Song removed many bugs, re-
 added newer features and created OpenSSH. Markus Friedl
 contributed the support for SSH protocol versions 1.5 and 2.0.

## ssh / COLOPHON top

This page is part of the openssh (Portable OpenSSH) project.
 Information about the project can be found at
 http://www.openssh.com/portable.html. If you have a bug report
 for this manual page, see ⟨http://www.openssh.com/report.html⟩.
 This page was obtained from the tarball openssh-9.9p2.tar.gz
 fetched from
 ⟨http://ftp.eu.openbsd.org/pub/OpenBSD/OpenSSH/portable/⟩ on
 2026-08-04. If you discover any rendering problems in this HTML
 version of the page, or you believe there is a better or more up-
 to-date source for the page, or you have corrections or
 improvements to the information in this COLOPHON (which is not
 part of the original manual page), send a mail to
 man-pages@man7.org

GNU July 18, 2024 SSH(1)

Pages that refer to this page:
 stap-jupyter(1),
 systemd-ssh-issue(1),
 systemd-ssh-proxy(1),
 systemd-stdio-bridge(1),
 tar(1),
 sd_bus_default(3),
 environment.d(5),
 proc_sys_vm(5),
 user@.service(5),
 pty(7),
 pam_systemd(8),
 systemd-machined.service(8),
 systemd-ssh-generator(8)

 HTML rendering created 2026-09-09
 by Michael Kerrisk,
 author of
 The Linux Programming Interface.

 For details of in-depth
 Linux/UNIX system programming training courses
 that I teach, look here.

 Hosting by jambit GmbH.
