# CareConnect prototype iteration

The prototype iteration request approves the changes below. Figma provides the underlying layouts, components, and tokens.

- [x] 01. Member Find childcare navigation opens the homepage. Its hero has View my matches, a secondary Find childcare modal action, no ZIP field, matching guest vertical spacing, and a 16 px column gap.
- [x] 02. Account settings and its Care needs & priorities subtext share one full-width action. Log out is also full width, with row-level hover and focus.
- [x] 03. The guided flow fits the viewport with Back and Next visible while content scrolls.
- [x] 04. A newly created account starts with an empty board.
- [x] 05. All board columns support card drag and drop, movement arrows are removed, and the instruction reads “Drag cards.”
- [x] 06. Add a daycare opens My matches.
- [x] 07. Provider comparison checkboxes start unchecked on matches and search results.
- [x] 08. Map views fit the viewport, only the results pane scrolls, and dragging pans the map and geographically anchored pins together.
- [x] 09. Sign-up completion fills the viewport and centers its content.
- [x] 10. ZIP From label and readout match the birth month label and field styling.
- [x] 11. The ratings show 1 as Lowest priority and 5 as Highest priority above the first row in Gray 700 caption text.
- [x] 12. Care types start unselected and require a choice, with inline error and accessible focus.
- [x] 13. Right now is the default care timing. Birth month and year start empty with select placeholders and have inline validation and accessible error focus.
- [x] 14. Add another child uses a plus icon button with an accessible name.
- [x] 15. Removing a child requires confirmation with Cancel on the left and a red Remove action.
- [x] 16. The budget slider labels every discrete tick, shows $100 or less and $700+, and places / week next to the bold price.
- [x] 17. Priorities start unselected and require a choice in every row with inline error and accessible focus.
- [x] 18. Guided completion starts at the top with a larger bordered and shadowed “We’ve found # caregiver matches” summary.
- [x] 19. The header stays on screen while scrolling.
- [x] 20. React navigation uses real browser history with Back and Forward. The follow-up in item 34 removes the breadcrumb links.
- [x] 21. Each board card’s three-dot popover opens its provider or asks for confirmation before removing it from the board.
- [x] 22. Every Compare providers action appears only when at least two providers are selected and shows the selected count.
- [x] 23. Content gutters are 16 px below 576 px, 32 px from 576 px to 1199 px, 48 px from 1200 px through 1400 px, and 72 px above 1400 px. The header keeps its own spacing.
- [x] 24. Daycare cards use a secondary View daycare button.
- [x] 25. Clicking outside any modal dismisses it.
- [x] 26. Truncated review text fades to white without a drop shadow.
- [x] 27. Back and Next sit in a sticky white footer with the header’s border on the top edge.
- [x] 28. Child rows have a 32 px gap.
- [x] 29. Search results place the map toggle to the right of the title and the compare action to the right of filters, with a minimum 64 px gap and no extra inset around the filter pills.
- [x] 30. Search results cards are as tall as the tallest card in the list.
- [x] 31. Keep the sticky header to one row at every width. The full navigation fits inline on wider screens and moves into a three-line Menu button at the left at compact widths.
- [x] 32. Remove the guest homepage ZIP field. Find your matches and the guest Find childcare navigation open the same first step.
- [x] 33. Use the regular sticky header during guided preferences. Place the shared From label and ZIP input beneath the mileage counter for guests and members. Align the field with the care options and use the subdued “Zip code” placeholder. Require a valid five-digit ZIP before continuing.
- [x] 34. Remove the visible breadcrumbs throughout the app and retain browser Back and Forward for pages and guided steps.

## Design references

- Homepage spacing and hero controls come from the [guest hero](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=469-4226) and [member hero](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=613-10692). The request sets equal vertical spacing and a 16 px member column gap.
- Wizard details use the [birth month field](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=430-5697), [child rows](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=584-8706), [rating row](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=332-5183), and [status colors](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=353-282). The later request sets the white footer and its top divider.
- Items 32–34 record the November 26 follow-up to the [guest hero](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=469-4226), [guest first step](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=404-3990), [member first step](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=584-8585), and [guest header](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=334-5679).
- The updated results, board, and reviews build on the [member results](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=662-5827), [map results](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=477-4589), [board card](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=606-10113), and [review fade](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/?node-id=566-9057). The prototype map pans within the existing Mentor artwork.

## Verification

- Ran lint, the production build, and the Git whitespace check. Exercised signup, browser Back and Forward, breadcrumb navigation, validation focus, the board, opt-in comparison, and provider map previews in isolated Chromium.
- Measured gutters at 575/576, 1199/1200, and 1400/1401 px. Checked equal card heights, the filter row spacing, the white footer border, the 32 px child-row gap, and map previews from narrow phone through desktop.
- GPT-6.2 Astra with medium reasoning independently reviewed all 30 items in two passes. Corrected the clipped map preview, touch drag edge scrolling, expanded-review back navigation, ZIP field weight, and board and breadcrumb selectors. The second pass confirmed these fixes and items 22–30.
- For items 32–34, the production build passed browser checks for both guest entry points, header consistency across steps, stepper Back and browser Back and Forward, keyboard validation, leading-zero ZIP retention, guided signup, and signed-in care settings. Measured the field alignment and footer placement from 320 px phone through 1440 px desktop and checked ZIP access at a zoom-equivalent 720 × 450.
