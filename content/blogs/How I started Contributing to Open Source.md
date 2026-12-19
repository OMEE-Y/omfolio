---
title: "How I Started Contributing to Open Source"
summary: "From small PRs to building setup-dodo, getting a reply from the founder, and shipping in the official Dodo Payments CLI"
date: "2026-12-19"

---

Open source always looked like something only people with years of experience did. I didn't start with anything big I just poked around repos on [GitHub](https://github.com/OMEE-Y), found tiny things that were broken or missing, and opened small PRs.

Then one day I noticed more and more developers using [Dodo Payments](https://dodopayments.com/), and everyone was repeating the exact same boilerplate setup every time they started a new app

So I built [setup-dodo](https://github.com/OMEE-Y/setup-dodo) a zero-dependency CLI that drops the integration straight into Next.js, Express, or Better-Auth with one command:

```ts
npx setup-dodo
```

I published it to [npm](https://www.npmjs.com/package/setup-dodo) and posted about it on X on May 30, 2026 mostly just to put it out there

I didn't expect much from it Then the same day, Ayush Agarwal the founder of Dodo Payments replied and asked if I wanted to open a PR to add the command directly to the official Dodo CLI

<blockquote class="twitter-tweet">
  <a href="https://x.com/ayushagarwal/status/2060676402660454728"></a>
</blockquote>

I took him up on it and opened [PR #62](https://github.com/dodopayments/dodopayments-cli/pull/62) on [dodopayments-cli](https://github.com/dodopayments/dodopayments-cli), adding the `dodo init` command with scaffolding for Next.js App Router, Express, and Better-Auth along with automatic package installation, env setup, `src/` detection, and support for npm, yarn, and bun

It got merged on June 2, 2026  and shipped in the [v3.3.0 release](https://github.com/dodopayments/dodopayments-cli/releases/tag/v3.3.0)

And got shoutout from maintainer
 <blockquote class="twitter-tweet">
  <a href="https://x.com/iamsgxd/status/2063908667729350711"></a>
</blockquote>


Looking back, the funny part is I never planned for any of that. I just fixed a small annoyance I kept seeing, built a tiny tool, and posted it
