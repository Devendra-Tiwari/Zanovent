# Architecture

## Overview

Zanovent follows a modular service-oriented architecture.

Every capability is implemented as an independent module or plugin.

The AI Brain never directly performs actions.

Instead, it selects tools responsible for executing specific tasks.

---

## High-Level Architecture

User

↓

Voice / Chat

↓

Brain

↓

Planner

↓

Plugin Manager

↓

Plugins

↓

Operating System

---

## Core Modules

- Brain
- Memory
- Voice
- Automation
- Vision
- API
- Plugin Manager