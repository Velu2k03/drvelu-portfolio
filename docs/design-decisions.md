# Velu Murugan portfolio decisions

This is the current implementation. The original brief focused on clients and employers, recognizable examples, the personal mark, a searchable library and a playful option. These choices describe how the design interprets that brief.

| Decision | Implementation and reason | Alternatives considered |
| --- | --- | --- |
| Opening | Keep the real portrait and a compact greeting. The next line names both roles and the next sentence explains what a business owner can hire Velu to do. | Full-screen portrait, blue duotone, tool names or job title alone |
| Color | Use the V’s red on the primary contact action, the service icons and active controls. Charcoal text and a silver portrait background pick up the stethoscope. Red on white is darkened for contrast. | Warm peach portrait, pine and apricot theme, red backgrounds |
| Identity | Show the full mark in the header, footer and favicon. Keep the white backing to preserve the dark outline in night mode. | The V alone for small icons or a text-only signature |
| Typography | Keep Manrope and load it locally. Tight headings, fine separators and a centered 960 px reading area leave room for real work near the top. | Public Sans, editorial serif, full-width oversized lettering |
| Navigation | Work leads to live sites. Projects leads to hands-on examples. The résumé remains visible outside the mobile menu. | All links wrapped on two rows, a fixed bottom bar or competing contact buttons |
| Service descriptions | Each of three short descriptions names something a customer or employee can do. The technical details follow the examples. | Pricing tiers, lists of tools or an autoplay carousel |
| Work order | Open with Basta Mabango, the credited Shopify client project. Follow with Sellowav, the owner’s web app. Keep those roles explicit. | Sellowav first, a combined client list or an undifferentiated project grid |
| Project colors | Keep Basta Mabango’s teal and Sellowav’s amber and dark tones inside their showcases. Use the requested spelling Sellowav in the portfolio text and retain the original wordmark in the product. | Recoloring every image red or changing the entire page palette for every project |
| Visual proof | Use actual shop collection and app export screens. An enlarged view switches between desktop and mobile. The phone moves slightly with scrolling, with a static reduced-motion version. | Live third-party embeds, homepage-only images or stock mockups |
| Project previews | Let visitors change a price, assign availability, ask a handbook question or split a bill. State that these are samples. Keep project code in a disclosure. | Read-only screenshots, prompting visitors to supply real data or requiring live AI services |
| Play | Four labeled buildings provide a second route through the projects. The visit count stays on the page. | A timed puzzle, mandatory game or a leaderboard |
| Library | Offer seven searchable entries on the homepage and a shareable resources page. Lead with an on-phone shopping checklist and include copy controls. | A gated newsletter, a long blog feed or tools alone |
| Career history | Keep the full timeline and skills within reach on the homepage and expand them on About. | A résumé-only site or an always-expanded chronology above client work |
| Contact | Let a visitor prepare and copy a draft locally, review it and choose when to send. Preserve direct email, phone, GitHub and the video introduction. | A hosted form, required budget field or unverified calendar and messaging links |
| Theme | Default to light and remember the reader’s choice of theme. | Force dark mode or switch automatically with the operating system |

## UI skill selection

| Option | Decision |
| --- | --- |
| Use existing | Chosen. Impeccable and Taste guided the layout and typography. Better UI, UI UX Pro Max and Scroll Craft informed controls and motion. Antislop UI and Human informed the separate review. |
| Extend a skill | The site’s specific color, content and typography choices belong in DESIGN.md. No shared skill edits were needed. |
| Create a skill | The installed skills already covered this work. No extra package was added. |

## Local verification

The production build uses the local Manrope font. Chromium review covered widths from 320 to 1440 px, desktop and mobile project views, light and dark modes and keyboard access. The project demonstrations run in the browser on sample data. No client data, live AI calls, booking service or automatic email submission is involved.

## 3D studio revision

The studio replaces the original static homepage opening and its separate work gallery. The Resources, About and full Projects routes remain available as conventional reading pages.

| Choice | Why | Other options considered |
| --- | --- | --- |
| Setting | A model of a workspace ties the 3D experience directly to the work on the monitor. The red chair, articulated lamp and silver desk borrow from Velu’s logo. | An abstract rotating V, a city to explore or a rendered introduction video |
| Camera | Start at a three-quarter view. Move to monitor height for the two projects, crossing to the opposite side for Sellowav. Native scrolling also runs the camera move in reverse. | A fixed front view, a scroll-controlled video or free walking with keyboard controls |
| Composition | Place the name, portrait, plain-language offer and contact beside the studio. Keep real text separate from the scene so the links work during loading. | Put the whole portfolio on the virtual monitor or add a start screen |
| Interaction | Drag the workspace, tap the screen to move through the work, and use the lamp to switch between a day and evening lighting setup. Keep normal links and a theme button as alternatives. | A spinning model without controls, a long onboarding overlay or a points-based game |
| Phone layout | The studio stays above the project descriptions and horizontal drags turn it. Vertical swipes scroll the page. | Shrink the wide layout or show a static mobile hero |
| Accessibility | Use keyboard rotation and reset, let Enter advance the studio, and honor reduced motion with discrete camera poses. Show the studio render and real project screenshots when WebGL is unavailable. | Require WebGL or play a looping animation on every device |
| Rendering | Combine static parts by material, reuse the shadow map and draw on input instead of running a permanent animation loop. Keep the project screenshots on local textures. | Load a complete game engine, request live pages from within the model or render continuously |

