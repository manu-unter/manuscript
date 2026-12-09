# manuscript

My personal blog (Next.js, originally forked from the Gatsby blog starter) at [manuscript-blog.vercel.app](https://manuscript-blog.vercel.app) (the old manuscript.blog domain has lapsed). Exported as a static site (`out/`). Syntax theme based on [Sarah Drasner's Night Owl](https://github.com/sdras/night-owl-vscode-theme/) with small tweaks.

- Run locally: `yarn`, then `yarn dev`, then open http://localhost:3000.
- Build: `yarn build` writes the static site to `out/`; `yarn start` serves it.
- Analytics: [PostHog](https://posthog.com) EU cloud, only after the visitor accepts the consent banner (`cookieless_mode: 'on_reject'`). Set `NEXT_PUBLIC_POSTHOG_KEY` (the project API key, public by design) at build time; without it analytics and the banner stay off. Code in `lib/analytics.js`.
- Feature flag `article-end-cta` (variants `control`, `follow`) shows a follow prompt under articles; clicks are captured as `cta_clicked`. Theme switches are captured as `theme_toggled`.
- Deploy: import the repo in Vercel (framework Next.js, defaults), add `NEXT_PUBLIC_POSTHOG_KEY` as an environment variable.
