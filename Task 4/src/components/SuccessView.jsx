function SuccessView({ values, onReset }) {
  const enabledPrefs = Object.entries(values.notifications)
    .filter(([, enabled]) => enabled)
    .map(([key]) => {
      if (key === 'securityAlerts') return 'Security alerts';
      if (key === 'productUpdates') return 'Product updates';
      return 'Weekly digest';
    });

  return (
    <div className="success-view" role="status" aria-live="polite">
      <div className="success-icon-wrap" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="success-icon">
          <path
            d="M5 12.5L9.5 17L19 7.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="success-heading">Account created</h2>
      <p className="success-message">
        Welcome aboard, <strong>{values.firstName.trim()}</strong>. Your registration is complete and we have sent a confirmation to <strong>{values.email.trim()}</strong>.
      </p>

      <div className="success-summary">
        <dl className="review-list">
          <div className="review-row">
            <dt>Name</dt>
            <dd>{`${values.firstName.trim()} ${values.lastName.trim()}`}</dd>
          </div>
          <div className="review-row">
            <dt>Username</dt>
            <dd>@{values.username.trim()}</dd>
          </div>
          <div className="review-row">
            <dt>Role</dt>
            <dd>{values.role}</dd>
          </div>
          <div className="review-row">
            <dt>Notifications</dt>
            <dd>{enabledPrefs.length > 0 ? enabledPrefs.join(', ') : 'None selected'}</dd>
          </div>
        </dl>
      </div>

      <button type="button" className="btn btn-primary" onClick={onReset}>
        Start New Registration
      </button>
    </div>
  );
}

export default SuccessView;
