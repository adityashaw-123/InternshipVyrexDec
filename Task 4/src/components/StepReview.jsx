import { formatDisplayDate } from '../utils/validation.js';

function StepReview({
  values,
  errors,
  touched,
  onEditStep,
  onNotificationChange,
  onTermsChange,
  onBlur,
}) {
  return (
    <div className="step-panel">
      <div className="step-header">
        <h2 className="step-heading">Review & Preferences</h2>
        <p className="step-subheading">
          Double-check your details and choose your notification preferences.
        </p>
      </div>

      <div className="review-cards">
        <section className="review-card" aria-label="Personal information summary">
          <div className="review-card-header">
            <h3>Personal Info</h3>
            <button
              type="button"
              className="edit-link"
              onClick={() => onEditStep(1)}
            >
              Edit
            </button>
          </div>
          <dl className="review-list">
            <div className="review-row">
              <dt>Full name</dt>
              <dd>{`${values.firstName.trim()} ${values.lastName.trim()}`}</dd>
            </div>
            <div className="review-row">
              <dt>Email</dt>
              <dd>{values.email.trim()}</dd>
            </div>
            <div className="review-row">
              <dt>Phone</dt>
              <dd>{values.phone.trim() || 'Not provided'}</dd>
            </div>
            <div className="review-row">
              <dt>Date of birth</dt>
              <dd>{formatDisplayDate(values.dateOfBirth)}</dd>
            </div>
          </dl>
        </section>

        <section className="review-card" aria-label="Account setup summary">
          <div className="review-card-header">
            <h3>Account Setup</h3>
            <button
              type="button"
              className="edit-link"
              onClick={() => onEditStep(2)}
            >
              Edit
            </button>
          </div>
          <dl className="review-list">
            <div className="review-row">
              <dt>Username</dt>
              <dd>@{values.username.trim()}</dd>
            </div>
            <div className="review-row">
              <dt>Role</dt>
              <dd>{values.role}</dd>
            </div>
            <div className="review-row">
              <dt>Password</dt>
              <dd className="masked-password">{'•'.repeat(Math.min(values.password.length, 12))}</dd>
            </div>
            {values.bio.trim() && (
              <div className="review-row">
                <dt>Bio</dt>
                <dd>{values.bio.trim()}</dd>
              </div>
            )}
          </dl>
        </section>
      </div>

      <fieldset className="preferences-group">
        <legend className="preferences-legend">Email Preferences</legend>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={values.notifications.securityAlerts}
            onChange={(e) => onNotificationChange('securityAlerts', e.target.checked)}
          />
          <span className="checkbox-content">
            <span className="checkbox-title">Security alerts</span>
            <span className="checkbox-desc">Important updates about sign-ins and account safety.</span>
          </span>
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={values.notifications.productUpdates}
            onChange={(e) => onNotificationChange('productUpdates', e.target.checked)}
          />
          <span className="checkbox-content">
            <span className="checkbox-title">Product updates</span>
            <span className="checkbox-desc">New features, improvements, and release highlights.</span>
          </span>
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={values.notifications.weeklyDigest}
            onChange={(e) => onNotificationChange('weeklyDigest', e.target.checked)}
          />
          <span className="checkbox-content">
            <span className="checkbox-title">Weekly digest</span>
            <span className="checkbox-desc">A curated summary sent once every Monday.</span>
          </span>
        </label>
      </fieldset>

      <div className={`terms-box ${touched.agreeTerms && errors.agreeTerms ? 'has-error' : ''}`}>
        <label className="checkbox-row">
          <input
            id="agreeTerms"
            name="agreeTerms"
            type="checkbox"
            checked={values.agreeTerms}
            onChange={(e) => onTermsChange(e.target.checked)}
            onBlur={() => onBlur('agreeTerms')}
            aria-invalid={Boolean(touched.agreeTerms && errors.agreeTerms)}
            aria-describedby={touched.agreeTerms && errors.agreeTerms ? 'agreeTerms-error' : undefined}
          />
          <span className="checkbox-content">
            <span className="checkbox-title">
              I agree to the Terms of Service and Privacy Policy
              <span className="required-mark" aria-hidden="true">*</span>
            </span>
          </span>
        </label>
        {touched.agreeTerms && errors.agreeTerms && (
          <p id="agreeTerms-error" className="field-error terms-error" role="alert">
            {errors.agreeTerms}
          </p>
        )}
      </div>
    </div>
  );
}

export default StepReview;
