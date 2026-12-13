# Aurelia Care

A responsive React + TypeScript starter for connected women’s health and skincare education. The interface includes a five-step assessment, gentle personalized routine suggestions, a daily dashboard, cycle context controls, symptom logs, and a searchable learning hub.

## Start locally

1. Install Node.js 20+ and run `npm install` in this folder.
2. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon key.
3. Run `npm run dev`.

Without Supabase credentials, the interface works in local-demo mode: checklists, logs, and assessment results are stored in the browser. For account-backed saves, configure Supabase Auth and run `supabase/schema.sql` in the project SQL editor. The assessment save action requires a signed-in user; anonymous demo saves stay local.

## Structure

```text
src/
  components/       Shared layout and navigation
  lib/              Supabase client and recommendation logic
  pages/            Landing, assessment, dashboard, learn, article
  types.ts          Assessment and recommendation types
  styles.css        Design system and responsive styling
supabase/schema.sql Profiles, assessments, logs, articles, RLS
```

## Data and privacy notes

- Never put a Supabase service-role key in client code. The anon key is intended for the browser when RLS is correctly configured.
- Private health tables are protected by owner-scoped RLS. Articles are public only when `published = true`.
- The demo cycle phase is an estimate using a user-entered cycle day and typical length. It is not a fertility or medical prediction.
- Recommendations are general educational prompts, not clinical advice. Production use should include reviewed content, account controls, deletion/export workflows, and a privacy policy appropriate to the service.
