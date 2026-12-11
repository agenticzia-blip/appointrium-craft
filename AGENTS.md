# Project Rules

- Keep package definitions in `src/data/pricingPlans.ts` so pricing and payment selections always use one source of truth.
- Keep the detailed student enrollment workflow separate from the lightweight payment confirmation workflow to avoid collecting duplicate onboarding data.
- Keep lecture definitions and the daily course schedule in `src/data/courseRoadmap.ts` so the roadmap view and schedule-rule tests share one source of truth.
- Resolve inherited package benefits through `getPlanFeatures` and reuse `PricingSection` for Courses so full package details stay consistent across views.
- Store staff reports through an insert-only public form backed by a dedicated table; never expose submitted staff details to anonymous reads.
- Send student enrollment submissions to the Google Sheet and existing n8n webhook from a server-side Lovable Cloud function so connector credentials never reach browsers.