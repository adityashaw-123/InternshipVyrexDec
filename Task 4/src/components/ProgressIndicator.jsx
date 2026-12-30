function ProgressIndicator({ steps, currentStep, onStepClick }) {
  const progressPercent = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <nav className="progress-nav" aria-label="Form progress">
      <div className="progress-track-wrapper">
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-track-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <ol className="progress-steps">
          {steps.map((step) => {
            const isCompleted = step.id < currentStep;
            const isCurrent = step.id === currentStep;
            const isClickable = isCompleted;

            return (
              <li
                key={step.id}
                className={`progress-step ${isCompleted ? 'completed' : ''} ${
                  isCurrent ? 'current' : ''
                }`}
              >
                <button
                  type="button"
                  className="step-button"
                  onClick={() => isClickable && onStepClick(step.id)}
                  disabled={!isClickable}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Step ${step.id}: ${step.title}${
                    isCompleted ? ' (completed, click to edit)' : ''
                  }`}
                >
                  <span className="step-circle">
                    {isCompleted ? (
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        className="step-check-icon"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 10.5L8.2 13.7L15 6.8"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      step.id
                    )}
                  </span>
                  <span className="step-text">
                    <span className="step-title">{step.title}</span>
                    <span className="step-desc">{step.description}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

export default ProgressIndicator;
