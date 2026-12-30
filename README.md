# Umut Becan

**IT Manager: infrastructure and operations, recovery, audits, budgets and suppliers**

I have worked in IT full time since 2010, with more than four years in IT management. Before moving into management I set up and ran servers, storage, networks and e-mail myself. As a manager I ran a private cloud day to day with its hosting provider. MSc in Computer Engineering, BA in Business Administration.

## Experience and working files

**Recovery**<br>
I coordinated full tests of switching to the recovery site and back, with internal teams, the provider and suppliers, and rewrote the recovery plan.<br>
[Start-up order and test report tools](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/disaster-recovery-test) · [recovery test plan](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/templates/disaster-recovery-test-plan.md)

**Audits**<br>
I was the IT contact: I collected the evidence, helped prepare the management responses and coordinated gap assessments.<br>
[Audit action plan method](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/04-responding-to-an-it-audit.md)

**Budget and suppliers**<br>
I prepared running-cost and investment budgets jointly with IT management and tracked actual spending with finance. I took purchase requests and yearly renewals through legal, finance and purchasing.<br>
[Budget and contract decision kit](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/budget-and-contracts) · [managed-services bill review](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/05-reviewing-a-managed-services-model.md)

**Teams and service**<br>
I set priorities and assigned the daily work of support teams, including support for offices abroad.<br>
[Support team week planner](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/support-team-week) · [major incident runbook](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/templates/major-incident-runbook.md)

**Migrations**<br>
I ran a weekend move of mail and calendars to Microsoft 365, with personal files moved to the company file server the week after. I also coordinated the suppliers when an ERP database moved to a high-availability cluster.<br>
[Notes from the mail move](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/09-weekend-mail-and-file-migration.md) · [weekend migration kit](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/microsoft-365-weekend-migration) · [file copy check](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/file-server-migration)

**Separating a sold business**<br>
I coordinated the IT side with suppliers and the buyer's IT team.<br>
[Exit dates and delay cost kit](https://github.com/UmutBecan/it-leadership-playbooks/tree/main/kits/it-separation) · [separation method](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/playbooks/it-separation-for-a-divested-asset.md)

**Office network**<br>
I managed a renewal with the supplier: switches, wireless, firewall, cabling and the change-over.<br>
[Network renewal and cut-over note](https://github.com/UmutBecan/it-leadership-playbooks/blob/main/case-studies/03-office-network-renewal.md)

The notes are generalized: no employer, customer or supplier is described. All of them are in [it-leadership-playbooks](https://github.com/UmutBecan/it-leadership-playbooks).

## Hands-on work

- [A backup that failed on a full disk](https://github.com/UmutBecan/enterprise-infrastructure-lab/blob/main/docs/backup-capacity-incident.md), and the guard script that made it worse. From my own small virtualization lab; the repository around it has [reference designs and a restore drill](https://github.com/UmutBecan/enterprise-infrastructure-lab).
- [Check a domain from the command line](https://github.com/UmutBecan/security-operations-toolkit): e-mail protection, TLS, web headers and DNS. Read-only.
- AI tooling: [approval rules for coding agents](https://github.com/UmutBecan/agent-operating-model) and [keeping requests detected as sensitive on a local model](https://github.com/UmutBecan/llm-gateway-privacy-routing).

## Korantix

I also build [Korantix](https://korantix.io), a domain and e-mail security service. It uses public data only: no credentials, no tenant access, no installed agent. A scan is free and needs no sign-up. [For IT service providers](https://korantix.io/for-msps)

<!-- START_DYNAMIC_PORTFOLIO -->
korantix.io status: operational

_Last refreshed: 2026-12-30 13:17 UTC · public data only · [how](scripts/sync-profile.mjs)_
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

## Contact

[LinkedIn](https://www.linkedin.com/in/umutbecan), in Turkish or English. Korantix support: support@korantix.io
