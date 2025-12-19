# FieldGroup + Form Bug Reproduction

Minimal reproduction of a bug where `FieldGroup` content disappears inside a `Form` (`<fieldset>`) when the viewport is resized. The issue is caused by the conflict between `<fieldset>` and CSS Container Queries (`@container/field-group`).

## How to Reproduce

Open the page and resize your browser window to **less than 640px width**. The form content will disappear but remain in the DOM.

**Root cause:** `<fieldset>` conflicts with CSS Container Queries (`@container/field-group` in `FieldGroup`).