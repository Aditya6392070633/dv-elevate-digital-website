# Release verification

Tested 3 December 2026 against the generated production files.

| Check | Result |
| --- | --- |
| Original URL coverage | All 111 original sitemap paths retained. The new sitemap contains 117 public paths. |
| Chromium layout and content | All 117 public pages and the 404 page passed at 320, 390, 768, 1024, 1440 and 1920 CSS pixels. |
| Firefox and WebKit | Fourteen pages covering the main page types passed at 390, 768 and 1440 CSS pixels in each engine. |
| Link and image checks | Checked the rendered links and local image paths. The browser decoded page images. Full-size portfolio screenshots remain available in the viewer. |
| Navigation and content controls | Desktop and mobile navigation, service dropdown, direct service links, portfolio and concept filters, project dialogs, Escape dismissal, grouped client deliverables, blog filters and FAQs passed. |
| Enquiry flow | Required fields and email validation, service preselection, editable brief, encoded email and WhatsApp drafts and the copy fallback were checked. The test did not send a message. |
| Team | The Founder, Managing Director, Head of Technical and Senior Developer each have a single profile image. Supplied portraits retain their complete aspect ratios. |
| Accessibility | Automated axe-core checks passed on 11 representative pages for the selected WCAG A/AA rules. Keyboard menu and dialog interactions were exercised separately. |
| Performance changes | The public image collection went from 66,702,693 to 15,134,541 bytes, including responsive variants and the new portraits. Pages have pre-rendered HTML, route-specific JavaScript and local images. |
| Build and lint | Production build and project lint passed. |

The browser suite runs against the production files in isolation. Results cover the packaged site. Email inbox delivery, third-party service uptime, field performance and deployment on the live domain depend on the visitor’s applications and hosting environment.
