---
slug: ctf-writeup-reverse-engineering
title: "CTF Writeup: Cracking a Custom Binary"
date: 2026-01-20
author: Farah Nurul
category: CTF Writeups
excerpt: Reverse engineering a custom binary to extract the hidden flag using Ghidra and GDB.
---

# CTF Writeup: Reverse Engineering Challenge

## Challenge: CrackMe v2

**Category**: Reverse Engineering
**Points**: 500

## Analysis

Opening the binary in Ghidra reveals the main function:

```c
int main() {
    char input[32];
    printf("Enter password: ");
    scanf("%31s", input);
    if (check_password(input)) {
        printf("Access granted! Flag: %s\\n", get_flag());
    }
    return 0;
}
```

## Solution

Using GDB to set a breakpoint at the comparison:

```bash
gdb ./crackme
break *check_password+42
run
```

Examining the registers revealed the expected password. After entering it:

```
FLAG{r3v3rs3_3ng1n33r1ng_m4st3r}
```

## Key Takeaways

- Always start with static analysis (Ghidra/IDA)
- Use dynamic analysis (GDB) to verify findings
- Look for string comparisons and XOR operations
