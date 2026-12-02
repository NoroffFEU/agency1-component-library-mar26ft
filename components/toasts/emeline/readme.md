# Toast Notification

A message that pops up when a specific button is clicked. It is visible for 4 seconds, then fades out automatically.
It has 4 different types: default, error, warning and success.

## How to use

1. Copy the CSS from `style.css`.
2. Add the toast container to your HTML (keep `role` and `aria-live` so screen readers announce the messages):

   ```html
   <div
     class="toast-container"
     id="toastContainer"
     role="status"
     aria-live="polite"
   ></div>
   ```

3. Call `showToast(message, type)` from an event listener, or from the browser console.
   - `message`: the text you want to show, in quotes.
   - `type`: `'error'`, `'warning'` or `'success'`. If you leave it out, the default style is used.

Example:

```js
showToast("There was an error adding your item", "error");
showToast("Item added!", "success");
showToast("The default styling");
```

## Design decisions

Simple black and white design. The toast and the demo button have matching designs.

The background color changes for each message type. Text and the close button are black on the colored toasts and white on the default toast, so they keep good contrast.

The demo button cycles through all four toast types (default, success, error and warning) on each click, so every style can be seen without using the console.

The close button has no border, and on hover it grows slightly instead of changing color, so the hover effect is visible on every toast type.

The toast fades and slides in when it appears, and fades and slides out when it is removed, whether it is closed by the user or by the timer.

The timeout is set to 4 seconds so there is time to read the message and close it yourself. After 4 seconds the toast fades out and is completely gone after 4.5 seconds.

## Accessibility (WCAG)

- The toast container has `role="status"` and `aria-live="polite"`, so screen readers announce new messages without interrupting what the user is doing (WCAG 4.1.3 Status Messages).
- The close button has `aria-label="Close notification"`, because "X" alone is not descriptive for screen reader users (WCAG 4.1.2 Name, Role, Value).
- The close button is a real `<button>`, so it can be reached with Tab and activated with Enter or Space. The browser's default focus outline is kept.
- Text and close button colors have good contrast against all four background colors (WCAG 1.4.3 Contrast).

## Known limitations

- **The toast disappears automatically after 4 seconds.** There is no way to pause or extend the time, and it does not stay open on hover or keyboard focus. Users who read slowly or use assistive technology may miss the message (WCAG 2.2.1 Timing Adjustable).
- **The message type is only shown with color.** A screen reader user, or someone who cannot tell the colors apart, does not get told whether the message is an error, a warning or a success (WCAG 1.4.1 Use of Color). An icon or a text prefix such as "Error:" would fix this.
- **Error messages are announced politely.** All types use `aria-live="polite"`. Important errors might be better as `role="alert"`, so they are announced right away.
- **Focus can be lost.** If a keyboard user has focus on the close button when the timer removes the toast, focus falls back to the top of the page.
- **No reduced motion support.** The fade and slide animation runs even if the user has turned on "reduce motion" in their system settings (`prefers-reduced-motion`).
- **No limit on toasts.** Many clicks in a row stack many toasts on top of each other.
