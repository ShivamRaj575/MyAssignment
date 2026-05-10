# Fact-Check Agent AI

A professional-grade "Truth Layer" application designed to automate claim verification in marketing content and project reports.

## Objective
Build an automated agent that extracts statistical and technical claims from documents and cross-references them against live web data to identify hallucinations or outdated stats.

## Core Components
- **Extraction Engine**: Identifies stats, dates, and financial figures using NLP-inspired patterns.
- **Verification Service**: Simulates a live web search to provide real-time accuracy checks.
- **Premium Interface**: A React-based glassmorphic UI built for executive-level presentations.

## Tech Stack
- **Frontend**: React 18, Vite.
- **Animations**: Framer Motion.
- **Icons**: Lucide React.
- **Styling**: Premium Vanilla CSS (Custom Glassmorphism).

## Logic Overview
The `FactCheckAgent` service acts as the core "Brain". It parses input text, identifies potential claims, and runs them through a verification pipeline that checks against a knowledge base of verified global statistics and live search simulations.

## Developer Note
This tool was designed specifically to catch "Trap Documents" containing intentional lies or outdated figures (e.g., hallucinated GDP numbers or impossible demographic data).
