# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Students and families, teachers and team coordinators, and the wider community looking for hands-on STEAMS learning, competitions, and related information. The AquaBots resource library serves students and families and educators equally.

## Product Purpose

The Ministry of Inspiration inspires young people to be curious, grow, and be challenged through STEAMS learning. Its website helps people understand its programmes and events, find learning resources, and take part.

## Operating Context

MOI is based in Nelson, New Zealand, and runs programmes and competitions for school-aged learners across the country. AquaBots participants use build guides, rules, teaching material, and example competition submissions to prepare teams and robots.

## Capabilities and Constraints

- Astro website with Keystatic-managed, Git-based content.
- Dynamic programme, event, product, and media data belongs in Astro Content Collections.
- Changes to Keystatic content schemas must be mirrored in Astro content schemas.
- The AquaBots Resources library is programme-specific and linked from the AquaBots page, not a general site-wide resource destination.
- Resource titles, descriptions, groupings, and links or uploaded files should be editable through Keystatic.

## Evidence on Hand

- Existing product and programme copy in `src/content/`.
- AquaBots resources published on the legacy site at `https://ministryofinspiration.org/nz-aquabots-underwater-robotics/`.
- The legacy resources include build instructions, competition rules, teaching materials, example technical reports, and example factsheets.
- MOI's logos and existing interface styles are in `src/assets/` and `src/styles/global.css`.

## Product Principles

- Make hands-on STEAMS learning accessible to young people.
- Help families and educators find trustworthy programme information and materials.
- Keep public-facing content manageable by MOI through Keystatic.
