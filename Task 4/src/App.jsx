import { useState } from 'react';
import ProgressIndicator from './components/ProgressIndicator.jsx';
import StepPersonal from './components/StepPersonal.jsx';
import StepAccount from './components/StepAccount.jsx';
import StepReview from './components/StepReview.jsx';
import SuccessView from './components/SuccessView.jsx';
import {
  INITIAL_FORM_DATA,
  STEP_FIELDS,
  STEPS,
  validateField,
  validateStep,
} from './utils/validation.js';
import './App.css';

function focusFirstInvalid(errors, step) {
  const fields = STEP_FIELDS[step] || [];
  const firstErrorField = fields.find((field) => errors[field]);
  if (!firstErrorField) return;
  const element = document.getElementById(firstErrorField);
  if (element) {
    element.focus();
  }
}

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [values, setValues] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFieldChange = (name, value) => {
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, nextValues),
      }));
    }

    if (name === 'password' && touched.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateField('confirmPassword', nextValues),
      }));
    }
  };

  const handleFieldBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, values),
    }));
  };

  const handleNotificationChange = (key, checked) => {
    setValues((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: checked,
      },
    }));
  };

  const handleTermsChange = (checked) => {
    const nextValues = { ...values, agreeTerms: checked };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, agreeTerms: true }));
    setErrors((prev) => ({
      ...prev,
      agreeTerms: validateField('agreeTerms', nextValues),
    }));
  };

  const markStepTouched = (step) => {
    const fields = STEP_FIELDS[step] || [];
    const updates = {};
    fields.forEach((field) => {
      updates[field] = true;
    });
    setTouched((prev) => ({ ...prev, ...updates }));
  };

  const clearTermsValidation = () => {
    setTouched((prev) => {
      if (!prev.agreeTerms) return prev;
      const next = { ...prev };
      delete next.agreeTerms;
      return next;
    });
    setErrors((prev) => {
      if (!prev.agreeTerms) return prev;
      const next = { ...prev };
      delete next.agreeTerms;
      return next;
    });
  };

  const handleBack = () => {
    if (currentStep === STEPS.length) {
      clearTermsValidation();
    }
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleStepJump = (targetStep) => {
    if (targetStep < currentStep) {
      if (currentStep === STEPS.length) {
        clearTermsValidation();
      }
      setCurrentStep(targetStep);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const stepErrors = validateStep(currentStep, values);
    markStepTouched(currentStep);
    setErrors((prev) => ({ ...prev, ...stepErrors }));

    if (Object.keys(stepErrors).length > 0) {
      focusFirstInvalid(stepErrors, currentStep);
      return;
    }

    if (currentStep < STEPS.length) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_FORM_DATA);
    setErrors({});
    setTouched({});
    setCurrentStep(1);
    setIsSubmitted(false);
  };

  const stepMeta = STEPS.find((step) => step.id === currentStep);

  return (
    <div className="page-shell">
      <main className="form-card">
        <header className="card-header">
          <div className="header-top">
            <span className="brand-badge">Onboarding</span>
            {!isSubmitted && (
              <span className="step-counter" aria-live="polite">
                Step {currentStep} of {STEPS.length}
              </span>
            )}
          </div>
          <h1 className="card-title">Create your account</h1>
          <p className="card-subtitle">
            Complete the three quick steps below to get started.
          </p>
        </header>

        {isSubmitted ? (
          <SuccessView values={values} onReset={handleReset} />
        ) : (
          <>
            <ProgressIndicator
              steps={STEPS}
              currentStep={currentStep}
              onStepClick={handleStepJump}
            />

            <form onSubmit={handleSubmit} noValidate className="step-form">
              {currentStep === 1 && (
                <StepPersonal
                  values={values}
                  errors={errors}
                  touched={touched}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                />
              )}

              {currentStep === 2 && (
                <StepAccount
                  values={values}
                  errors={errors}
                  touched={touched}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                />
              )}

              {currentStep === 3 && (
                <StepReview
                  values={values}
                  errors={errors}
                  touched={touched}
                  onEditStep={handleStepJump}
                  onNotificationChange={handleNotificationChange}
                  onTermsChange={handleTermsChange}
                  onBlur={handleFieldBlur}
                />
              )}

              <footer className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  aria-label={
                    currentStep === STEPS.length
                      ? 'Submit registration'
                      : `Continue to ${STEPS[currentStep]?.title || 'next step'}`
                  }
                >
                  {currentStep === STEPS.length ? 'Submit' : 'Continue'}
                  {currentStep < STEPS.length && (
                    <svg viewBox="0 0 20 20" fill="none" className="btn-arrow" aria-hidden="true">
                      <path
                        d="M7.5 5L12.5 10L7.5 15"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </footer>
              <p className="sr-only" aria-live="polite">
                Now on step {currentStep}: {stepMeta?.title}
              </p>
            </form>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
