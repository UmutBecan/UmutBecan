# Umut Becan

**Enterprise infrastructure · migrations and recovery · security and audits · Founder of [Korantix](https://korantix.io)**

I have run enterprise IT for about twenty years, from the support desk and server rooms to private cloud operations, disaster recovery tests, IT audits, mail and file migrations and the IT side of company separations. I turn what works into open tools and playbooks, and I founded Korantix for email and domain security. MSc in Computer Engineering.

### Start here

| | |
|---|---|
| **Run the domain security CLI** | `npx github:UmutBecan/security-operations-toolkit all yourdomain.com` checks SPF, DMARC, MX, TLS and HTTP security headers. Read-only, no install. [Repository →](https://github.com/UmutBecan/security-operations-toolkit) |
| **Read the Microsoft 365 weekend migration case** | How a group of users moved mail, calendars and files to Microsoft 365 in one weekend window: what was agreed first, the schedule, and what I would check earlier. [Case →](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/09-weekend-mail-and-file-migration.md) · [Weekend Migration Kit →](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/microsoft-365-weekend-migration) |
| **Scan a domain with Korantix** | Score, the first finding to fix and the record to publish where one can be built from the scan, from public data only. [korantix.io →](https://korantix.io/en) |

Planning a Microsoft 365 migration or reviewing a domain's email security? [Message me on LinkedIn](https://www.linkedin.com/in/umutbecan).

---

## What I work on

- **Infrastructure and resilience:** virtualization, private cloud, backup and recovery, network design, planned recovery testing.
- **Migrations and separations:** mail and file moves to Microsoft 365, and the IT side of selling or separating part of a company.
- **Security and governance:** hardening baselines, vulnerability management, audit readiness, security awareness, vendor management.
- **Operations and service management:** service desk, endpoint and mobile device management, patching, service levels, multi-country field support.
- **Budget and delivery:** OPEX and CAPEX models, KPI scorecards, project portfolios.
- **Building:** Korantix, open tools, an operating model for AI-assisted IT work with approval gates, and a fail-closed LLM gateway that keeps sensitive data on your own model.

---

## Open tools

| Repository | Who it helps | Try it in a minute |
|---|---|---|
| [security-operations-toolkit](https://github.com/UmutBecan/security-operations-toolkit) | IT and DevOps teams that want a scriptable answer to "is anything obviously wrong with this domain?" | For a new customer or project, run `secops init` then `secops run`: it checks every domain, saves an HTML report and shows what was fixed, what is new and what is still open since last time. Also outputs SARIF for GitHub code scanning (`--file domains.txt --format sarif`). Covers SPF, DMARC (RFC 9989), MTA-STS, TLS-RPT, DKIM by selector, TLS and HTTP headers. |
| [it-leadership-playbooks](https://github.com/UmutBecan/it-leadership-playbooks) | IT managers who plan migrations, audits and budgets and do not want to start from a blank page | Open the [Microsoft 365 Weekend Migration Kit](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/microsoft-365-weekend-migration) and compute your batch plan and latest go/no-go time from rehearsal throughput. |
| [enterprise-infrastructure-lab](https://github.com/UmutBecan/enterprise-infrastructure-lab) | Infrastructure engineers who need designs that show how they are tested and operated | Run a [restore drill](https://github.com/UmutBecan/enterprise-infrastructure-lab#run-a-restore-drill) that measures RTO and RPO against targets and writes a sealed evidence record an auditor can verify. |
| [agent-operating-model](https://github.com/UmutBecan/agent-operating-model) | Teams using AI coding agents who need approvals, cost limits and a way to block risky commands | Copy the [Claude Code permissions demo](https://github.com/UmutBecan/agent-operating-model/tree/main/examples/claude-code-permissions): policy as code, replayed against 229 bypass attempts on every change (0 false allows, 221 tests in v0.3.1). It also judges MCP tool calls, secret-file reads and the contents of archives and patches. |
| [llm-gateway-privacy-routing](https://github.com/UmutBecan/llm-gateway-privacy-routing) | Teams that run a self-hosted model next to cloud models and must keep personal or regulated data inside their network | Run `python examples/demo.py` (no API keys): a sensitive request goes to your own model, and when that model is down it is refused, never sent to the cloud. The canary test sends 1128 synthetic sensitive values through 12 failure scenarios; 0 reach a cloud provider. Python, no dependencies. |

---

## Korantix

**Domain and email security monitoring from public data only. No credentials, no tenant access, no installed agent.**

Enter a domain and get a deterministic score, the one finding to fix first, which team should fix it (DNS, web or mail) and the record to publish where one can be built from the scan. Accounts add daily monitoring, change detection and alerts. [Try it with your domain →](https://korantix.io/en?domain=yourcompany.com)

```mermaid
flowchart LR
  U[Browser] --> W["Next.js App Router<br/>TypeScript · EN/TR<br/>Fly.io, Amsterdam"]
  W --> E["Deterministic scan engine<br/>SPF · DKIM · DMARC · MX · DNSSEC<br/>MTA-STS · TLS-RPT · BIMI · DANE · TLS"]
  W --> K["Scan worker<br/>SMTP/STARTTLS · RDAP<br/>web state · webhook delivery"]
  W --> D[("PostgreSQL / Supabase<br/>row-level security")]
  S["In-process scheduler"] --> M["Monitoring & change detection<br/>look-alike domains · blocklist reputation"]
  M --> D
  M --> A["Alerts: email · webhooks · weekly digest"]
```

Rule-based scoring: the same DNS answers give the same score; no model guesses a security verdict. DKIM is never reported missing without a known or discovered selector.

---

<!-- START_DYNAMIC_PORTFOLIO -->
### Live status and activity

- [Korantix](https://korantix.io): 🟢 Operational · HTTP 200 on `/api/health`
- Public commits in the last 30 days: **60** · languages by code size: Python 68% · JavaScript 32%

### Current engineering focus (last 7 days)

- `it-leadership-playbooks`: Merge pull request #3 from UmutBecan/dependabot/github_actions/actions/setup-python-7.1.0
- `enterprise-infrastructure-lab`: Merge pull request #3 from UmutBecan/dependabot/github_actions/actions/setup-python-7.1.0
- `it-leadership-playbooks`: Merge pull request #2 from UmutBecan/dependabot/github_actions/actions/checkout-7.0.1
- `enterprise-infrastructure-lab`: Merge pull request #2 from UmutBecan/dependabot/github_actions/actions/checkout-7.0.1
- `enterprise-infrastructure-lab`: Merge pull request #5 from UmutBecan/docs/disk-autogrow-and-sync-pitfalls

_Last refreshed: 2026-12-12 12:45 UTC · public data only · [how](scripts/sync-profile.mjs)_
<!-- END_DYNAMIC_PORTFOLIO -->

---

## Outside contributions

- [mattabate/life-distributable](https://github.com/mattabate/life-distributable): reported a backup restore drill that never re-ran after setup ([#312](https://github.com/mattabate/life-distributable/issues/312), fixed in v1.5.4) and audit-trail rows written outside the state change's transaction ([#324](https://github.com/mattabate/life-distributable/issues/324), fixed in v1.6.4).

---

## How I work

- Architecture should be operable, not only designed.
- Security should be measurable and deterministic.
- Evidence comes before claims.
- Automation should remove friction, not add moving parts.
- Everything published here is written fresh and generalized.

## Academic

MSc in Computer Engineering. Coursework on machine learning (KNIME), big data (Hadoop and Hive) and mobile networks is in [academic](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/academic).

## Contact

[LinkedIn](https://www.linkedin.com/in/umutbecan) · [korantix.io](https://korantix.io) · destek@korantix.io
