Urban Bites — Day 9 Code Refactoring Notes
1. Self-Review: Issues Found and Fixes Made
#	Issue found	Before	Fix made
1	Repeated CSS color values	The same primary and neutral RGBA values appeared in multiple CSS rules.	Added reusable CSS custom properties for repeated values.
2	Hard-coded placeholder and error colors	Placeholder and error colors were written directly in CSS.	Added --placeholder-color and --error-color variables.
3	Repeated mobile navigation declarations	Some mobile properties repeated declarations already inherited from the tablet breakpoint.	Removed unnecessary repeated declarations while keeping the responsive rules.
4	Inline menu-filter logic	Card visibility and button-state updates were handled inside the click handler.	Moved the update logic into a separate applyMenuFilter() function.
5	Filter accessibility state	Visual active state and accessibility state needed clearer synchronization.	Used classList.toggle() and kept aria-pressed in sync.
6	Validation comments	Some booking validation steps needed clearer explanation.	Added short comments for local date handling, phone format, date checks, guest limits, and practice-only confirmation.
7	Navigation brand semantics	The site name used a heading element although it functions as navigation branding.	Changed it to a paragraph with the .site-name class and updated the CSS selector.
2. Before-and-After Comparison
Area	Before	After
CSS colors	Repeated values and hard-coded colors	Reusable CSS variables
Responsive navigation	Unnecessary repeated declarations	Redundant declarations removed
Menu filtering	Inline update logic	Dedicated applyMenuFilter() function
Accessibility state	Separate state updates	Active class and aria-pressed synchronized
JavaScript comments	Some logic not clearly explained	Short comments added
Navigation brand	Heading element used for branding	Dedicated .site-name paragraph
3. Refactoring Note
I reviewed the Urban Bites HTML, CSS, and JavaScript files to improve readability, consistency, and maintainability. I replaced repeated CSS color values with reusable custom properties, removed unnecessary repeated navigation declarations, moved menu-filter updates into a separate function, kept the active button class and aria-pressed state synchronized, and added comments to explain the booking form validation. I also made a small semantic improvement to the navigation brand markup and updated its CSS selector. The goal was to keep the existing features while making the code easier to maintain.
4. Testing and Regression Check
- JavaScript syntax check: Passed using Node.js (node --check).
- Browser visual comparison: Not yet completed.
- Desktop and mobile layout: Compare both versions in a browser.
- Menu filters: Test All and each menu category.
- Booking form: Test empty fields, invalid phone number, past date, guest values outside 1–12, and valid details.
- Keyboard accessibility: Use Tab navigation and confirm the focus indicator is visible.
Testing limitation: The JavaScript syntax check passed, but browser-based visual and interaction testing has not yet been completed. Therefore, zero regressions are not claimed. Complete these checks before final submission.

5. Before-and-After Screenshots
Add genuine browser screenshots in the spaces below. Capture the same page section at the same browser size for a fair comparison. Do not use code-editor screenshots as website screenshots.
BEFORE — Original website (Desktop)
Insert original desktop browser screenshot here.
AFTER — Refactored website (Desktop)
