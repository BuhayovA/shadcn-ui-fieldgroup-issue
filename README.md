# FieldGroup + Form Bug Reproduction

Minimal reproduction of a bug where <fieldset> blocks the recalculation of CSS Container Queries (@container/field-group) on viewport resize if it contains an element that changes its display mode at a breakpoint (for example, grid → sm:flex or an other condition).

## How to Reproduce

Open the page and resize your browser window to **less than 640px width**. The form content will disappear but remain in the DOM.

**Root cause:** `<fieldset>` conflicts with CSS Container Queries (`@container/field-group` in `FieldGroup`).