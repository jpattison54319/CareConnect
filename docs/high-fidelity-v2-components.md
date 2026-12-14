# CareConnect V2 reusable component inventory

[Figma V2](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=332-3473) · [Components frame](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=332-4873) · [Design system](https://www.figma.com/design/q1EW7VHzuIUzCPyVTVsyWs/CaitlinZimmerman-JamesPattison_Project2_ARTGR5300-2?node-id=351-6383) · [V2 screens, interactions and jobs](high-fidelity-v2-jtbd.md)

JP owns all reusable React components, their tokens, assets and public APIs. Put domain-independent primitives in `src/design-system/` and domain-specific presentations in their owning feature directories. Feature owners assemble them with feature-specific routing, data and state. For implemented React exports, typed props and working examples, follow the [12 library stories](jira/CC-100.md#component-library). The Figma labels and node IDs identify the reference designs.

## How the pieces fit

| Layer | Responsibility |
| --- | --- |
| Theme and assets | Extend the existing `ThemeProvider` and design-system token contracts using V2 Figma colors, system status, typography, and measured layout values. Inventory Figma icons and brand assets for their documented uses. |
| Primitives | Build token-backed text, actions, fields, controls, and small indicators. Extend the existing `Button` and `TextField` where their public contracts fit. |
| Compositions | Combine the same primitives into headers, cards, guided steps, dialogs, comparison, map and board presentations. Pass content and interaction callbacks through typed props. |
| Features | Assemble presentations into routes and connect controlled values, selections, transitions, local account/session data and mock provider records. |

`Text` takes `children`, a `variant` from the typography scale and an optional `as` for the semantic element. For example, `as="h2"` can use a different visual heading variant where the screen calls for it. An optional `tone` selects a semantic foreground token. Use Baloo 2 and Atkinson Hyperlegible Next where specified and preserve Figma’s line heights, weights and wrapping. Source frames and screen instances determine layout, copy and visual states. Questions about behavior or conflicting instances remain in the [V2 design decisions](high-fidelity-v2-jtbd.md#design-decisions-needed-before-completing-affected-jobs).

## Components frame inventory

The 40 rows account for all 41 direct entries. S36 groups the separate Tab and TabGroup nodes. Several other rows describe state examples or nested parts of a React component.

| ID | Figma entry and node | Proposed implementation |
| --- | --- | --- |
| S01 | Option · `332:4874` | `Option` for the choice appearance and selection states shown in the source. Let the enclosing field define the selection semantics. |
| S02 | Long DC Tile · `351:6416` | `DaycareCard` direct-result variant with provider identity, care details, tuition provenance, availability and actions. The current guest and member lists both use a 705 × 195 instance. |
| S03 | Daycare card  Signed-in · `391:969` | Component-frame example of a 705 × 212 Long DC Tile override `391:970`. Record its differences from the current result-list instances and scope any extra treatment to this example. |
| S04 | Header / Member · `332:5558` | `SiteHeader` member composition using shared branding, member nav and profile menu trigger. |
| S05 | Header / Guest / Light · `334:5679` | `SiteHeader` light guest appearance with guest navigation and its available entry actions. |
| S06 | Header / Guest / Dark · `406:4060` | `SiteHeader` dark guest appearance for the corresponding surfaces. |
| S07 | Miles Counter · `406:4036` | `MilesCounter` controlled numeric distance selector with the observed display and interactions. |
| S08 | Tracking / Daycare Card · `606:10113` | `TrackingDaycareCard` using shared identity, board status and the movement actions in A24. In the current board instances the name/menu region opens the given provider’s profile. Supply a provider-keyed action. The independent ellipsis behavior is tracked under D13. |
| S09 | Comparison / Detail Row · `332:5144` | `ComparisonDetailRow` with one criterion label and a provider value per slot. |
| S10 | Profile menu · `332:5145` | `ProfileMenu` trigger and menu surface with the authored items and open state. |
| S11 | Zip Code · `332:5169` | `ZipCodeField` using the shared text input with ZIP semantics. Its standalone 332 × 48 source illustrates interaction states. The guest and member heroes use a 180 × 70 Input Field instance, which supplies their presentation. |
| S12 | Blinking Cursor · `332:5164` | Reference for the focused field. Use native editing and caret behavior for the browser text input. |
| S13 | _Rating Pill · `332:5178` | `PriorityRatingOption`, the selected/default numeric choice inside `PriorityRatingRow`. Keep the rating group label and accessible value available to each choice. |
| S14 | Rating Row Branded · `332:5183` | `PriorityRatingRow` for a labelled preference and its 1–5 selection. |
| S15 | Slider · `332:5232` | `Slider` with the authored track, two handles, two value labels and range variants. The step-specific budget control uses S23. |
| S16 | Button · `334:5689` | `Button` covers primary, secondary and tertiary appearances, each with text, leading-icon and icon-only content in default and pressed states. An `IconButton` wrapper can enforce an accessible name for the icon-only variant. |
| S17 | Field / Care type · `346:833` | `CareTypeField` uses the shared select field where its open/closed trigger and menu styling match. Preserve the four selected values and their open variants. |
| S18 | Hero · `347:6321` | `SearchHero` composition for the authored search entry surfaces. |
| S19 | Header / Navigation / Member · `351:6361` | `HeaderNavigation` member items and authored active state. |
| S20 | Filter pill/Default · `386:837` | `FilterPill` for the applied criterion and its authored remove affordance. The feature supplies the label and removal action after D06 is resolved. |
| S21 | Compare selection · `391:931` | `CompareSelection` affordance and selection state on applicable result cards. |
| S22 | Header / Navigation / Guest · `398:1095` | `HeaderNavigation` guest items and states. |
| S23 | Budget Slider · `404:3841` | `BudgetSlider` is the discrete single-handle weekly control with the authored stops and `700+` display. Share track or thumb styling with S15 where the actual specifications agree. |
| S24 | Progress Bar Dark · `408:4373` | `WizardProgress` dark examples and step states. |
| S25 | Progress Bar Light · `408:4411` | `WizardProgress` light examples and step states. |
| S26 | Progress Bar · `408:4469` | `WizardProgress` shared step structure and nested states. Compare both color examples against screen instances. |
| S27 | Dropdown - Birth Month · `430:5697` | `BirthMonthSelect` with authored menu choices and states, composed from shared select presentation. |
| S28 | Dropdown - Birthday Year · `430:5827` | `BirthYearSelect` with the authored 2015–2026 list and states. |
| S29 | Daycare / Board action · `481:1410` | `SavedProviderAction` with Not saved, Saved and Menu open variants and callbacks for save, view board and remove. The tracking card has its own movement and management controls in A24. |
| S30 | Map / Daycare marker · `484:1643` | `DaycareMarker` with closed/open lettered pin and provider preview content when open. |
| S31 | Map / Mentor example · `484:1648` | Reference for composing the map presentation. Record which visual elements appear in the actual V2 screen. |
| S32 | My matches match · `502:6933` | `DaycareCard` match variant. The source is a full result card with provider image, details, actions and a nested `MatchIndicator` in three authored score bands. The feature supplies the score and band under D07. The current My Matches and first four guest map cards open the provider from the name, photo or View daycare action. |
| S33 | Map / Match score block · `527:2251` | `MapMatchScore` for the score pin and preview in open/closed states across three authored score bands. |
| S34 | Map / Match score block/Map/Mentor matches example · `528:2142` | Reference arrangement for map match scores. Use the actual result/map frames to determine where to apply it. |
| S35 | Daycare / Hours · `575:2338` | `DaycareHours` for the authored hours states and layout. |
| S36 | Tab (and TabGroup) · `566:8861` and `566:8875` | `Tab` within `TabGroup` for the authored tab styles and enclosure. The four tab instances are in the component example. Confirm product placement and any missing interaction states before wiring tabs to a screen. |
| S37 | Input Field · `556:7846` | `TextField` variants, reusing the existing primitive with authored inputs and states. |
| S38 | Parent Review · `566:9079` | `ParentReview` card, including rating, text and the authored review variants. |
| S39 | Add to board · `566:9833` | `AddToBoard` action with its authored states. The feature supplies current membership and the action callback. |
| S40 | Map Info Card · `691:6978` | `MapInfoCard` composes pin and selected-provider preview. Cover Rest, Spin 1, Spin 2 and Active in Green, Yellow and Red. Preserve provider identity across the map-to-profile handoff under D08/D09. |

`566:9026` (`Rating=5 Stars`) is the sibling reference for the `StarRating` review display. The `ABCNewtonCradle` animation comes from sibling set `376:1059` and appears in all three app loading frames. Its standalone preview `376:1068` is also the recorded Figma starting point. D16 covers the app journey starting points.

## Additions from the screen audit

Each addition is a proposed extraction of an observed screen pattern or a foundation needed to render it. Feature owners can keep unique copy and single-screen layout in their own feature modules.

| ID | Addition | Evidence and reason |
| --- | --- | --- |
| A01 | `Text` | Design system typography `353:392` and headings, labels, prices and body copy across all screen groups. Centralizes typography while keeping DOM semantics appropriate to each use. |
| A02 | `Icon` and shared brand assets | Guest and member headers `332:5559`, `613:10689`, profile `332:3887` and board `332:4027`. Reuses the actual icon and branding assets across controls and surfaces, including identification of decorative vs labelled uses. |
| A03 | `FormField` and `SelectField` | Auth `556:7507`, advanced search `613:10767` and `344:6107`, date-of-birth `440:6086`, and inquiry `591:9572`. Share label association and documented helper copy. Use a common select trigger, choice list and keyboard behavior where the care-type and birth-date treatments align. The inquiry Message instance `591:9948` shares the Input Field appearance. |
| A04 | `Dialog` and `DialogHeader` | Advanced search `638:4111`, `613:10767`, inquiry `591:9572` and confirmation `602:9983`. Share overlay framing, close/focus behavior and authored sizes. Search and inquiry headers repeat title, description and a 48 × 48 close control in `638:4113`, `613:10769` and `591:9906`. Preserve their wrapping and the confirmation’s separate close placement. Route and overlay actions follow D05/D12. |
| A05 | `AccountForm` | Full-page guest/guided signup and login `556:7507`, `556:8128`, `584:8629`, `584:8652`. Reuses the input and submit layout, the Google call-to-action and the divider with “or.” Use the shared `TextField` with password input semantics for password and confirmation. |
| A06 | `WizardLayout`, `WizardStepHeading` and `WizardActions` | Both guided flows, including `404:3990`, `406:4108`, `473:7155`, `584:8585`, `584:8681` and `584:8695`. Composes banner, progress, heading and the recurring navigation/action layout. Keep authored differences between steps. |
| A07 | `ChildBirthDateRow` and repeating child group | Guest `440:6086`, `440:6367`, `556:3026` and account-first `584:8758`, `584:8706`, `584:8730`. Shares month/year pairs, numbering and visible add-child treatment across one-, two- and three-child states. |
| A08 | `PriorityRatingGroup` | Guest `556:3650` and account-first `584:8611`. Reuses the eight labelled rating rows and their layout. The owning feature supplies values and behavior. |
| A09 | `QuickSearchForm` | Guest `332:5559`, member `613:10689` and guest map entry `584:9488`. Shares ZIP input and primary action. The skip-signup variant also shows `MilesCounter`. Preserve the form layout in each context. |
| A10 | `SearchCriteriaForm` and child-age fields | Guest `638:4111`, member `613:10767` and archived guest `344:6107`. Reuses the criteria fields between the dialog and full-page variants, including child age, start date and schedule. |
| A11 | `ResultsToolbar` and `DaycareCardList` | Guest `380:6547`, member `662:5827`, matches `332:3572` and map `477:4589`. The direct-result toolbar shares applied filters and Map/List controls. Both direct results and matches share the provider list with authored card variants and the Compare providers entry action. |
| A12 | `MapResultsLayout` and marker collection | Guest map `477:4589` and member match map `332:3572`. Compose the live Mentor basemap, provider list, and authored markers. Feature code supplies the selected provider ID and actions. The lettered and scored Mentor examples supply asset and marker references. |
| A13 | `LoadingResults`, `ABCNewtonCradle` and `EmptyMatches` | Loaders `643:4389`, `643:4666`, `643:4770`, animation `376:1059`, and pre-onboarding empty matches `643:4123`. Share the animation and status layout across three routes. Use the authored empty block for the Find your matches recovery route. |
| A14 | `ProviderIdentity`, `ProviderAttributes` and `ProviderInfoRow` | All eight provider profiles, result/map/board cards and comparison headers. Share repeated name/location and label/value presentations. Keep tuition, parent-report/date and availability treatments composable where reused. Each consumer supplies provider data and selects its authored arrangement. |
| A15 | `ProviderProfileLayout` and `ProviderReviews` | Guest/member pairs `332:3887`/`662:5509`, `657:4062`/`660:4823`, `657:4290`/`660:4911`, `659:4545`/`660:4999`; expanded reviews `566:9307`. Shares the repeated profile sections and review collection with per-provider data and guest/member action differences. |
| A16 | `ComparisonMatrix` and `ComparisonProviderHeader` | Guest `636:3937` and member `613:10911`. Share the eight-criterion layout, provider columns and Remove, View Profile and Request Info affordances. Add provider appears in the hidden draft `332:3985` and stays under D01/D11. |
| A17 | `InquiryForm` and `InquiryConfirmation` | Four inquiry frames `591:9572`, `657:3965`, `657:4012`, `659:4774`, and success frames `602:9983`, `657:3977`, `657:4024`, `659:4786`. Reuses the overlay content with a provider name and then the corresponding confirmation. |
| A18 | `TrackingBoardLayout`, `TrackingColumn` and `BoardStatusCount` | Board sequence `332:4027`, `606:10144`, `613:10421`, `613:10514`. The four current frames share the five stage columns, headings/counts, tracking cards and Add daycare control. |
| A19 | `AccountCompletion` and `GuidedMatchNotice` | Completion `556:7959`, `584:8672`; guided email and login `556:7507`, `556:8128`. The two completion screens share the success heading and next action. The check-mark notice with the found-caregiver count repeats across the guided email, sign-in and completion screens. |
| A20 | `ContextBackLink` | Return lines on list/map `380:6547`, `662:5827`, `477:4589`, profiles `332:3887`, `662:5509`, and comparison `613:10911`, `636:3937`. Use the provider profile return control from `566:8722` and `662:5512` across screens, as requested by the user on December 14, 2026. Features supply their destinations, including guest home, member Find Childcare, guest results or member My Matches as specified. |
| A21 | `OptionGroup` | Kind `404:3990`, `584:8585`; timing `406:4108`, `584:8681`; schedule `556:3359`, `584:8598`. Each renders repeated S01 options. Put group labelling, selection input semantics and the shared row layout in one place. The answer rules are tracked in D03. |
| A22 | `SearchBenefits` and `SearchBenefit` | Guest home `340:5832` and the archived full-page advanced-search background `344:6110` repeat the same three information blocks for cost, availability and confidence. Extract the repeated content rows within that section and reuse the section in both frames. |
| A23 | `MapProviderPreview` and `MapAttribution` | Previews `484:1634`, `527:2141`, `691:7020` share provider name, parent-reported tuition/source and View daycare, with optional score and authored close-placement variants. The guest and scored Mentor map examples `484:1648` and `528:2142` supply the map attribution and example-marker notice. |
| A24 | `TrackingMoveActions` | Card source `606:10080` and board stages `332:4027`, `606:10144`, `613:10421`, `613:10514`. Share forward/back arrow controls and the authored one-direction and two-direction layouts. The owning feature supplies allowed moves and callbacks. The ellipsis is a separate affordance with its behavior recorded in D13. |
| A25 | `ProviderContact` | Contact this provider repeats on all eight profile frames, including `332:3887` and `662:5509`, and in expanded reviews `566:9307`. Share the address/phone rows and Request Info entry while keeping the fixture and inquiry recipient in the feature. |

| Composition | Parts |
| --- | --- |
| `SiteHeader` | Brand assets, `HeaderNavigation`, `ProfileMenu` |
| `SearchHero` | `QuickSearchForm` and authored copy/media slots |
| `WizardLayout` | `WizardProgress`, `WizardStepHeading`, `WizardActions`, step content such as `OptionGroup`, child fields or `PriorityRatingGroup` |
| `DaycareCard` | `ProviderIdentity`, `ProviderAttributes`, `MatchIndicator` where shown and variant action slots such as `CompareSelection` |
| `MapResultsLayout` | `DaycareCardList`, interactive vector basemap, marker layer using `DaycareMarker` or `MapMatchScore`/`MapInfoCard`, and the shared `MapProviderPreview` for open markers |
| `ProviderProfileLayout` | `ProviderIdentity`, `ProviderContact`, `ProviderInfoRow`, `DaycareHours`, and `ProviderReviews` with `ParentReview` and `StarRating` |
| `ComparisonMatrix` | `ComparisonProviderHeader`, `ComparisonDetailRow` and per-provider action callbacks |
| `TrackingBoardLayout` | `TrackingColumn` with `BoardStatusCount`, `TrackingDaycareCard` and `TrackingMoveActions` |

Feature modules supply persistent and cross-screen state. Keep standalone references and draft-only affordances traceable to their own frames. In particular, D01, D11 and D14 govern the hidden comparison Add provider control and account settings layout.

## Screen coverage

The V2 inventory was checked against the live design, the [complete frame matrix](high-fidelity-v2-jtbd.md#complete-frame-coverage) and the prior per-frame layer and interaction audit. All 80 frame IDs matched the original audit snapshot. At implementation review 58 user-facing screens and overlays remained live, alongside the 20 hidden drafts and standalone demo. The historical group counts below include the archived full-page search frame.

`Text`, `Icon` and applicable actions and header variants recur across groups. The table calls out the distinguishing patterns for each group.

| V2 screen group | Frames | Additional component coverage |
| --- | ---: | --- |
| Guest home and member Find Childcare | 2 | Hero, ZIP entry, benefits · S11, S18, A09, A22 |
| Guest guided onboarding and member guided preferences | 16 | Step shell, progress, options, miles, ZIP, timing, child birthdates, budget, schedule and priorities · S01, S07, S11–S14, S23–S28, S37, A03, A06–A08, A21 |
| Account signup, sign-in and completion | 6 | Email/password, form, guided notice and completion · S37, A03, A05, A19 |
| Direct signup guest continuation | 1 | ZIP, radius and View caregivers · S07, S11, A09 |
| Advanced search variants | 3 | Criteria fields across guest/member search overlays and the full-page guest frame · S17, S37, A03–A04, A10, A22 |
| Guest and member result lists, guest map results and member My Matches | 4 | Cards, comparison selection, filters, list/map, marker previews and score states · S02–S03, S20–S21, S30–S34, S40, A11–A12, A14, A20, A23 |
| Empty matches and the three loading variants | 4 | Pre-onboarding recovery and shared progress animation · A13 |
| Guest/member provider profiles and expanded reviews | 9 | Identity, detail rows, hours, reviews, add-to-board and contact · S35, S38–S39, A14–A15, A20, A25, sibling `566:9026` |
| Provider inquiry and confirmation overlays | 8 | Dialog, controlled fields, provider-specific form and confirmation · S37, A03–A04, A17 |
| Guest/member comparisons | 2 | Provider headers, rows, controls and matrix · S09, A14, A16, A20 |
| Member tracking board and movement states | 4 | Status columns/counts, cards and movement controls · S08, A14, A18, A24 |
| Hidden desktop drafts | 20 | Reviewed for overlapping patterns and draft-only evidence. D01, D11 and D14 cover scope decisions. |
| Standalone ABC cradle demo | 1 | Animation reference for A13. See D16 for the prototype starting point. |

## Independent review

The review agent checked the 41 entries in Components, the two sibling component references and the V2 screen tree against this inventory. Its live pass found newly wired back and provider links and the guest search overlay transition. Those actions are reflected here and in the JTBD matrix. The reviewer also verified ZIP and card differences between reference examples and live instances and identified the recurring `DialogHeader` pattern.

The reviewer inspected an additional Chosen example, Tracking board 5 (`767:4800`), during a live revision. Figma reported that the node was absent at final verification. The four current board frames establish the movement and status patterns included in the [implementation epic](jira/CC-100.md).
