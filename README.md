# Umut Becan

**IT Manager, infrastructure and operations · recovery, security and audits · Founder of [Korantix](https://korantix.io)**

I have worked in IT since 2004, full time since 2010, with more than four years in IT management. I started at the support desk and in server rooms, then moved to private cloud operations, disaster recovery tests, IT audits, migrations and the IT side of separating a divested business. I publish the methods as open tools and playbooks, and I build Korantix, an email and domain security service. MSc in Computer Engineering.

### Start here

| | |
|---|---|
| **Plan a Microsoft 365 weekend migration** | Mail and calendars moved in one weekend, personal files to the company file server the week after: what was agreed first, the schedule, and what I would check earlier. [Method note →](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/09-weekend-mail-and-file-migration.md) · [Migration kit →](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/microsoft-365-weekend-migration) |
| **Scan a domain with Korantix** | Free, no sign-up: a score, what to fix first and, where possible, the DNS record to publish. Public data only. [korantix.io →](https://korantix.io) |
| **For IT teams: check a domain from the command line** | `npx github:UmutBecan/security-operations-toolkit yourdomain.com` checks email protection, TLS, web headers and DNS. Read-only. Needs Node.js 20 or later and Git. [Repository →](https://github.com/UmutBecan/security-operations-toolkit) |

Planning a Microsoft 365 migration or reviewing a domain's email security? [Message me on LinkedIn](https://www.linkedin.com/in/umutbecan), in Turkish or English, with your current mail platform or domain and your target date.

---

## What I work on

- **Infrastructure and recovery:** virtualization, private cloud, backup, network design, planned recovery tests.
- **Migrations and separations:** mail moves to Microsoft 365, file server moves, the IT side of separating a divested business.
- **Security and audits:** vulnerability follow-up, audit readiness.
- **Running IT operations:** templates and methods for the [service desk](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/playbooks/itsm-and-service-desk.md), [major incidents](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/templates/major-incident-runbook.md), [change requests](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/templates/change-request-template.md), [vendors](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/playbooks/vendor-management.md), [budget](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/playbooks/it-budget-model.md), [KPIs](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/playbooks/it-kpi-catalog.md) and [disaster recovery tests](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/01-disaster-recovery-test.md).

---

## Open tools

**[it-leadership-playbooks](https://github.com/UmutBecan/it-leadership-playbooks)** · for IT managers planning migrations, audits and budgets<br>
Open the [Microsoft 365 Weekend Migration Kit](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/microsoft-365-weekend-migration) and calculate your batch plan and latest go/no-go time from your own rehearsal speed.

**[security-operations-toolkit](https://github.com/UmutBecan/security-operations-toolkit)** · for IT and DevOps teams checking domains they look after<br>
Checks SPF, DMARC, MTA-STS, TLS-RPT, DKIM by selector, TLS, HTTP headers, name servers, CAA and security.txt. For many domains, `init` and `run` save a report and show what was fixed, what is new and what is still open. SARIF output for GitHub code scanning.

**[enterprise-infrastructure-lab](https://github.com/UmutBecan/enterprise-infrastructure-lab)** · for infrastructure engineers who want designs they can test<br>
Run a [restore drill](https://github.com/UmutBecan/enterprise-infrastructure-lab#run-a-restore-drill) on sample data. It compares the restored files with the originals and says PASS or FAIL. It can also measure the restore time against a target.

**[agent-operating-model](https://github.com/UmutBecan/agent-operating-model)** · for teams using AI coding agents<br>
Clone it and try the [Claude Code permissions demo](https://github.com/UmutBecan/agent-operating-model/tree/main/examples/claude-code-permissions): each command is allowed, sent to you for approval, or blocked. Also installs as a Claude Code plugin. It is one layer, not a sandbox.

**[llm-gateway-privacy-routing](https://github.com/UmutBecan/llm-gateway-privacy-routing)** · for engineers who want to see a fail-closed, local-first routing pattern<br>
Clone it and run `python examples/demo.py` (no API keys). When your own model is down, a sensitive request is refused, not sent to the cloud. In the test, 94 synthetic texts written for these rules go through 12 scenarios (1128 requests) and 0 reach a cloud provider. Detection uses fixed rules and does not find names or postal addresses.

---

## Korantix

**Domain and email security checks and monitoring for small businesses and MSPs. Public data only: no credentials, no tenant access, no installed agent.**

Enter a domain to get a score and the first thing to fix. Korantix says which team should fix it (DNS, web or mail) and, where possible, gives the record to publish. Paid plans add daily monitoring and alerts. New workspaces start with a 14-day Pro trial, no card needed. [Scan your domain →](https://korantix.io)

**IT service provider looking after client domains?** Ask for the [free 30-day MSP pilot](https://korantix.io/for-msps), for 20 to 50 client domains, no card needed.

<!-- START_DYNAMIC_PORTFOLIO -->
Status: 🟢 Operational

_Last refreshed: 2026-12-23 12:49 UTC · public data only · [how](scripts/sync-profile.mjs)_
<!-- END_DYNAMIC_PORTFOLIO -->

<details>
<summary>How Korantix is built (diagram)</summary>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/korantix-topology-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="docs/korantix-topology-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/korantix-topology-dark.svg">
  <img alt="Korantix container view in layers. A browser and an API or AI client call one web app on Fly.io in Amsterdam; its scan engine, scheduler and monitoring are modules of that app. A separate scan worker tests mail and web servers and delivers webhooks, and has no database access. Supabase holds the data, the job queue and the sign-in. E-mail, billing and public records are outside services. A last layer lists the security controls by STRIDE threat." src="docs/korantix-topology-light.svg">
</picture>

</details>

Rule-based scoring: the same observed data and scoring version give the same score; no model guesses a security verdict. DKIM is never reported missing without a known or discovered selector.

---

## How I work

- I write down what "done" means before a change starts.
- I count a backup only after a restore has been tested.
- I show the evidence with the claim.
- Everything published here is written fresh and generalized.

## Academic

MSc in Computer Engineering. Coursework on machine learning (KNIME), big data (Hadoop and Hive) and mobile networks is in [academic](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/academic).

## Contact

[LinkedIn](https://www.linkedin.com/in/umutbecan) (work and consulting) · [korantix.io](https://korantix.io) · Korantix support: support@korantix.io
