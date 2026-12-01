# Button Component

A reusable button component with three variants and three sizes.

## How to use

Include style.css and use a native button element with the base class, a variant class and a size class.

Example:

<button class="button button--primary button--medium" type="button">
View Details
</button>

Variants: button--primary, button--secondary, button--outline.
Sizes: button--small, button--medium, button--large.

Add the disabled attribute to disable a button.

Open index.html to view all nine combinations and disabled examples.

## Design decisions

- Beige and plum colors provide a consistent visual style.
- Separate variant and size classes make buttons reusable.
- Native buttons support keyboard interaction and disabled behavior.
- Hover styles apply only to enabled buttons.
- A visible focus outline supports keyboard navigation.
- Flexbox wrapping adapts the demo to smaller screens.
- Transitions respect reduced motion preferences.

## Known limitations

- Demo buttons have no click actions attached.
- The functionality will be added during the next stage.
