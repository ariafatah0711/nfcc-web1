---
slug: linux-hardening-guide
title: "Linux Server Hardening: A Practical Guide"
date: 2026-02-15
author: Ahmad Rizky
category: Beginner
excerpt: Step-by-step guide to securing your Linux server from common attacks.
---

# Linux Server Hardening Guide

## 1. Update Your System

```bash
sudo apt update && sudo apt upgrade -y
```

## 2. Configure Firewall

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw enable
```

## 3. SSH Hardening

Edit `/etc/ssh/sshd_config`:

```
PermitRootLogin no
PasswordAuthentication no
Port 2222
MaxAuthTries 3
```

## 4. Install Fail2Ban

```bash
sudo apt install fail2ban
sudo systemctl enable fail2ban
```

## 5. File Permissions

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

## Summary

Security is a continuous process. Regular audits and updates are key to maintaining a secure server.
