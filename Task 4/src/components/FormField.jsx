function FormField({ id, label, required = false, optional = false, error, hint, children }) {
  return (
    <div className={`form-field ${error ? 'has-error' : ''}`}>
      <div className="field-label-row">
        <label htmlFor={id} className="field-label">
          {label}
          {required && <span className="required-mark" aria-hidden="true">*</span>}
        </label>
        {optional && <span className="optional-tag">Optional</span>}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      ) : (
        hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>
      )}
    </div>
  );
}

export default FormField;