## Silk studio and repository guide

The opening is for clients deciding whether to explore a store or an app. The guide is for people looking up a tool. The studio uses more color and motion, while the guide keeps the portfolio’s regular reading width and controls.

| Decision | Reason | Other options considered |
| --- | --- | --- |
| E with two red and white layers | The logo supplies the accent. React Bits Silk shapes the folds. Floating Lines adds fine highlights along the bottom. The strongest color follows the PC so the opposite column stays readable. | A soft studio glow, B dark rim lighting, C drafting grid, D cut paper, or teal and amber backdrops per brand |
| Project colors | Keep teal and amber inside the real product previews so the store and app are easy to distinguish. The visitor can switch the surrounding room to charcoal. | Recolor every screenshot, or change the page theme automatically |
| Movement | One continuous desk crosses the page with the camera. The text fades before the crossing, then the new project appears on the other side. Normal scrolling also goes backwards. | Cut between three scenes, rotate a fixed desk, or animate the camera alone |
| Controls | Keep the rotation controls and chapter links on small light or dark surfaces so labels remain readable over moving folds. Underlines show location, arrows indicate direction or an external destination. | Float bare icons on the waves, or use a separate fixed control bar |
| Mobile | Keep the monitor above the text. Use the change in viewing angle as the directional cue so a thumb can scroll or tap a project without following a moving target. | A full lateral sweep, a tiny desktop layout, or a static poster |
| Motion budget | Load the ambient layers after the model. Limit background redraws and let them rest after 3.6 seconds without interaction. Reduced motion keeps a still background and changes the view directly. | Continuously render both shaders, add a looping video, or only use gradients |
| Reading | Reuse Manrope, the existing page width and narrow reading column. Cards put the owner and licence near the title, followed by purpose and use. Equal positions make comparisons faster. | A dense table, accordion list or one long article |
| Filtering and copying | Keep one clear selection and a result count. Confirm copying only after clipboard success. A text area allows manual copying if permission is denied. | Dropdown, multi-select tags or automatic clipboard access on load |
| Source integrity | Preserve Leo Hartman’s credit and reel. Mark the seven alternatives with the original unavailable paths. Limit the agent prompt to three references and the requested licence families. | Include broken links, omit missing entries, or publish a shorter list |
| Personal picks | Velu confirmed Impeccable for layout critique, shadcn/ui for keyboard-friendly controls and Motion for transitions. The writing describes intended use. | First-person testimonials or an unranked list |
| Discovery | Link the guide from Resources and its homepage section. Keep the existing main navigation. | Add another navigation item or a new blog route |

### Source record

