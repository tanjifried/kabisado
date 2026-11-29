# OverTheWire Bandit wargame (written level pages, no answers)

- Source: https://overthewire.org/wargames/bandit/
- Source: https://overthewire.org/wargames/bandit/bandit1.html
- Source: https://overthewire.org/wargames/bandit/bandit5.html
- Source: https://overthewire.org/wargames/bandit/bandit12.html
- Accessed: 2026-11-30
- Licence or terms: none stated


## index / Overview

OverTheWire: Bandit

OverTheWire

We're hackers, and we are good-looking. We are the 1%.

- Wargames

- Rules

- Information

Bandit

The Bandit wargame is aimed at absolute beginners. It will teach the
basics needed to be able to play other wargames. If you notice
something essential is missing or have ideas for new levels, please let
us know!

## index / Note for beginners

This game, like most other games, is organised in levels. You start at
Level 0 and try to “beat” or “finish” it. Finishing a level results in
information on how to start the next level. The pages on this website
for “Level <X>” contain information on how to start level X from the
previous level. E.g. The page for Level 1 has information on how to
gain access from Level 0 to Level 1. All levels in this game
have a page on this website, and they are all linked to from the
sidemenu on the left of this page.

You will encounter many situations in which you have no idea what you
are supposed to do. Don’t panic! Don’t give up! The purpose of this
game is for you to learn the basics. Part of learning the basics, is
reading a lot of new information. If you’ve never used the command line
before, a good first read is this introduction to user commands.

There are several things you can try when you are unsure how to
continue:

- First, if you know a command, but don’t know how to use it, try the
manual (man page) by entering man <command>.
For example, man ls to learn about the “ls” command.
The “man” command also has a manual, try it!
When using man, press q to quit
(you can also use / and n and N to search).

- Second, if there is no man page, the command might be a shell
built-in. In that case use the “help <X>” command. E.g. help
cd

- Also, your favorite search-engine is your friend. Learn how to
use it! I recommend Google.

- Lastly, if you are still stuck, you can join us via chat

You’re ready to start! Begin with Level 0, linked at the left of
this page. Good luck!

Note for VMs: You may fail to connect to overthewire.org via SSH with a “broken pipe error” when the network adapter for the VM is configured to use NAT mode. Adding the setting IPQoS throughput to /etc/ssh/ssh_config should resolve the issue. If this does not solve your issue, the only option then is to change the adapter to Bridged mode.

Donate!

Help!?

## bandit1 / Overview

OverTheWire: Level Goal

OverTheWire

We're hackers, and we are good-looking. We are the 1%.

- Wargames

- Rules

- Information

## bandit1 / Level Goal

The password for the next level is stored in a file called
readme located in the home directory. Use this password to log
into bandit1 using SSH. Whenever you find a password for a level,
use SSH (on port 2220) to log into that level and continue the game.

## bandit1 / Commands you may need to solve this level

ls
,
cd
,
cat
,
file
,
du
,
find

TIP: Create a file for notes and passwords on your local machine!

Passwords for levels are not saved automatically.
If you do not save them yourself, you will need to start over from bandit0.

Passwords also occasionally change. It is recommended to take notes on how to solve each challenge.
As levels get more challenging, detailed notes are useful to return to where you left off, reference for later problems, or help others after you’ve completed the challenge.

Donate!

Help!?

## bandit5 / Overview

OverTheWire: Level Goal

OverTheWire

We're hackers, and we are good-looking. We are the 1%.

- Wargames

- Rules

- Information

## bandit5 / Level Goal

The password for the next level is stored in the only human-readable
file in the inhere directory. Tip: if your terminal is messed
up, try the “reset” command.

## bandit5 / Commands you may need to solve this level

ls
,
cd
,
cat
,
file
,
du
,
find

Donate!

Help!?

## bandit12 / Overview

OverTheWire: Level Goal

OverTheWire

We're hackers, and we are good-looking. We are the 1%.

- Wargames

- Rules

- Information

## bandit12 / Level Goal

The password for the next level is stored in the file data.txt,
where all lowercase (a-z) and uppercase (A-Z) letters have been
rotated by 13 positions

## bandit12 / Commands you may need to solve this level

grep, sort, uniq, strings, base64, tr, tar, gzip, bzip2, xxd

## bandit12 / Helpful Reading Material

- Rot13 on Wikipedia

Donate!

Help!?
