# Umut Becan

**Enterprise infrastructure · migrations and recovery · security and audits · Founder of [Korantix](https://korantix.io)**

I have worked in IT since 2004, full time since 2010: from the support desk and server rooms to private cloud operations, disaster recovery tests, IT audits, mail and file migrations and the IT side of separating a divested business. I turn what works into open tools and playbooks, and I founded Korantix for email and domain security. MSc in Computer Engineering.

### Start here

| | |
|---|---|
| **Run the domain security CLI** | `npx github:UmutBecan/security-operations-toolkit all yourdomain.com` checks SPF, DMARC, MX, TLS and HTTP security headers. Read-only, no install. [Repository →](https://github.com/UmutBecan/security-operations-toolkit) |
| **Read the Microsoft 365 weekend migration case** | How a group of users moved mail and calendars to Microsoft 365 over one weekend, with personal files copied to the company file server the week after: what was agreed first, the schedule, and what I would check earlier. [Case →](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/09-weekend-mail-and-file-migration.md) · [Weekend Migration Kit →](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/microsoft-365-weekend-migration) |
| **Scan a domain with Korantix** | Score, the first finding to fix and the record to publish where one can be built from the scan, from public data only. [korantix.io →](https://korantix.io) |

Planning a Microsoft 365 migration or reviewing a domain's email security? [Message me on LinkedIn](https://www.linkedin.com/in/umutbecan).

---

## What I work on

- **Infrastructure and resilience:** virtualization, private cloud, backup and recovery, network design, planned recovery testing.
- **Migrations and separations:** mail and file moves to Microsoft 365, and the IT side of separating a divested business.
- **Security and governance:** vulnerability management, hardening follow-up, audit readiness, security awareness, vendor management.
- **Operations and service management:** service desk, endpoint and mobile device management, patching, service levels, multi-country field support.
- **Budget and delivery:** OPEX and CAPEX models, KPI scorecards, project portfolios.
- **Building:** Korantix and the open tools below.

---

## Open tools

| Repository | Who it helps | Try it in a minute |
|---|---|---|
| [security-operations-toolkit](https://github.com/UmutBecan/security-operations-toolkit) | IT and DevOps teams that want a scriptable answer to "is anything obviously wrong with this domain?" | For a new customer or project, run `npx github:UmutBecan/security-operations-toolkit init`, put the domains in `domains.txt`, then run the same command with `run`: it checks every domain, saves an HTML report and shows what was fixed, what is new and what is still open since last time. Also outputs SARIF for GitHub code scanning (`--file domains.txt --format sarif`). Covers MX, SPF, DMARC (RFC 9989), MTA-STS, TLS-RPT, DKIM by selector, TLS, HTTP headers, name servers, CAA and security.txt. |
| [it-leadership-playbooks](https://github.com/UmutBecan/it-leadership-playbooks) | IT managers who plan migrations, audits and budgets and do not want to start from a blank page | Open the [Microsoft 365 Weekend Migration Kit](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/microsoft-365-weekend-migration) and compute your batch plan and latest go/no-go time from rehearsal throughput. |
| [enterprise-infrastructure-lab](https://github.com/UmutBecan/enterprise-infrastructure-lab) | Infrastructure engineers who need designs that show how they are tested and operated | Run a [restore drill](https://github.com/UmutBecan/enterprise-infrastructure-lab#run-a-restore-drill) on sample data: it measures restore time against a target, checks a simulated backup age against the RPO target and writes a sealed evidence record that can be checked for later changes. |
| [agent-operating-model](https://github.com/UmutBecan/agent-operating-model) | Teams using AI coding agents who need approvals, cost modes and a way to block risky commands | Clone the repository and try the [Claude Code permissions demo](https://github.com/UmutBecan/agent-operating-model/tree/main/examples/claude-code-permissions): policy as code, replayed on every change against a corpus of bypass attempts and everyday commands; one false allow fails the build. It also installs as a Claude Code plugin. It also judges MCP tool calls, secret-file reads and the file paths inside archives and patches. It is one layer, not a sandbox. |
| [llm-gateway-privacy-routing](https://github.com/UmutBecan/llm-gateway-privacy-routing) | Teams that run a self-hosted model next to cloud models and must keep personal or regulated data inside their network | Run `python examples/demo.py` (no API keys): a sensitive request goes to your own model, and when that model is down it is refused, never sent to the cloud. The canary test sends 1128 synthetic sensitive requests through 12 scenarios, 9 of them with a failure; 0 reach a cloud provider. Python, no dependencies. |

---

## Korantix

**Domain and email security monitoring from public data only. No credentials, no tenant access, no installed agent.**

Enter a domain and get a deterministic score, the one finding to fix first, which team should fix it (DNS, web or mail) and the record to publish where one can be built from the scan. Paid plans add daily monitoring, change detection and alerts; new workspaces start with a 14-day Pro trial. [Try it with your domain →](https://korantix.io)

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/korantix-topology-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="docs/korantix-topology-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/korantix-topology-dark.svg">
  <img alt="Korantix container view. A browser and API clients call one web app on Fly.io in Amsterdam. Its scan engine, scheduler and monitoring are modules of that app. A separate scan worker tests mail and web servers and delivers webhooks, and has no database access. Supabase holds the data and the sign-in; e-mail, billing and counters are managed services." src="docs/korantix-topology-light.svg">
</picture>

Rule-based scoring: the same observed data and scoring version give the same score; no model guesses a security verdict. DKIM is never reported missing without a known or discovered selector.

---

<!-- START_DYNAMIC_PORTFOLIO -->
### Live status and activity

- [Korantix](https://korantix.io): 🟢 Operational · HTTP 200 on `/api/health`
- Public commits in the last 30 days: **74** · languages by code size: Python 80% · JavaScript 20%

### Current engineering focus (last 7 days)

- `llm-gateway-privacy-routing`: docs: state the canary test counts as requests, not values (#2)
- `agent-operating-model`: Docs: call the corpus cases, not evasion attempts; drop stale counts (#28)
- `enterprise-infrastructure-lab`: Remove compiled Python files; correct license scope and FAQ (#9)
- `it-leadership-playbooks`: Remove compiled Python files; correct license scope and FAQ (#9)
- `agent-operating-model`: Judge scheduling and messaging tools, add the outcome log and loop brake (0.16.0) (#29)

_Last refreshed: 2026-12-23 03:52 UTC · public data only · [how](scripts/sync-profile.mjs)_
<!-- END_DYNAMIC_PORTFOLIO -->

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

[LinkedIn](https://www.linkedin.com/in/umutbecan) · [korantix.io](https://korantix.io) · support@korantix.io
