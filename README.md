# monaco-editor-base

A small reusable Monaco Editor foundation. V1 deliberately demonstrates only one JSON editor and local file selection.

## V1 scope

- One Monaco editor.
- One Bootstrap 5 file-selection row.
- Local `.json` file loading.
- JSON language contribution.
- Vite-bundled editor and JSON workers.
- No application-specific rendering, split panes, output window, or extra navigation.

## Run the sample

```bash
npm install
npm run dev
```

Vite opens:

```text
/samples/v1/single/
```

Or open `http://localhost:5173/samples/v1/single/`.

## Build

```bash
npm run build
npm run preview
```

## Source organization

```text
src/v1/
├── index.js
├── loadMonaco.js
└── editor/
    └── index.js

samples/v1/single/
├── index.html
├── index.css
└── index.js
```

`loadMonaco.js` follows the V4 worker configuration from the supplied `json-to-dom-form/docs/monaco/v4` source. `editor/index.js` creates a JSON model and Monaco editor. The sample owns the Bootstrap file input and reads the selected local file.

## Use the V1 API

```js
import startMonaco from '../../src/v1/index.js';

const { monaco, editor } = startMonaco({
    container: document.getElementById('editor'),
    value: '{}'
});
```

For the sample, the loader and editor modules are imported separately so the file-selection workflow remains explicit.

## Next versions

V1 is intentionally limited to a single editor. Split panes, multi-editor layouts, synchronization, and application-specific actions belong in later versions.
# monaco-editor-base
