---
title: "CTF Basics: Encoding, Hashing, Crypto, Stego, Web and Enumeration"
summary: "Level: Advanced. Base64, Base32 and hex encoding; hash functions and how to tell them apart by digest size; CyberChef Magic and flow control; Caesar cipher and basic cryptography terms; steganography; SQL injection and cross-site scripting fundamentals; enumeration habits from OverTheWire Bandit."
---

CTF challenges often wrap a small piece of data in several layers: an encoding, a cipher, a hidden carrier, or a web flaw. This lesson gives you the vocabulary to name each layer and the habits to peel it back. Everything here is framed for the defender, who needs to recognise these techniques in traffic, files and web applications.

## Encoding: Base64, Base32 and hex

Base encoding is used to store or transfer data in environments restricted to US-ASCII, and it also lets people manipulate objects with text editors. RFC 4648 exists to establish a common alphabet and common encoding rules so that documents using "base64" are less ambiguous. [[src:rfc4648#1 Introduction]]

**Base64** represents arbitrary octets using upper- and lowercase letters, in a form that need not be human readable. It uses a 65-character subset of US-ASCII: 64 characters carry 6 bits each, and "=" signals special processing. Three 8-bit input groups (24 bits) become four 6-bit groups, and each group becomes one character. [[src:rfc4648#4 Base 64 Encoding]]

When the last input group is short, zero bits are added on the right and "=" padding is used. A final group of exactly 8 bits gives two characters followed by two "="; exactly 16 bits gives three characters followed by one "="; a full multiple of 24 bits needs no padding. [[src:rfc4648#4 Base 64 Encoding]]

**Base32** represents arbitrary octets in a form that needs to be case insensitive but need not be human readable. It uses a 33-character subset of US-ASCII (the 33rd, "=", is the pad), with 5 bits per character. Five 8-bit input groups (40 bits) become eight 5-bit groups and eight characters, drawn from uppercase letters and digits. [[src:rfc4648#6 Base 32 Encoding]]

Base32 padding depends on how many bits remain in the final group. [[src:rfc4648#6 Base 32 Encoding]]

| Final input group | Final encoded output |
|---|---|
| multiple of 40 bits | multiple of 8 characters, no "=" |
| 8 bits | two characters plus six "=" |
| 16 bits | four characters plus four "=" |
| 24 bits | five characters plus three "=" |
| 32 bits | seven characters plus one "=" |

**Base16** is the standard case-insensitive hex encoding and may be called "base16" or "hex". It uses 16 characters, 4 bits per character, so each 8-bit octet becomes 2 characters. Unlike base32 and base64, no padding is necessary because a full code word is always available. [[src:rfc4648#8 Base 16 Encoding]]

Padding rule: implementations must include the pad characters at the end of encoded data unless the referring specification says otherwise. Base64 and base32 use padding; base16 does not need it. [[src:rfc4648#3.2 Padding of Encoded Data]]

**Encoding is not encryption.** Base encoding visually hides easily recognised information such as passwords, but provides no computational confidentiality. The RFC records security incidents where a user posted a protocol exchange and accidentally revealed a password because they did not realise base encoding does not protect it. [[src:rfc4648#12 Security Considerations]]

## Hash functions

A cryptographic hash function maps an arbitrary binary string to a binary string of fixed size n bits. Hashing is a one-directional mathematical operation that is quick to calculate yet hard to reverse. Common uses include password storage and digital signatures. [[src:wiki-hash-functions#Overview]]

Even a small change in the input produces a very different hash (the avalanche effect), so comparing hashes is an efficient and consistent way to check that two copies of data or software match. In security contexts the hash value is sometimes called a (digital) fingerprint, checksum or (message) digest. [[src:wiki-hash-functions#Overview]]

The standard properties are pre-image resistance (given a hash h, it should be difficult to find a message m with h = hash(m)), second pre-image resistance (given m1, difficult to find a different m2 with the same hash), and collision resistance (difficult to find any two different messages with the same hash). [[src:wiki-hash-functions#Properties]]

**Integrity checking.** Comparing message digests calculated before and after transmission shows whether a message or file changed. MD5, SHA-1 or SHA-2 digests are sometimes published on websites so users can verify downloads. This builds a chain of trust when the hashes sit on a trusted site authenticated by HTTPS. [[src:wiki-hash-functions#Verifying the integrity of messages and files]]

**Password storage.** Systems store the hash of each password rather than the password. The submitted password is hashed and compared with the stored value, so a password reset method is required: the original cannot be recalculated from the stored hash. A large, random, non-secret **salt** hashed with the password makes it infeasible to store tables of precomputed hash values. Fast SHA-series hashes are no longer considered safe for password storage; key stretching functions such as PBKDF2, scrypt or Argon2 are used instead. [[src:wiki-hash-functions#Password verification]]

**Identifying a hash by size.** The sources describe algorithms by digest size, not by textual form. Where they are silent (for example, how many hexadecimal characters a digest has), this lesson does not guess. [[src:wiki-hash-functions#MD5]]

- MD5 produces a digest of 128 bits (16 bytes). Collisions can be calculated within seconds, so it is unsuitable for most uses that need a cryptographic hash. [[src:wiki-hash-functions#MD5]]
- SHA-1 produces a digest of 160 bits (20 bytes). Its full algorithm can be collided and it should be considered broken. Documents may call it just "SHA". [[src:wiki-hash-functions#SHA-1]]
- SHA-2 is a set of functions, basically SHA-256 and SHA-512, with variants. The number in the name is the output size in bits: SHA-224 is 28 bytes, SHA-256 is 32 bytes, SHA-384 is 48 bytes and SHA-512 is 64 bytes. [[src:wiki-hash-functions#SHA-2]]

## CyberChef: Magic and flow control

**Magic.** CyberChef's Magic operation is designed to automatically detect how data is encoded and which operations can decode it. [[src:cyberchef-wiki#magic / Overview]]

It first uses pattern matching: common encodings such as Base64, hexadecimal and Gzip have predictable structures, so regular expressions are run over the data and matches recorded. [[src:cyberchef-wiki#magic / Pattern matching]]

For every matching pattern the corresponding operation is speculatively executed, and each branch is checked for further matches, so data under several levels of encoding can be unwrapped recursively. The maximum recursion is set by the "Depth" argument. Branches are judged by magic byte detection, UTF-8 detection, entropy measurement (high entropy suggests unstructured random garbage) and byte frequency analysis (compared with English-language truth data using Pearson's chi-squared test). [[src:cyberchef-wiki#magic / Speculative execution]]

The slower "Intensive mode" adds character encoding brute forcing and arithmetic logic brute forcing (single-byte XORs and bit rotates). [[src:cyberchef-wiki#magic / Intensive mode]]

CyberChef also runs Magic automatically in the background whenever the Output changes. If it finds helpful operations, a magic icon appears in the Output pane, and clicking it appends those operations to the recipe. [[src:cyberchef-wiki#magic / Automated background magic]]

**Flow control** operations steer how a recipe runs. [[src:cyberchef-wiki#flow-control / Description]]

- **Fork** splits the input on a delimiter and runs all subsequent operations on each branch separately. For example, to decode several Base64 strings, put each on its own line and add Fork and From Base64 to the recipe. [[src:cyberchef-wiki#flow-control / Description]]
- **Merge** consolidates all branches back into a single trunk, the opposite of Fork. Every operation after a Merge works on the whole input. [[src:cyberchef-wiki#flow-control / Description]] [[src:cyberchef-wiki#flow-control / Explanation]]
- **Register** extracts data with regular expression capture groups and stores it in registers, which later operations use as arguments written $Rn, with n starting at 0. [[src:cyberchef-wiki#flow-control / Description]]
- **Label** marks a location for jumps; **Jump** goes forwards or backwards to a Label; **Conditional Jump** jumps to a Label depending on whether the data matches a regular expression; **Return** ends execution at that point; **Comment** has no computational effect and only explains the recipe. [[src:cyberchef-wiki#flow-control / Description]]

## Basic cryptography

Cryptography is the practice and study of techniques for secure communication in the presence of adversarial behaviour. Before the modern age it was effectively synonymous with encryption: converting readable information (plaintext) to unintelligible nonsense text (ciphertext), which can only be read by reversing the process (decryption). [[src:wiki-cryptography-basics#cryptography / Overview]]

A cipher is a pair of algorithms that carry out the encryption and the reversing decryption. Its operation is controlled by the algorithm and, in each instance, by a key: a secret, ideally known only to the communicants, which is needed to decrypt the ciphertext. Ciphers without variable keys can be trivially broken. [[src:wiki-cryptography-basics#cryptography / Terminology]]

Cryptanalysis is the study of methods for obtaining the meaning of encrypted information without access to the key normally required. [[src:wiki-cryptography-basics#cryptography / Terminology]]

**Caesar cipher.** A Caesar cipher is one of the simplest and most widely known encryption techniques. It is a substitution cipher in which each plaintext letter is replaced by a letter a fixed number of positions along the alphabet; with a left shift of 3, D becomes A and E becomes B. It is named after Julius Caesar. [[src:wiki-cryptography-basics#caesar / Overview]]

The shift parameter is used as the key. Encryption of letter x by shift n is En(x) = (x + n) mod 26 with A = 0 to Z = 25, and decryption is Dn(x) = (x - n) mod 26. The replacement stays the same throughout the message, so it is monoalphabetic. [[src:wiki-cryptography-basics#caesar / Example]]

**Breaking it.** Like all single-alphabet substitution ciphers, it is easily broken and offers essentially no communications security. There are only a limited number of shifts (25 in English), so an attacker can brute force by deciphering with each shift; the correct result is the one that makes sense in the plaintext language. Graphing letter frequencies and comparing them with the expected distribution is frequency analysis. [[src:wiki-cryptography-basics#caesar / Breaking the cipher]]

**ROT13.** A Caesar shift of thirteen is performed in the ROT13 cipher, a simple method of obfuscating text, not seriously used as encryption. [[src:wiki-cryptography-basics#caesar / Overview]] The Bandit "Level Goal" for one level describes data in which lowercase and uppercase letters "have been rotated by 13 positions". [[src:overthewire-bandit#bandit12 / Level Goal]]

## Steganography basics

Steganography is the practice of representing information within another message or physical object so that the presence of the concealed information would not be evident to an unsuspecting person. In computing, a file, message, image or video is concealed within another file, message, image or video. [[src:wiki-steganography#Overview]]

Cryptography protects the contents of a message alone; steganography conceals both the fact that a secret message is being sent and its contents. Media files are ideal carriers because of their large size. For example, a sender could adjust the colour of every hundredth pixel of an innocuous image to correspond to a letter. [[src:wiki-steganography#Overview]]

Digital techniques include changing pixels in image or sound files, properties of digital text such as spacing and font choice, and including data in ignored sections of a file. One illustrated image hides a second image that appears when all but the two least significant bits of each colour component are kept and the result is normalised. [[src:wiki-steganography#Digital messages]]

Terminology: the **payload** is the data covertly communicated. The **carrier** is the signal, stream or data file that hides it, which differs from the **channel**, the type of input such as a JPEG image. The result is sometimes called the package, stego file or covert message. The **encoding density** is the proportion of bytes, samples or signal elements modified, expressed between 0 and 1. [[src:wiki-steganography#Additional terminology]]

Detection: in computing, detecting steganographic packages is called **steganalysis**. The simplest method is to compare files with known originals; the differences, if the carrier is the same, comprise the payload. Secret messages can be introduced into the least significant bits of an image, and an area that is "too perfect" in randomness can stand out. [[src:wiki-steganography#Countermeasures and detection]]

## Web vulnerabilities: SQL injection

SQL injection (SQLi) is a web security vulnerability that allows an attacker to interfere with the queries an application makes to its database. It can expose data the attacker is not normally able to retrieve, and in many cases data can be modified or deleted. [[src:portswigger-sqli#What is SQL injection (SQLi)?]]

**Detection** is done manually against every entry point by submitting: the single quote character and looking for errors or anomalies; SQL syntax that evaluates to the original value and to a different value; Boolean conditions such as OR 1=1 and OR 1=2; payloads that trigger time delays; and OAST payloads that trigger an out-of-band network interaction. [[src:portswigger-sqli#How to detect SQL injection vulnerabilities]]

**UNION attacks.** When query results are returned in the application's responses, the UNION keyword runs an additional SELECT and appends its results to the original query. Two requirements must be met: the individual queries must return the same number of columns, and the data types in each column must be compatible. [[src:portswigger-sqli#union-attacks / Overview]]

**Blind SQLi.** Many vulnerabilities are blind: the application does not return query results or database error details. Techniques include changing the query logic so the response differs depending on a condition, conditionally triggering a time delay, and triggering an out-of-band network interaction using OAST techniques. [[src:portswigger-sqli#Blind SQL injection vulnerabilities]]

**Second-order SQLi** (also called stored SQL injection): the application stores user input from one HTTP request safely, then later, handling a different request, retrieves it and uses it in a SQL query in an unsafe way because the developer wrongly deems it trusted. First-order SQLi uses the input from the request directly. [[src:portswigger-sqli#Second-order SQL injection]]

**Prevention.** Most instances can be prevented with parameterized queries (also called prepared statements) instead of string concatenation. The query string must be a hard-coded constant. Parameterized queries cannot handle untrusted input in table or column names or the ORDER BY clause; those need other approaches, such as whitelisting permitted input values. [[src:portswigger-sqli#How to prevent SQL injection]]

```java
PreparedStatement statement = connection.prepareStatement("SELECT * FROM products WHERE category = ?");
statement.setString(1, input);
ResultSet resultSet = statement.executeQuery();
```

[[src:portswigger-sqli#How to prevent SQL injection]]

## Web vulnerabilities: cross-site scripting

Cross-site scripting (XSS) is a web security vulnerability that allows an attacker to compromise the interactions users have with a vulnerable application. It lets an attacker circumvent the same origin policy and typically masquerade as the victim user. It works by manipulating a vulnerable web site so that it returns malicious JavaScript to users. [[src:portswigger-xss#What is cross-site scripting (XSS)?]]

There are three main types. [[src:portswigger-xss#What are the types of XSS attacks?]]

- **Reflected XSS**: the malicious script comes from the current HTTP request.
- **Stored XSS**: the malicious script comes from the website's database.
- **DOM-based XSS**: the vulnerability exists in client-side code rather than server-side code.

Reflected XSS is the simplest variety. It arises when an application receives data in an HTTP request and includes that data in the immediate response in an unsafe way. [[src:portswigger-xss#Reflected cross-site scripting]]

Stored XSS (also persistent or second-order XSS) arises when an application receives data from an untrusted source and includes it in its later HTTP responses in an unsafe way, for example blog comments, chat nicknames or contact details. [[src:portswigger-xss#Stored cross-site scripting]]

DOM-based XSS arises when client-side JavaScript processes data from an untrusted source in an unsafe way, usually by writing it back to the DOM. [[src:portswigger-xss#DOM-based cross-site scripting]]

**Prevention** combines several measures: filter input on arrival, encode data on output, use appropriate response headers (Content-Type and X-Content-Type-Options), and, as a last line of defence, Content Security Policy to reduce the severity of any XSS that still occurs. [[src:portswigger-xss#How to prevent XSS attacks]]

## Enumeration habits: OverTheWire Bandit

Bandit is aimed at absolute beginners and teaches the basics needed for other wargames. It is organised in levels; each Level page explains how to start that level from the previous one. [[src:overthewire-bandit#index / Note for beginners]]

**Read the Level Goal first.** The goal says where the target data lives, for example in a file called readme in the home directory, or in the only human-readable file in a directory. [[src:overthewire-bandit#bandit1 / Level Goal]] [[src:overthewire-bandit#bandit5 / Level Goal]]

**Know your tools.** Each level page lists commands you may need. The first levels list ls, cd, cat, file, du and find. [[src:overthewire-bandit#bandit1 / Commands you may need to solve this level]] The ROT13 level lists grep, sort, uniq, strings, base64, tr, tar, gzip, bzip2 and xxd. [[src:overthewire-bandit#bandit12 / Commands you may need to solve this level]]

**Use the manual.** When unsure, first try `man <command>` (for example `man ls`; press q to quit). If there is no man page, the command may be a shell built-in, so use `help <X>`, for example `help cd`. [[src:overthewire-bandit#index / Note for beginners]]

**Keep notes.** Tip: create a file for notes and passwords on your local machine. Level passwords are not saved automatically, and if you do not save them yourself you must start over from bandit0. Notes on how you solved each challenge are recommended. [[src:overthewire-bandit#bandit1 / Commands you may need to solve this level]]
