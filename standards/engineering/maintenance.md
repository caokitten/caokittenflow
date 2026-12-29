# Engineering decisions and debt

Follow the affected path and its existing decisions. Check assumptions against current requirements, deployment and observed behavior. Distinguish a deliberate trade-off from a defect or an unverified concern.

## Keep decisions useful

For a consequential compromise that a future maintainer could misread, preserve why it fits, its limit and an observable reason to revisit it. Use a known target or event, never an invented threshold. Example: local cache invalidation relies on a single process seeing every write. Recheck consistency before adding replicas.

When authorized, use the [existing owner](../documentation/placement.md). A local invariant may need only a short comment. Link broader decisions from affected code or docs as needed. Skip obvious choices, duplicate logs and mandatory markers.

## Reassess on evidence

Respect a choice while its assumptions hold. A crossed limit warrants investigation, not automatic replacement. Report present harm even if previously accepted. If evidence is missing, identify the smallest useful check.

For a debt review, summarize relevant deferrals in chat from records and code. Cite the source, impact and trigger or missing evidence. Prioritize actual harm and recurring maintenance cost. Do not infer a clean project from absent markers.

After an authorized change, verify the outcome and update the affected record or link its successor. Preserve the rationale. Keep read-only work in chat.
