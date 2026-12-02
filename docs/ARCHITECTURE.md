# Architecture

Manifest V3 extension without a build pipeline. The popup and content script share the translatorSettings storage object. The background context imports the shared core module and performs cross-origin provider requests using declared host permissions. Content scripts communicate with it through runtime messages. Chromium uses a service worker; Firefox loads the same handler as a non-persistent background script.

A reaction must be inside a recognised WhatsApp message container. The extension never selects nearby siblings, the last visible message, or a proximity-based fallback. If the ancestor relationship is unavailable, it ignores the reaction. One MutationObserver watches the current message panel (or main/body fallback), processes added element subtrees, coalesces scans, and disconnects on pagehide.

Translation starts only after a supported flag and non-empty message text are found. Provider output is validated before display. Errors are rendered as errors. Cache keys include target language and normalized source text; the in-memory LRU cache is limited to 300 entries.

WhatsApp Web has no stable public DOM API for reactions. Selectors require live revalidation after WhatsApp UI changes. Unit tests do not prove browser integration compatibility.
