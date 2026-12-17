# Radix Dialog `onFocusOutside` Tab Switch Reproduction

Minimal reproduction for `@radix-ui/react-dialog` (`modal={false}`) unexpectedly closing via `DismissableLayer` (`onFocusOutside`) when switching browser tabs and returning via the tab header.

## Steps to Reproduce

1. Open the app (`pnpm install && pnpm build && pnpm start` or the deployed Vercel URL) and open DevTools Console.
2. Click **Card 1** (`div` with `tabIndex={0}`) to open the non-modal Sheet (`Dialog.Root modal={false}` with `onPointerDownOutside={(e) => e.preventDefault()}`).
3. Click **Card 2** (which moves focus outside `Dialog.Content` onto Card 2).
4. Switch to another browser tab, then click back on this tab's header (without clicking inside the page).

## Observed Behavior

- When returning to the tab, the browser fires `focusin` on `Card 2` (`document.activeElement`, outside `Dialog.Content`).
- `DismissableLayer`'s `useFocusOutside` treats this window/tab focus restoration as a new `focusOutside` event and calls `onOpenChange(false)` (`console.trace("onOpenChange:", false)`), unexpectedly closing the Sheet.

## Expected Behavior

Restoring focus to the previously focused element when switching back to a browser tab should not trigger `onFocusOutside` / dismiss an open non-modal `DismissableLayer`.

## Resolution

- **Upstream Issue**: https://github.com/radix-ui/primitives/issues/4375
- **Merged Fix**: https://github.com/radix-ui/primitives/pull/4376 (`@radix-ui/react-dismissable-layer`)
