import FormField from './FormField.jsx';

function StepPersonal({ values, errors, touched, onChange, onBlur }) {
  const getDescribedBy = (id, hasHint) => {
    if (touched[id] && errors[id]) return `${id}-error`;
    if (hasHint) return `${id}-hint`;
    return undefined;
  };

  return (
    <div className="step-panel">
      <div className="step-header">
        <h2 className="step-heading">Personal Information</h2>
        <p className="step-subheading">
          Tell us a bit about yourself to set up your profile.
        </p>
      </div>

      <div className="field-grid two-col">
        <FormField
          id="firstName"
          label="First name"
          required
          error={touched.firstName ? errors.firstName : ''}
        >
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={values.firstName}
            onChange={(e) => onChange('firstName', e.target.value)}
            onBlur={() => onBlur('firstName')}
            placeholder="Alex"
            autoComplete="given-name"
            aria-invalid={Boolean(touched.firstName && errors.firstName)}
            aria-describedby={getDescribedBy('firstName', false)}
          />
        </FormField>

        <FormField
          id="lastName"
          label="Last name"
          required
          error={touched.lastName ? errors.lastName : ''}
        >
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={values.lastName}
            onChange={(e) => onChange('lastName', e.target.value)}
            onBlur={() => onBlur('lastName')}
            placeholder="Morgan"
            autoComplete="family-name"
            aria-invalid={Boolean(touched.lastName && errors.lastName)}
            aria-describedby={getDescribedBy('lastName', false)}
          />
        </FormField>
      </div>

      <FormField
        id="email"
        label="Email address"
        required
        error={touched.email ? errors.email : ''}
        hint="We will send your confirmation here."
      >
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={(e) => onChange('email', e.target.value)}
          onBlur={() => onBlur('email')}
          placeholder="alex.morgan@example.com"
          autoComplete="email"
          aria-invalid={Boolean(touched.email && errors.email)}
          aria-describedby={getDescribedBy('email', true)}
        />
      </FormField>

      <div className="field-grid two-col">
        <FormField
          id="phone"
          label="Phone number"
          optional
          error={touched.phone ? errors.phone : ''}
          hint="Include country code if outside your region."
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            onBlur={() => onBlur('phone')}
            placeholder="+1 (555) 234-5678"
            autoComplete="tel"
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={getDescribedBy('phone', true)}
          />
        </FormField>

        <FormField
          id="dateOfBirth"
          label="Date of birth"
          required
          error={touched.dateOfBirth ? errors.dateOfBirth : ''}
        >
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            value={values.dateOfBirth}
            onChange={(e) => onChange('dateOfBirth', e.target.value)}
            onBlur={() => onBlur('dateOfBirth')}
            autoComplete="bday"
            aria-invalid={Boolean(touched.dateOfBirth && errors.dateOfBirth)}
            aria-describedby={getDescribedBy('dateOfBirth', false)}
          />
        </FormField>
      </div>
    </div>
  );
}

export default StepPersonal;
