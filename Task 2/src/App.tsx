import { useState } from 'react';
import { Button, type ButtonSize, type ButtonVariant } from './index';

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const SparkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
  </svg>
);

const variants: ButtonVariant[] = ['primary', 'secondary', 'outline'];
const sizes: ButtonSize[] = ['sm', 'md', 'lg'];

export function App() {
  const [clicks, setClicks] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ButtonVariant>('primary');
  const [selectedSize, setSelectedSize] = useState<ButtonSize>('md');
  const [isLoading, setIsLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isFullWidth, setIsFullWidth] = useState(false);

  const handleSimulatedAction = () => {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 1200);
  };

  return (
    <main className="demo-page">
      <header className="demo-header">
        <span className="demo-badge">React Component Library</span>
        <h1>Button Component</h1>
        <p className="demo-subtitle">
          A reusable, accessible React button supporting <code>primary</code>,{' '}
          <code>secondary</code>, and <code>outline</code> variants with CSS variable theming.
        </p>
      </header>

      <section className="demo-card" aria-labelledby="variants-heading">
        <div className="demo-card__head">
          <h2 id="variants-heading">Variants</h2>
          <p>The three core visual styles for primary actions, secondary actions, and bordered controls.</p>
        </div>
        <div className="demo-row">
          <Button variant="primary" onClick={() => setClicks((c) => c + 1)}>
            Primary
          </Button>
          <Button variant="secondary" onClick={() => setClicks((c) => c + 1)}>
            Secondary
          </Button>
          <Button variant="outline" onClick={() => setClicks((c) => c + 1)}>
            Outline
          </Button>
        </div>
        <p className="demo-hint">Total variant clicks: <strong>{clicks}</strong></p>
      </section>

      <section className="demo-card" aria-labelledby="sizes-heading">
        <div className="demo-card__head">
          <h2 id="sizes-heading">Sizes</h2>
          <p>Small, medium, and large presets across every variant.</p>
        </div>
        <div className="demo-grid">
          {variants.map((variant) => (
            <div key={variant} className="demo-row">
              {sizes.map((size) => (
                <Button key={`${variant}-${size}`} variant={variant} size={size}>
                  {variant[0].toUpperCase() + variant.slice(1)} {size.toUpperCase()}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="demo-card" aria-labelledby="states-heading">
        <div className="demo-card__head">
          <h2 id="states-heading">States &amp; Icons</h2>
          <p>Built-in disabled, loading, and leading/trailing icon support.</p>
        </div>
        <div className="demo-row">
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Button variant="secondary" disabled>
            Disabled
          </Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
          <Button variant="primary" loading>
            Saving...
          </Button>
          <Button variant="outline" leftIcon={<SparkIcon />}>
            With Left Icon
          </Button>
          <Button variant="primary" rightIcon={<ArrowRightIcon />} onClick={handleSimulatedAction}>
            Continue
          </Button>
        </div>
      </section>

      <section className="demo-card" aria-labelledby="playground-heading">
        <div className="demo-card__head">
          <h2 id="playground-heading">Interactive Playground</h2>
          <p>Combine props and preview the button live.</p>
        </div>

        <div className="playground-controls">
          <label className="control-group">
            <span>Variant</span>
            <select
              value={selectedVariant}
              onChange={(e) => setSelectedVariant(e.target.value as ButtonVariant)}
            >
              {variants.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="control-group">
            <span>Size</span>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value as ButtonSize)}
            >
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className="control-check">
            <input
              type="checkbox"
              checked={isLoading}
              onChange={(e) => setIsLoading(e.target.checked)}
            />
            loading
          </label>

          <label className="control-check">
            <input
              type="checkbox"
              checked={isDisabled}
              onChange={(e) => setIsDisabled(e.target.checked)}
            />
            disabled
          </label>

          <label className="control-check">
            <input
              type="checkbox"
              checked={isFullWidth}
              onChange={(e) => setIsFullWidth(e.target.checked)}
            />
            fullWidth
          </label>
        </div>

        <div className="playground-stage">
          <Button
            variant={selectedVariant}
            size={selectedSize}
            loading={isLoading}
            disabled={isDisabled}
            fullWidth={isFullWidth}
          >
            Preview Button
          </Button>
        </div>

        <pre className="code-block">
          <code>{`<Button
  variant="${selectedVariant}"
  size="${selectedSize}"${isLoading ? '\n  loading' : ''}${isDisabled ? '\n  disabled' : ''}${isFullWidth ? '\n  fullWidth' : ''}
>
  Preview Button
</Button>`}</code>
        </pre>
      </section>
    </main>
  );
}
