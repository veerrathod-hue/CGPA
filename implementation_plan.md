# Implementation Plan - Improve About Section Layout

The goal is to reposition the "About" section to the end of the landing page, remove the CTA button block, and integrate it into the `SideNav` scroll tracking while refining its visual hierarchy to match the Denqid aesthetic.

## Proposed Changes

### 1. Reposition Section in `App.tsx`
- Move `<AboutSection />` to follow `<Resources />` and precede `<Footer />`.
- Ensure proper spacing between the final sections.

### 2. Update Scroll Tracking in `SideNav.tsx`
- Add `{ id: 'about', label: 'About' }` to the `sections` array.
- This ensures the section is highlighted in the navigation dots during scroll.

### 3. Refactor `AboutSection.tsx`
- **Identity**: Change the tracking ID to `about` (if not already consistent).
- **Cleanup**: Delete the "Process Callout" block (lines 74-94) which contains the "Jump to Top" button.
- **Visual Polish**: 
    - Update the "Architecture" chip/label to "About the Project" or similar for better clarity.
    - Ensure the 4-card grid feels like an "Outcome/Value" summary which fits naturally at the end of the page.
    - Use subtle micro-animations (Framer Motion) for the cards.

### 4. Layout Verification
- Check responsive behavior at mobile/tablet/desktop.
- Verify scroll tracking active states.
- Ensure no broken layouts after removing the callout block.

## Files to Touch
- `src/App.tsx`
- `src/components/layout/SideNav.tsx`
- `src/components/landing/AboutSection.tsx`

## Risks
- **Section ID conflict**: If other sections are missing IDs, scroll tracking might behave unexpectedly.
- **Content Flow**: Moving "About" to the end might leave a "gap" in the middle of the landing page storytelling; however, the user explicitly requested this.

## Verification Checklist
- [ ] About section appears after Resources.
- [ ] No button at the bottom of About section.
- [ ] SideNav shows "About" label when active.
- [ ] All 4 cards are responsive.
- [ ] Animations are smooth.
