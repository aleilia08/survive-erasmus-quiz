# Research: Survive Erasmus Quiz

## Static publishing

**Decision** — Serve a dedicated `site/` directory on Netlify with a root `index.html`
and an empty build command. Use relative asset paths and a single entry URL.

**Rationale** — The published output consists entirely of ready-to-serve files.
The publish directory keeps internal project documents out of the site.
[Netlify build configuration](https://docs.netlify.com/build/configure-builds/overview/)

**Alternatives considered** — Publishing the repository root would expose unrelated
files. A build pipeline or routing layer adds work to a single-page site.

## Local question content and recovery

**Decision** — Load a bundled JSON asset from the same origin. Check response
status, parse the data, and validate the entire question set before enabling Start.
Retry re-requests the asset with cache revalidation.

**Rationale** — Separate content can be reviewed and edited independently. The
application can render a retry screen if the data is missing or malformed.
[MDN Fetch guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

**Alternatives considered** — An inline question array couples content with quiz
code. A static module import can prevent startup when the data module fails.

## Timing and state

**Decision** — Calculate a per-question deadline with the monotonic browser clock.
Compute visible seconds by rounding remaining milliseconds up. Reconcile elapsed
time on scheduled updates, on return to the foreground, and on submission. Use
attempt and question identities to reject stale activity.

**Rationale** — Background tabs can throttle timers. A deadline preserves the
15-second answer window when scheduled updates are delayed and yields a clear
decision at the boundary. [MDN monotonic clock](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now)
[MDN Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)

**Alternatives considered** — Decrementing a counter on each scheduled tick can
grant extra time during throttling. Pausing in background tabs changes the
specified timing rule.

## Keyboard and status updates

**Decision** — Use native buttons, meaningful headings, visible focus, and text
feedback. Move focus to new question and result headings and announce outcomes
once. Keep timer updates out of live announcements.

**Rationale** — Native controls support familiar keyboard gestures. A non-action
focus target limits accidental activations from held keys. A single feedback
announcement lets students hear the outcome without competing countdown updates.
[W3C Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
[W3C Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

**Alternatives considered** — Custom clickable containers require additional
keyboard and naming logic. Announcing every timer tick can interrupt feedback.

The specified fixed countdown is retained. The plan verifies the accessibility
requirements in the specification and constitution.
[W3C Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)
