# NP Equities Brand Guidelines

**Version 1.0** | January 2025

This document defines the visual identity, tone, and content standards for NP Equities' digital presence. These guidelines ensure consistency, professionalism, and alignment with the firm's values of operational excellence, discipline, and long-term value creation.

---

## 🎨 Visual Identity

### Color Palette

Our color system evokes trust, sophistication, and understated confidence. It mirrors the restrained palettes of top-tier institutional investors.

#### Primary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Oxford Navy** | `#0B1020` | Primary background; conveys stability and authority |
| **Gilt Gold** | `#C6A86B` | Accent color; use sparingly for CTAs, highlights, and emphasis |
| **Cloud White** | `#E8ECEF` | Primary text; ensures readability on dark backgrounds |

#### Secondary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Surface Dark** | `#0F152A` | Cards, elevated surfaces, and secondary backgrounds |
| **Steel Gray** | `#A4ACB8` | Muted text, captions, and metadata |
| **Charcoal Line** | `#252B41` | Borders, dividers, and subtle separators |

#### Usage Guidelines

- **Oxford Navy** is the foundation of the brand—use it liberally for backgrounds
- **Gilt Gold** is an accent—reserve for key interactive elements (buttons, links, tags)
- Avoid using Gilt Gold for large areas; it should feel rare and intentional
- **Never** introduce new colors without updating this guide

---

### Typography

#### Font Families

| Use Case | Font | Weights | Fallback |
|----------|------|---------|----------|
| **Headings** | Source Serif 4 | 600, 700 | Georgia, serif |
| **Body & UI** | Inter | 400, 500, 600 | system-ui, sans-serif |

#### Type Scale

| Element | Size (px) | Line Height (px) | Usage |
|---------|-----------|------------------|-------|
| **H1** | 48 | 54 | Page titles, hero headlines |
| **H2** | 36 | 42 | Section headings |
| **H3** | 28 | 34 | Sub-sections, card titles |
| **Body** | 18 | 28 | Default body copy |
| **Caption** | 14 | 20 | Metadata, footnotes, tags |

#### Typography Rules

- **Headings**: Use Source Serif 4 for authority and gravitas
- **Body text**: Use Inter for clarity and modern professionalism
- **Letter-spacing**: Tight for headlines (-0.01em), normal for body
- **Avoid**: Script fonts, decorative fonts, Comic Sans (obviously)
- **Responsive**: Scale down H1 to 36px, H2 to 30px on mobile

---

### Spacing & Layout

#### Spacing Scale (Multiples of 4)

Use these values for margins, padding, and gaps:

```
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px
```

#### Layout Principles

- **Container max-width**: 1280px
- **Container padding**: 32px (desktop), 16px (mobile)
- **Grid gap**: 32px (desktop), 24px (mobile)
- **Vertical rhythm**: Maintain consistent spacing between sections (96px default)

---

### Imagery

#### Style

- **Architectural**: Prefer abstract, architectural, or industrial imagery
- **Color treatment**: Grayscale or desaturated—avoid overly vibrant colors
- **Composition**: Clean, minimal, geometric
- **Avoid**: Stock photos with cheesy smiles, generic handshake images, low-quality graphics

#### Formats

- Use **WebP** or **AVIF** for modern browsers
- Provide **JPEG** fallbacks for compatibility
- Optimize all images (< 200KB for hero images)

#### Sources

