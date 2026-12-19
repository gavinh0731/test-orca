# Coding standards

Observed conventions in `index.html` at commit `29049e7` (2026-12-19). A change keeps
them unless the approved architecture explicitly says otherwise.

## Structure

- One static file: `index.html` contains HTML, one `<style>` block and one inline
  `<script>` IIFE. Do not split or add a build step/dependency unless approved in
  `architecture.md` with a concrete reason.
- No external CSS/JS/fonts/images/network calls; the page must run from `file://`
  (`index.html:1-8`, script `index.html:410-835`).
- Script is wrapped in `(function () { 'use strict'; ... })();`; keep helper functions
  inside the IIFE (`index.html:410-412`).
- Use `var` and `function` style already present; prefer small named functions over
  new abstractions (`index.html:420-493`). No unnamed frameworks or utility libraries.

## Naming and formatting

- 2-space indentation; semicolons; single-quoted JS strings (observed throughout
  `index.html:410-835`). CSS uses lowercase properties and grouped section comments.
- Functions are camelCase verbs (`updateUI`, `startPause`, `finish`, `renderTasks`);
  DOM refs are cached in variables named after ids (`timeText`, `taskList`).
- UI text is Traditional Chinese, matching existing labels (`index.html:343-397`);
  keep message tone consistent when adding strings.
- Constants live near the top of the IIFE (`FOCUS_MS`, `BREAK_MS`, `DEFAULT_TITLE`,
  `RING_R`, `RING_C`; `index.html:414-418`).

## DOM and safety

- Address elements by the fixed ids in `INTERFACES.md`; do not rename an id without
  changing both HTML and the cached refs in the same change (`index.html:429-449`).
- Insert user text with `textContent`, never `innerHTML` (`index.html:761-762`).
  Structure-only `innerHTML` uses only fixed markup and internally generated ids
  (`index.html:751-759`).
- Keep `data-action` event delegation in `#taskList` consistent with the click/change
  handlers (`index.html:772-810`).
- Escape/validate any new string that reaches markup; do not add inline event handler
  attributes or inject URLs.

## State and persistence

- `state` is `{ tasks, currentId, focusCount }`; a todo item is
  `{ id, text, done, tomatoes }` (`index.html:455-475`, `index.html:816`).
- Treat `localStorage` as optional: guard `getItem`/`JSON.parse`, default invalid data,
  and catch save errors (`index.html:455-473`).
- Preserve backward compatibility with saved tasks; tolerate missing optional fields
  instead of crashing (`index.html:455-470`, `index.html:747-749`).
- Do not put secrets, tokens, personal data, or network identifiers in storage.

## Scope discipline

- Make the smallest coherent change for the claimed Task; do not reformat unrelated
  code.
- A changed behavior needs matching System Map card updates in the same Task or an
  explicitly planned `FIX` Task; see `system-map/CONTEXT.md` update protocol.
