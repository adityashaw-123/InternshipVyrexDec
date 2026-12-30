# React Component Library — Button

A reusable, accessible React `Button` component built with TypeScript and CSS custom properties, supporting three core variants: `primary`, `secondary`, and `outline`.

## Structure

- `src/components/Button/Button.tsx` — Reusable `Button` component (`forwardRef`, typed native button props)
- `src/components/Button/Button.css` — Variant, size, state, and theme token styles
- `src/components/Button/Button.test.tsx` — Unit tests covering variants, sizes, states, refs, and accessibility
- `src/components/Button/index.ts` — Component barrel export
- `src/index.ts` — Library entry point
- `src/App.tsx` — Interactive showcase and playground

## Usage

```tsx
import { Button } from './index';

export function Example() {
  return (
    <>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
    </>
  );
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outline'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Padding and font-size preset |
| `loading` | `boolean` | `false` | Shows a spinner, sets `aria-busy`, and disables interaction |
| `fullWidth` | `boolean` | `false` | Expands the button to 100% of its container width |
| `leftIcon` | `ReactNode` | — | Optional icon rendered before the label |
| `rightIcon` | `ReactNode` | — | Optional icon rendered after the label |
| `disabled` | `boolean` | `false` | Disables the button |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type |

All other standard `HTMLButtonElement` attributes and `ref` forwarding are supported.

## Scripts

```bash
npm install
npm run dev       # Start the showcase dev server
npm test          # Run unit tests
npm run build     # Type-check and build for production
```

## Theming

Override the `--rcl-*` custom properties defined in `src/components/Button/Button.css` to match your design system.
