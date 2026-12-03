# Verify E-mail Modal

A modal dialog that asks the user to enter their e-mail address. It has a dark overlay backdrop, a close (×) button in the top-right corner, a Submit button, and keyboard support. The modal slides up from the bottom of the screen when it opens.

## Files

- `index.html` – the trigger button and the modal markup
- `style.css` – styling for the page, overlay, modal, input and buttons
- `script.js` – opens and closes the modal and handles the Submit button

## How to use

1. Copy the trigger button and the `.modal-overlay` block from `index.html` into your page.
2. Include `style.css` and `script.js`.
3. Make sure the element ids match the ones used in `script.js`: `openModal`, `modalOverlay`, `cancelBtn` and `confirmBtn`.

The modal opens when the trigger button is clicked. It closes when the user:

- clicks the × button
- presses the Escape key
- clicks the dark overlay outside the modal
- clicks Submit with a valid email address, then dismisses the demo alert

## Structure

The component follows a BEM-style naming scheme:

- `.modal-overlay` – full-screen backdrop that centers the modal. The `.active` class shows it.
- `.modal` – the white dialog box
- `.modal__title` – heading
- `.modal__input` – the e-mail field
- `.modal__close` – the × button, positioned in the top-right corner of the modal
- `.modal__actions` – row that holds the Submit button
- `.modal__btn`, `.modal__btn--confirm` – the Submit button

## Customizing

- **Colors:** the teal accent (`#137c72`, hover `#135e57`) is used for the trigger button, the Submit button and the input underline. Change those values in `style.css` to re-theme the component.
- **Animation:** the modal starts at `translateY(100vh)` and moves to `translateY(0)` over 0.4s. Use a smaller start value, for example `80px`, for a shorter slide.
- **Submit logic:** the click handler in `script.js` currently shows an alert and closes the modal. Replace it with your own logic.

## Design decisions

- Uses `role="dialog"`, `aria-modal="true"` and `aria-labelledby` pointing at the title, so screen readers announce the dialog properly
- The input has an `aria-label`, and the close button has `aria-label="Close"`, since neither has visible label text
- `type="email"` gives mobile users the right keyboard
- Overlay click closes the modal, but clicking inside the modal does not
- Escape closes the modal for keyboard users
- The modal slides up from the bottom, while the backdrop fades in at the same time
- The modal is `90%` wide with a `400px` max width, so it fits small screens
- Submit uses native browser validation to require a valid email format before showing the demo alert

## Known limitations

- Focus is not moved into the modal when it opens, and it is not trapped inside it, so Tab can reach elements behind the modal
- When closed, the modal is hidden with `opacity` and `pointer-events` only, so its input and buttons can still receive keyboard focus
- Email validation checks the format only. It does not verify that the address exists
- The Submit action only shows an alert (demo behavior)
- No stacking support for multiple modals
