# @voyo/yo-ui

Vue 3 UI component library.

## MCP for AI Agents

This repository includes a local MCP server that lets AI agents query the component, styling, installation, and directive documentation before writing code.

Run the packaged executable directly:

```bash
npx -y --package @voyo/yo-ui yo-ui-mcp
```

Or add it to your MCP client (for example, Claude Desktop or Trae IDE):

```json
{
  "mcpServers": {
    "yo-ui": {
      "command": "npx",
      "args": [
        "-y",
        "--package",
        "@voyo/yo-ui",
        "yo-ui-mcp"
      ]
    }
  }
}
```

Restart the MCP client after saving the configuration. For local development, run `npm install` once, then use `npm run yo-ui-mcp`; this compiles `mcp/server.ts` and starts the generated JavaScript.

The server provides these tools:

| Tool | Purpose |
|------|---------|
| `list_components` | List the component and directive documentation index |
| `get_installation_guide` | Read installation and registration instructions |
| `get_styles_guide` | Read style imports and theming instructions |
| `get_component_doc(topic)` | Read a specific document, such as `yo-table`, `yo-select`, or `yo-btn` |

Example prompt: `Use the yo-ui MCP server to read the YoTable documentation and create a table with fixed left and right columns.`

See [mcp/README.md](mcp/README.md) for all supported topics.

## Installation

```bash
npm install @voyo/yo-ui
```

`marked` and `posthtml-parser` are **not bundled** into the library — they are only needed by `MdRender`. Install them yourself when you use it:

```bash
npm install marked posthtml-parser
```

> Both are already declared as `dependencies`, so a normal `npm install @voyo/yo-ui` pulls them in automatically. The explicit install above is only required in environments that skip automatic dependency installation (strict pnpm, mirrored registries, custom builds).

## Usage

> Styles are shipped as **SCSS** — import the scss entry, not the css, so you can theme via Sass configuration (see [Theming](#theming)).
>
> Design language and usage guidelines (button combinations, icon buttons, theming philosophy): [docs/design.md](docs/design.md)

### Full Registration

```typescript
import { createApp } from 'vue'
import YoUI from '@voyo/yo-ui'
import './styles/index.scss'

const app = createApp(App)
app.use(YoUI)
```

```scss
// styles/index.scss
@use '@voyo/yo-ui/style.scss';
```

### Tree-shaking (Individual Imports)

```typescript
import { YoBtn, YoModal, snack } from '@voyo/yo-ui'
import './styles/index.scss'
```

### Theming

All `--color-*` / `--radius-*` CSS variables are **generated from SCSS variables** (`styles/_theme-vars.scss`, all `!default`). Configure them at build time by loading the theme-vars module with your overrides **before** the style entry:

```scss
// styles/index.scss — config must come first
@use '@voyo/yo-ui/theme-vars.scss' with (
  $color-primary: #ff6a00,
  $color-primary2: #ff2d55,
  $radius-base: 8px
);
@use '@voyo/yo-ui/style.scss';
```

For quick runtime tweaks without a build, override the generated CSS variables directly:

```css
:root {
  --color-primary: #ff6a00;
}
```

The pre-compiled `@voyo/yo-ui/style.css` is also exported for setups without a Sass toolchain — theming then relies on runtime CSS variable overrides only.

### Components

| Component | Tag | Description |
|-----------|-----|-------------|
| YoBtn | `<yo-btn>` | Button with ripple effect |
| YoInput | `<yo-input>` | Input with label and suffix support |
| YoCheckbox | `<yo-checkbox>` | Checkbox with ripple radio |
| YoRippleRadio | `<yo-ripple-radio>` | Ripple radio wrapper |
| YoSwitch | `<yo-switch>` | Switch toggle |
| YoDropdown | `<yo-dropdown>` | Dropdown with positioning |
| YoSelect | `<yo-select>` | Single-select picker with optional filtering |
| YoSelectCascader | `<yo-select-cascader>` | Single-select cascader picker with optional filtering |
| YoOption | `<yo-option>` | Option of YoSelect |
| YoTable | `<yo-table>` | Data table with horizontal scrolling |
| YoTableColumn | `<yo-table-column>` | Table column with left/right fixed support |
| YoTableRow | `<yo-table-row>` | Data-driven table row |
| YoModal | `<yo-modal>` | Modal dialog |
| YoToast | `<yo-toast>` | Toast notifications |
| YoSnack | `<yo-snack>` | Snackbar notifications |
| YoImg | `<yo-img>` | Lazy-loaded image with intersection observer |
| YoConfirm | `<yo-confirm>` | Confirm dialog |
| YoCard | `<yo-card>` | Card container |
| YoCardHeader | `<yo-card-header>` | Card header section |
| YoAvatar | `<yo-avatar>` | Avatar with fallback |
| YoTag | `<yo-tag>` | Tag label |
| YoBadge | `<yo-badge>` | Badge / dot |
| YoDivider | `<yo-divider>` | Divider line |
| YoLoading | `<yo-loading>` | Loading spinner |
| YoEmpty | `<yo-empty>` | Empty / error state |
| YoDrawer | `<yo-drawer>` | Slide-in panel for large forms |
| MdRender | `<md-render>` | Markdown renderer |

### Icons

Each icon is a standalone component — import only what you use, the rest is tree-shaken away.

```typescript
import { YoIconClose, YoIconCheck } from '@voyo/yo-ui'

app.component('yo-icon-close', YoIconClose)
```

```html
<yo-icon-close />
```

```html
<yo-icon-close size="large" />
```

Icon color follows `--yo-icon-color` (defaults to `currentColor`); size follows the `size` prop (mini/small/now/medium/strong/large) or the surrounding `font-size`:

```css
.my-toolbar {
  --yo-icon-color: #ee0a24;
  font-size: 20px;
}
```

### Directives

| Directive | Description |
|-----------|-------------|
| `v-voyo-ripple` | Ripple effect on any element |
| `v-yo-tooltip` | Tooltip on hover |
| `v-yo-throttle-click` | Throttle click events |

### Utility Functions

```typescript
import { snack, toast, yoConfirm } from '@voyo/yo-ui'

snack({ message: 'Hello', type: 'info' })
toast('Saved!', 2000)
yoConfirm({
  html: 'Are you sure?',
  title: 'Delete',
  cb: async (result) => {
    if (result) console.log('confirmed')
  }
})
```

Every helper in `src/utils` is re-exported from a dedicated subpath as well:

```typescript
import { copyTextToClipboard, debounceTimeFactory } from '@voyo/yo-ui/utils'
```

## Build

```bash
npm run build     # Build JS + CSS
npm run dev:lib   # Library watch mode
npm run dev       # Demo app dev server (port 5180)
```