- [Unsplash](https://unsplash.com): Architecture, industrial, abstract
- [Pexels](https://pexels.com): Business, technology
- Custom photography (when budget allows)

---

### Motion & Interaction

#### Timing

- **Fast transitions**: 150ms (hover states, focus states)
- **Normal transitions**: 200ms (modals, dropdowns, page transitions)
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out)

#### Accessibility

- Respect `prefers-reduced-motion` for users with motion sensitivity
- Disable animations if `prefers-reduced-motion: reduce` is set

#### Interaction States

| State | Visual Treatment |
|-------|------------------|
| **Hover** | Subtle color shift (e.g., muted → text, or slight opacity change) |
| **Focus** | 2px solid Gilt Gold outline, 2px offset |
| **Active** | Slightly darker background or transform (e.g., translateY(-2px)) |
| **Disabled** | 50% opacity, no cursor interaction |

---

## ✍️ Voice & Tone

### Brand Voice

**Sober. Precise. Institutional.**

We are not consumer-facing; we are professional capital allocators. Our voice reflects operational rigor, long-term thinking, and respect for complexity.

#### Voice Attributes

- **Professional, not promotional**: We inform, we don't hype
- **Confident, not arrogant**: We trust our process without boasting
- **Specific, not vague**: Use concrete examples and avoid buzzwords
- **Measured, not emotional**: Data and outcomes over superlatives

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| **Insights / Perspectives** | Thoughtful, analytical | "Companies that prioritize operational fundamentals outperform peers across cycles." |
| **Case Studies** | Factual, illustrative | "Implemented lean manufacturing, reducing waste by 15% within 18 months." |
| **Approach / Philosophy** | Principled, disciplined | "We underwrite with a balanced view of risk and return, favoring defensible market positions." |
| **Legal / Disclaimers** | Formal, cautious | "Information provided is for illustrative purposes only and does not constitute an offer..." |

---

## 📝 Content Guidelines

### Writing Standards

#### General Principles

1. **Clarity over cleverness**: Prefer plain language; avoid jargon unless standard in PE
2. **Active voice**: "We invest" (not "Investments are made by us")
3. **Short sentences**: Aim for 15-20 words; break long sentences into two
4. **Paragraph length**: 2-4 sentences max for web readability
5. **Oxford comma**: Always use ("sourcing, diligence, and value creation")

#### Word Choice

✅ **Preferred**:
- "We invest," "We partner," "We build"
- "Operational excellence," "Value creation," "Disciplined capital deployment"
- "Long-term orientation," "Sustainable growth," "Risk-aware underwriting"

❌ **Avoid**:
- "Revolutionary," "Game-changing," "Disruptive" (overused, vague)
- "Synergy," "Best-in-class," "Cutting-edge" (buzzwords)
- "Guaranteed," "Always," "Never" (promissory language)
- First-person plural excessively ("we" fatigue)

---

### Compliance & Legal

#### Disclaimers

**Every** insight, case study, and performance reference must include a disclaimer. Use the reusable `<Disclaimer />` component.

##### Standard Disclaimer Language

> "Information provided is for illustrative and educational purposes only and does not constitute an offer to sell or a solicitation to buy any security or investment product. Past performance is not indicative of future results."

##### Case Study Disclaimer

> "This case study is provided for illustrative purposes only. Results are not indicative of future performance, and individual experiences may vary."

#### Avoiding Promissory Language

- ❌ "We will deliver superior returns"
- ✅ "We focus on operational fundamentals to drive durable value"

- ❌ "Our portfolio companies always outperform"
- ✅ "Our portfolio companies achieved notable operational improvements"

---

### Editorial Standards (Insights & Case Studies)

#### Insights

- **Length**: 400-800 words (2-4 minute read)
- **Structure**: Introduction → 2-3 main sections → Conclusion
- **Tone**: Analytical, data-informed, non-promotional
- **Tags**: 2-4 tags per post (e.g., "Value Creation," "Operations," "Strategy")

#### Case Studies

- **Sections**: Situation → Thesis → Value Creation → Outcome
- **Value Creation**: Use bullet points (3-5 specific initiatives)
- **Outcome**: Qualitative only (no IRR, multiples, or specific returns)
- **Disclaimer**: Always include at the bottom

---

## 🎯 Brand Do's and Don'ts

### ✅ Do

- Use restraint and understatement
- Prioritize readability and accessibility
- Cite sources when referencing data or studies
- Update content regularly (stale content erodes credibility)
- Test on mobile devices before publishing

### ❌ Don't

- Use Comic Sans, Papyrus, or decorative fonts
- Add animations for the sake of "coolness"
- Publish content without a disclaimer
- Make performance claims without qualification
- Use emojis in formal content (legal, insights, case studies)
- Overuse superlatives ("best," "leading," "premier")

---

## 🌐 Digital Presence

### Website

- **Domain**: npequities.com
- **Hosting**: Vercel
- **Analytics**: GA4 (with privacy-respecting consent)
- **Maintenance**: Monthly content updates (insights, case studies)

### Social Media (Future)

If/when NP Equities establishes social media:

- **LinkedIn**: Primary channel for thought leadership, firm updates
- **Twitter/X**: Secondary; reserved for brief market commentary
- **Tone**: Professional, informative (avoid memes or overly casual language)

---

## 🛠️ Implementation

### For Developers

- **Design tokens** are defined in `styles/tokens.css`
- **Component library** is in `components/ui/`
- **CSS Modules** enforce scoped styling; avoid inline styles
- Follow the **spacing scale** (4, 8, 12, 16, 24, 32, 48, 64, 96, 128)

### For Content Creators

- Use **MDX frontmatter** for metadata (title, summary, tags, date)
- Write in **Markdown** for body content (H2, H3, paragraphs, lists)
- Add **disclaimers** to all editorial and case study content
- Preview locally (`npm run dev`) before publishing

---

## 📊 Brand Assets

### Logo

- **Wordmark**: "NP Equities" in Source Serif 4, 600 weight, Oxford Navy or Gilt Gold
- **No icon** (wordmark only for now)
- **Minimum size**: 120px width (web), 0.5" width (print)

### Favicon

- Use a simple "NP" monogram in Gilt Gold on Oxford Navy background
- Sizes: 16x16, 32x32, 180x180 (Apple), 192x192, 512x512

---

## 🔄 Updating These Guidelines

Brand guidelines evolve. To propose changes:

1. Draft the proposed change in a new document
2. Share with the team for review
3. Update this file with version number and date
4. Communicate changes to all stakeholders

---

## 📚 References & Inspiration

- **Blackstone**: data-forward, authoritative
- **KKR**: clean insights hub, outcomes-driven
- **Apollo**: editorial polish, filter UX
- **Brookfield**: "backbone of the global economy" framing
- **Advent International**: sector-led storytelling

---

**Questions?** Contact the brand team at [info@npequities.com](mailto:info@npequities.com).

---

**Last Updated**: January 2025
**Version**: 1.0.0
