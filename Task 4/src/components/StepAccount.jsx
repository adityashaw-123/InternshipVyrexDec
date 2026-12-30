import { useState } from 'react';
import FormField from './FormField.jsx';
import {
  ROLE_OPTIONS,
  getPasswordChecks,
  getPasswordStrength,
} from '../utils/validation.js';

function EyeIcon({ visible }) {
  if (visible) {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="eye-icon" aria-hidden="true">
        <path
          d="M2.5 10C4.2 6.8 6.9 5.2 10 5.2C13.1 5.2 15.8 6.8 17.5 10C15.8 13.2 13.1 14.8 10 14.8C6.9 14.8 4.2 13.2 2.5 10Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M3.5 16.5L16.5 3.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" className="eye-icon" aria-hidden="true">
      <path
        d="M2.5 10C4.2 6.8 6.9 5.2 10 5.2C13.1 5.2 15.8 6.8 17.5 10C15.8 13.2 13.1 14.8 10 14.8C6.9 14.8 4.2 13.2 2.5 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function StepAccount({ values, errors, touched, onChange, onBlur }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const checks = getPasswordChecks(values.password);
  const strength = getPasswordStrength(values.password);

  const getDescribedBy = (id, hasHint) => {
    if (touched[id] && errors[id]) return `${id}-error`;
    if (hasHint) return `${id}-hint`;
    return undefined;
  };

  return (
    <div className="step-panel">
      <div className="step-header">
        <h2 className="step-heading">Account Setup</h2>
        <p className="step-subheading">
          Create your login credentials and select your primary role.
        </p>
      </div>

      <div className="field-grid two-col">
        <FormField
          id="username"
          label="Username"
          required
          error={touched.username ? errors.username : ''}
          hint="3–20 characters: letters, numbers, dots, underscores."
        >
          <input
            id="username"
            name="username"
            type="text"
            value={values.username}
            onChange={(e) => onChange('username', e.target.value)}
            onBlur={() => onBlur('username')}
            placeholder="alex.morgan"
            autoComplete="username"
            aria-invalid={Boolean(touched.username && errors.username)}
            aria-describedby={getDescribedBy('username', true)}
          />
        </FormField>

        <FormField
          id="role"
          label="Role"
          required
          error={touched.role ? errors.role : ''}
        >
          <select
            id="role"
            name="role"
            value={values.role}
            onChange={(e) => onChange('role', e.target.value)}
            onBlur={() => onBlur('role')}
            aria-invalid={Boolean(touched.role && errors.role)}
            aria-describedby={getDescribedBy('role', false)}
          >
            <option value="">Select your role</option>
            {ROLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="password"
        label="Password"
        required
        error={touched.password ? errors.password : ''}
      >
        <div className="password-input-wrap">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={values.password}
            onChange={(e) => onChange('password', e.target.value)}
            onBlur={() => onBlur('password')}
            placeholder="Create a strong password"
            autoComplete="new-password"
            aria-invalid={Boolean(touched.password && errors.password)}
            aria-describedby={getDescribedBy('password', false)}
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <EyeIcon visible={showPassword} />
          </button>
        </div>

        <div className="strength-section">
          <div className="strength-header">
            <div className="strength-bars" aria-hidden="true">
              {[1, 2, 3, 4].map((index) => (
                <span
                  key={index}
                  className={`strength-bar ${
                    strength.score >= index ? `active level-${strength.level}` : ''
                  }`}
                />
              ))}
            </div>
            {strength.label && (
              <span className={`strength-label level-${strength.level}`}>
                {strength.label}
              </span>
            )}
          </div>
          <ul className="password-checklist" aria-label="Password requirements">
            {checks.map((item) => (
              <li
                key={item.label}
                className={`check-item ${item.passed ? 'passed' : ''}`}
              >
                <span className="check-dot" aria-hidden="true">
                  {item.passed ? '✓' : '·'}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </FormField>

      <FormField
        id="confirmPassword"
        label="Confirm password"
        required
        error={touched.confirmPassword ? errors.confirmPassword : ''}
      >
        <div className="password-input-wrap">
          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            value={values.confirmPassword}
            onChange={(e) => onChange('confirmPassword', e.target.value)}
            onBlur={() => onBlur('confirmPassword')}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            aria-invalid={Boolean(touched.confirmPassword && errors.confirmPassword)}
            aria-describedby={getDescribedBy('confirmPassword', false)}
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
          >
            <EyeIcon visible={showConfirm} />
          </button>
        </div>
      </FormField>

      <FormField
        id="bio"
        label="Short bio"
        optional
        error={touched.bio ? errors.bio : ''}
      >
        <textarea
          id="bio"
          name="bio"
          rows={3}
          value={values.bio}
          onChange={(e) => onChange('bio', e.target.value)}
          onBlur={() => onBlur('bio')}
          placeholder="A brief note about what you work on or enjoy building..."
          maxLength={220}
          aria-invalid={Boolean(touched.bio && errors.bio)}
          aria-describedby={getDescribedBy('bio', false)}
        />
        <div
          className={`char-counter ${values.bio.length > 200 ? 'over-limit' : ''}`}
        >
          {values.bio.length} / 200
        </div>
      </FormField>
    </div>
  );
}

export default StepAccount;