The two React Bits backgrounds use [Silk](https://reactbits.dev/backgrounds/silk) and [Floating Lines](https://reactbits.dev/backgrounds/floating-lines) from [the reviewed revision](https://github.com/DavidHDev/react-bits/tree/9dccc7e0f435e05c78c1464bce375cd37281b7d1/src/ts-default/Backgrounds). The portfolio owner approved the MIT + Commons Clause exception for these components. The notice is retained in public/react-bits-license.txt. Layout, rendering cadence and the shape of the fabric were adapted for this studio.

The repository links and licences were checked on GitHub on 31 December 2026. The seven original URLs below returned HTTP 404. The approved alternatives are independent references.

| Supplied path | Working alternative |
| --- | --- |
| looselie/LooseLeaf | [kevintngo/looseleaf](https://github.com/kevintngo/looseleaf) |
| gxuri/tegaki | [gkurt/tegaki](https://github.com/gkurt/tegaki) |
| 0xTaoZ/ascii.rest | [bas3line/ascii](https://github.com/bas3line/ascii) |
| patternize-ai/patternize | [btmills/geopattern](https://github.com/btmills/geopattern) |
| jmswrnr/glsl-studies | [gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies) |
| jeffreyhuntley/pixelcore | [xikhar/pixelcore](https://github.com/xikhar/pixelcore) |
| aarondill/rain | [SardineFish/raindrop-fx](https://github.com/SardineFish/raindrop-fx) |

### Additional React Bits decisions

| Decision | Reason | Alternatives considered |
| --- | --- | --- |
| [Waves](https://reactbits.dev/backgrounds/waves) on project demos | Fine red lines continue the studio palette while leaving the inputs on plain backgrounds. The canvas mounts close to the viewport and stops drawing at rest. | Another full silk scene, a grid of dots or a static divider |
| [Spotlight Card](https://reactbits.dev/components/spotlight-card) on demos and the guide link | The edge follows the pointer to show where visitors can interact. Reference cards in the guide stay lightweight. | A separate animated surface on each of the 19 cards or a constant glow |
| [Magnet](https://reactbits.dev/animations/magnet) on Explore my work | A maximum five-pixel shift draws attention to the first action. The contact and navigation links stay still. | Move every link, or use a replacement cursor |
| [Blur Text](https://reactbits.dev/text-animations/blur-text) on Try my projects | A brief reveal introduces the hands-on section. The existing Framer Motion installation supplies the animation. | Type out every heading, animate the biography or add another runtime |
| Effect density | Use three background components across two sections. Stop decorative motion during reading and respect the operating system's reduced-motion setting. | Stack every shader at the top, or animate under the whole guide |

The four additional components are adapted from the same React Bits revision and covered by the same licence notice. The portfolio uses the existing Next.js, React, Three.js and Framer Motion dependencies.

## Earlier preview — Silk and mosaic

This revision supersedes the earlier studio control and Floating Lines decisions.

| Decision | Reason | Other options considered |
| --- | --- | --- |
| Layer [Silk](https://reactbits.dev/backgrounds/silk) with [Holo Mosaic](https://reactbits.dev/backgrounds/holo-mosaic) | The reference combines an image with reflective tiles. A translucent pearl mosaic over red fabric brings that depth into the brand. The texture fades toward the reading column. | Acid Squares under colored lights, a static pattern or keeping Floating Lines |
| Keep the workstation unobstructed | Scroll, drag, lamp and monitor interactions work directly. Keyboard users retain arrow keys, Home and Enter, with instructions in the canvas label. | Keep both strips, hide them until hover, or remove rotation altogether |
| Separate previews from the homepage | The monitor already shows the project. The text button opens an accessible viewer. Full thumbnails stay on Projects. | Show the same image twice, or remove the gallery entirely |
| Lead with Shopify and the visitor’s outcome | Group the two job titles on separate lines. The introduction explains how stores, apps and automation help a team. | Lead with automation terminology or use a sales slogan |
| Hierarchy and color | Keep local Manrope and a smaller headline, darken secondary text, use red for project credits and keep form inputs at least 16 px. | Larger display type, a new font family, grey credits or additional project colors in the surrounding page |
| Scroll timing | Ease the side change over more of the scroll and coordinate the copy with the actual camera position. Reduced motion uses direct view changes. | Force scroll snapping, animate a fixed timeline or switch the screen without moving the desk |
| Page identity | Use a single public origin for canonical, Open Graph, structured data, sitemap and robots links. Keep the older apps path as a redirect. | A shared homepage preview, the staging domain, or indexing duplicate content |

Holo Mosaic is adapted from [the approved React Bits revision](https://github.com/DavidHDev/react-bits/tree/9dccc7e0f435e05c78c1464bce375cd37281b7d1/src/ts-default/Backgrounds/HoloMosaic). The notice remains in public/react-bits-license.txt. The studio uses two background layers, with the separate Waves treatment around the demos.

## Current local review

The two layers in each version sit behind the same workstation and follow its position. The square treatment from the previous preview is retired. The live choices use query parameters so the public navigation stays clear.

| Choice | Reason | Other options considered |
| --- | --- | --- |
| A · Silk + Waves at / | Fine white contours pick up the curved cable and red lamp. The strongest color sits behind the desk, away from the headline. This is the default. | B for larger light trails, C for a mostly white background |
| B · Silk + Floating Lines at /?background=trails | Wider red folds and fewer bright lines make the scene more dramatic. | The early version used nearly invisible points. A tangent-based width calculation keeps the curves continuous on software WebGL. |
| C · Waves + Floating Lines at /?background=wire | Red linework and dotted arcs leave open white space around the model. | Denser, more tightly twisted curves competed with the plant and chair. |
| Guide artwork | The same small set of type, color, line and volume studies connects the Resources link to the article. It sits beside the title on wide screens and below the introduction on phones. | A stock screenshot, a logo collage, or an illustration above the title |
| Icons | Each of the 19 repositories gets a symbol for its purpose. The four demos, resource types and work history use the same line weight. Text labels remain visible. | Repeated GitHub logos, emoji, or a different color for each category |
| About | Use the existing formal portrait beside the availability and location details. A tighter crop keeps the face visible on phones. | Repeat the small hero avatar or use a full-width portrait |
| Source presentation | The displayed credit and reel link were removed at the owner's request. The guide keeps the seven replacements explicit and makes no claim of discovering the list. | The earlier version used a prominent attribution paragraph. |
| Preview access | Provide three direct links and a local screenshot gallery. Reduced motion disables both background animations. | An on-page switcher would put controls back over the scene. |

Source record for the original list: [Leo Hartman, Gen AI Lab](https://www.facebook.com/share/r/1ARyAPuKq7/). The summaries and use cases were written for this portfolio.
