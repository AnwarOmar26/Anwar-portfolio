# Anwar Omar — design system

Technology portfolio. Main action: view selected engineering projects. Audience: engineering teams, collaborators, and prospective employers.

The visual idea is an engineering field notebook: an oversized personal introduction balanced by a precise isometric systems diagram, followed by project-specific interface studies, a personal portrait, and expandable experience notes. At the user's request, the palette now shares Foxvoid's copper, cream, and charcoal. The personal name, typography, page layout, and diagrams remain Anwar's portfolio identity.

## Tokens

Light: Foxvoid cream `#f5eee1`, ink `#2a2b2f`, muted `#665f58`, rule `#d6c9b9`, brand copper `#b05a36`, accessible darker copper for small accent text, panel `#ece2d4`.

Dark: charcoal `#121619`, ink `#faf7f3`, muted `#bbb3a8`, rule `#3d3833`, copper `#e1a17e`, panel `#1b2024`.

Space Grotesk is locally hosted. Main content has a 1320px maximum and 56px desktop / 20px mobile edges. Project compositions alternate 7/5 and 5/7 columns before converging at smaller screens. Typography and spaces carry hierarchy; outlined tags identify technologies. Project frames and button offset shadows add a small editorial accent. The Foxvoid logo appears only within its actual project screenshot.

## Motion

The hero is prepared before first paint, waits for the display font, and uses a short pixel-based GSAP entrance with a readable delayed-script fallback. Hero and project entrances replay on every viewport re-entry, scrolling down or up. Project images use an 18px lift and a restrained mask opening; their text stays stationary. Skill categories use icons, a copper border trace, active-row emphasis and staggered technology chips, replaying on re-entry. Labels stay stationary while the icons and chips provide motion. Section dividers draw as they enter view. The portrait settles from 1.055 scale to 1 during its scroll passage, contained within a fixed frame. A thin reading-progress line follows the page, and the original about-section rule remains scroll-linked. Native experience disclosures refresh trigger positions when page height changes. Hover and disclosure transitions remain brief. All content is server-rendered and visible without JavaScript. Reduced motion removes the scroll choreography and progress line. All GSAP contexts, media queries, and event listeners are cleaned up on unmount. No perpetual animation, WebGL, scroll interception, or heavy 3D runtime.

## Voice and facts

Reference update: https://yehia.tech/ar/masterclass/ai-for-software-engineers was reviewed as a rendered page. Adapted ideas are bold framed media, an original hand-drawn underline, pressed button feedback, and a connected journey motif. The experience rail fills as you scroll and highlights visible roles. The reference's page composition, copy, illustrations, and winding course-road graphic are not reused. Reduced motion shows the underline and experience rail statically.

First-person, concise, technical, and unembellished. Sources: two CVs and the user's updated project brief. No invented outcomes, responsibilities, phone number in visible page text, or unverified profiles. Concepts are identified explicitly, including the distinction between planned and implemented security research.
