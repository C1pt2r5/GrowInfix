# Add GitHub Projects to Website - Implementation Plan

## Overview
Add 13 professional cybersecurity/AI projects from GitHub to the Astro-based personal website's projects section. Projects will be displayed with professional descriptions, tech stacks, and proper categorization.

## Repository Analysis Summary

| # | Repository | Category | Featured | Key Technologies |
|---|------------|----------|----------|------------------|
| 1 | **VADT** | Threat Detection | ✅ | React, Flask, MongoDB, MITRE ATT&CK |
| 2 | **SOC_plateform** | SOC Platform | ✅ | FastAPI, React, PostgreSQL, Elasticsearch, Kafka, Redis |
| 3 | **legacy-lift-ai** | App Modernization | ✅ | NestJS, TypeScript, AI Agents, Kubernetes |
| 4 | **DarkExposure** | Threat Intelligence | ✅ | Tor, Go, Python, Telegram Bot, Dark Web |
| 5 | **Threat-Detection-Monitoring-Dashboard** | Monitoring | ✅ | Grafana, Prometheus, MongoDB, InfluxDB, Elasticsearch |
| 6 | **Payload-Generator** | Penetration Testing | ✅ | Python, tkinter, OWASP Top 10 |
| 7 | **Shadowatch** | Dark Web Intel | ✅ | Python, LLM, Telegram, Scrapers |
| 8 | **SIEM** | SIEM/Logging | ✅ | ELK Stack, Docker, ElastAlert, Filebeat |
| 9 | **Website_Security_Scraper-** | Recon/Scanning | ✅ | Python, BeautifulSoup, requests |
| 10 | **Password_Security_Checker** | Security Tools | ✅ | Python, Next.js, React, Tailwind |
| 11 | **Antivirus_scanner** | Malware Analysis | ✅ | Python, YARA, VirusTotal, pefile |
| 12 | **Cryptocurrencyprediction** | ML/Finance | ❌ | TensorFlow, Keras, LSTM, GRU, CNN |
| 13 | **AI-driven-security-monitoring** | Network Security | ✅ | Python, scapy, Isolation Forest, Flask |

## Implementation Tasks

### 1. Create Project JSON Files (13 files)
Create JSON content files in `src/content/projects/` for each repository with:
- Professional title and description
- Detailed longDescription with HTML formatting
- Relevant technology tags
- GitHub URL
- Featured flag (security/cybersecurity projects = true)
- Placeholder thumbnail path
- Start/end dates (estimate from repo creation)

### 2. Create Placeholder Thumbnails
Generate or create placeholder images in `public/images/projects/` for each project (can use SVG placeholders or a consistent template)

### 3. Verify Build & Display
- Run `npm run build` to verify no TypeScript/content collection errors
- Run `npm run dev` to visually verify projects appear correctly
- Check featured projects section on `/projects` page
- Verify individual project detail pages at `/projects/[slug]`

## Project Data Structure

Each JSON file follows the existing schema:
```json
{
  "title": "Project Title",
  "description": "One-line professional summary",
  "longDescription": "<p>Detailed description with <strong>HTML</strong> formatting</p>",
  "tech": ["Tech1", "Tech2", "Tech3"],
  "github": "https://github.com/vaibhav-kuma/repo-name",
  "demo": "",
  "featured": true/false,
  "thumbnail": "/images/projects/repo-name.jpg",
  "startDate": "2024-01-15",
  "endDate": "2024-06-01"
}
```

## File Naming Convention
Use kebab-case slugs matching repository names:
- `vadet.json` (VADT)
- `soc-platform.json` (SOC_plateform)
- `legacy-lift-ai.json`
- `darkexposure.json`
- `threat-detection-monitoring-dashboard.json`
- `payload-generator.json`
- `shadowatch.json`
- `siem.json`
- `website-security-scraper.json`
- `password-security-checker.json`
- `antivirus-scanner.json`
- `cryptocurrency-prediction.json`
- `ai-driven-security-monitoring.json`

## Validation Checklist
- [ ] All 13 JSON files created in `src/content/projects/`
- [ ] All thumbnails exist in `public/images/projects/`
- [ ] `npm run build` succeeds without errors
- [ ] Projects appear on `/projects` page
- [ ] Featured projects show in featured section
- [ ] Tech filter buttons work for new technologies
- [ ] Individual project pages render correctly at `/projects/[slug]`
- [ ] Dark/light theme works on project pages
- [ ] Responsive design on mobile/tablet/desktop

## Notes
- Agent-Microservice repo returned 404 - excluded from plan
- Cryptocurrency prediction marked as non-featured (finance/ML, not security)
- All security/cybersecurity projects marked as featured per user request
- Use placeholder thumbnails initially; user can replace with custom images later
- Dates estimated from repo commit history; user can adjust if needed