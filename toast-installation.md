# Installing the Toast Component into a SvelteKit App

## Files to copy

Copy these three files into your target app, preserving the same folder structure:

| Source file | Destination |
|---|---|
| `src/lib/components/Toast.svelte` | `src/lib/components/Toast.svelte` |
| `src/lib/toastStore.svelte.ts` | `src/lib/toastStore.svelte.ts` |
| `src/lib/actionTypes.ts` | `src/lib/actionTypes.ts` |

> If `src/lib/components/` does not exist in your target app, create it.

---

## Add the CSS

Copy the toast-related CSS into your app's global stylesheet. The relevant rules are everything **except** the `body` block, which is app-specific:

```css
:root {
  --container-padding: 2.5em;
  --popover-radius: 0.5em;
  --popover-width: 20em;
  --popover-padding: 1em;
  --color-progress-bg: rgba(255, 255, 255, 0.08);
  --color-progress-bar: linear-gradient(270deg, #ff3b3b 0%, #ffb347 100%);
}

.my-popover {
  transition: opacity 0.5s, translate 0.5s, overlay 0.5s allow-discrete,
    display 0.5s allow-discrete;
  opacity: 0;
  translate: 0 1em;
  position: fixed;
  inset: auto var(--container-padding) var(--container-padding) auto;
  padding: var(--popover-padding);
  max-width: var(--popover-width);
  width: calc(100% - (2 * var(--container-padding)));
  border-radius: var(--popover-radius);

  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  column-gap: 0.75rem;

  &:popover-open {
    opacity: 1;
    translate: 0 0;
  }
}

@starting-style {
  .my-popover {
    &:popover-open {
      opacity: 0;
      translate: 0 1em;
    }
  }
}

.popover-progress {
  position: static;
  margin-top: 1.5rem;
  height: 6px;
  background: var(--color-progress-bg);
  border-radius: 1.5rem 1.5rem 0 1.5rem 1.5rem;
  overflow: hidden;
  width: 100%;
  z-index: 2;
}

.popover-progress-bar {
  height: 100%;
  background: var(--color-progress-bar);
  width: 100%;
  transition: width 0.1s linear;
  float: right;
}

.button-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 0.5rem;
}

button.clickable-icon-wrapper {
  all: unset;
  cursor: pointer;
}

.close-icon {
  width: 24px;
  height: 24px;
}

.bg-circle {
  fill: #e0e0e0;
  stroke: #333;
  stroke-width: 4;
}

.x-mark {
  stroke: #ff0000;
  stroke-width: 8;
  stroke-linecap: round;
}

.close-icon:hover .bg-circle {
  fill: #333;
}

.close-icon:hover .x-mark {
  stroke: #fff;
}
```

---

## Mount the component in your root layout

Add `<Toast />` to `src/routes/+layout.svelte`. It only needs to appear once — the store handles all pages.

```svelte
<script>
  import Toast from '$lib/components/Toast.svelte';

  let { children } = $props();
</script>

{@render children()}

<Toast />
```

---

## Using the toast from any page or component

Import `toastStore` and call `toastStore.add()` with an `EmailToastCargo` payload:

```svelte
<script>
  import { toastStore } from '$lib/toastStore.svelte';
  import type { EmailToastCargo } from '$lib/actionTypes';

  const cargo: EmailToastCargo = {
    title: 'Download link on its way',
    message: 'A download link was emailed to you. Check your spam folder if it does not arrive.',
    email: 'user@example.com',
    persona: 'DOWNLOAD'   // 'DOWNLOAD' | 'CONTACT_US'
  };

  function showToast() {
    toastStore.add(cargo);
  }
</script>

<button onclick={showToast}>Send download link</button>
```

---

## Adding a new persona

`ToastPersona` controls the `persona` field. To add a new category, extend the union type in `src/lib/actionTypes.ts`:

```ts
export type ToastPersona = 'DOWNLOAD' | 'CONTACT_US' | 'YOUR_NEW_TYPE';
```

---

## Changing the auto-close duration

Open `src/lib/components/Toast.svelte` and update the constant near the top of the `<script>` block:

```ts
const AUTO_CLOSE_SECONDS = 6; // Change this value for different auto-close durations
```

Set to `0` to disable auto-close entirely (the user must dismiss manually).
