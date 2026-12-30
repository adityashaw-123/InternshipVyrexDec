export const STEPS = [
  { id: 1, title: 'Personal Info', description: 'Basic details about you' },
  { id: 2, title: 'Account Setup', description: 'Credentials and role' },
  { id: 3, title: 'Review', description: 'Confirm and submit' },
];

export const ROLE_OPTIONS = [
  'Developer',
  'Designer',
  'Product Manager',
  'Data Analyst',
  'Student',
  'Other',
];

export const INITIAL_FORM_DATA = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: '',
  bio: '',
  notifications: {
    productUpdates: true,
    weeklyDigest: false,
    securityAlerts: true,
  },
  agreeTerms: false,
};

export const STEP_FIELDS = {
  1: ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth'],
  2: ['username', 'password', 'confirmPassword', 'role', 'bio'],
  3: ['agreeTerms'],
};

const NAME_PATTERN = /^[A-Za-z][A-Za-z\s'-]*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+]?[\d\s().-]+$/;
const USERNAME_PATTERN = /^[A-Za-z0-9._]+$/;

function parseLocalDate(value) {
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return null;
  }
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function getPasswordChecks(password) {
  return [
    { label: 'At least 8 characters', passed: password.length >= 8 },
    { label: 'One uppercase letter', passed: /[A-Z]/.test(password) },
    { label: 'One lowercase letter', passed: /[a-z]/.test(password) },
    { label: 'One number', passed: /\d/.test(password) },
  ];
}

export function getPasswordStrength(password) {
  if (!password) {
    return { score: 0, label: '', level: 'none' };
  }
  const checks = getPasswordChecks(password);
  const passedCount = checks.filter((item) => item.passed).length;
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const isLong = password.length >= 12;

  if (passedCount <= 1) {
    return { score: 1, label: 'Weak', level: 'weak' };
  }
  if (passedCount === 2) {
    return { score: 2, label: 'Fair', level: 'fair' };
  }
  if (passedCount === 3) {
    return { score: 3, label: 'Good', level: 'good' };
  }
  if (hasSymbol || isLong) {
    return { score: 4, label: 'Strong', level: 'strong' };
  }
  return { score: 3, label: 'Good', level: 'good' };
}

export function validateField(name, values) {
  const raw = values[name];
  const value = typeof raw === 'string' ? raw.trim() : raw;

  switch (name) {
    case 'firstName':
      if (!value) return 'First name is required.';
      if (value.length < 2) return 'First name must be at least 2 characters.';
      if (!NAME_PATTERN.test(value)) return 'Use only letters, spaces, hyphens, or apostrophes.';
      return '';

    case 'lastName':
      if (!value) return 'Last name is required.';
      if (value.length < 2) return 'Last name must be at least 2 characters.';
      if (!NAME_PATTERN.test(value)) return 'Use only letters, spaces, hyphens, or apostrophes.';
      return '';

    case 'email':
      if (!value) return 'Email address is required.';
      if (!EMAIL_PATTERN.test(value)) return 'Enter a valid email address.';
      return '';

    case 'phone': {
      if (!value) return '';
      if (!PHONE_PATTERN.test(value)) return 'Phone number contains invalid characters.';
      const digits = value.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return 'Enter a valid phone number (7–15 digits).';
      }
      return '';
    }

    case 'dateOfBirth': {
      if (!value) return 'Date of birth is required.';
      const birthDate = parseLocalDate(value);
      if (!birthDate) return 'Enter a valid date.';
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (birthDate > today) return 'Date of birth cannot be in the future.';
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age -= 1;
      }
      if (age < 13) return 'You must be at least 13 years old.';
      if (age > 120) return 'Enter a realistic date of birth.';
      return '';
    }

    case 'username':
      if (!value) return 'Username is required.';
      if (value.length < 3) return 'Username must be at least 3 characters.';
      if (value.length > 20) return 'Username must be 20 characters or fewer.';
      if (!USERNAME_PATTERN.test(value)) {
        return 'Use only letters, numbers, dots, or underscores.';
      }
      return '';

    case 'password':
      if (!values.password) return 'Password is required.';
      if (values.password.length < 8) return 'Password must be at least 8 characters.';
      if (!/[A-Z]/.test(values.password)) return 'Include at least one uppercase letter.';
      if (!/[a-z]/.test(values.password)) return 'Include at least one lowercase letter.';
      if (!/\d/.test(values.password)) return 'Include at least one number.';
      return '';

    case 'confirmPassword':
      if (!values.confirmPassword) return 'Please confirm your password.';
      if (values.confirmPassword !== values.password) return 'Passwords do not match.';
      return '';

    case 'role':
      if (!value) return 'Please select a role.';
      return '';

    case 'bio':
      if (values.bio.length > 200) return 'Bio must be 200 characters or fewer.';
      return '';

    case 'agreeTerms':
      if (!values.agreeTerms) return 'You must accept the terms and privacy policy to continue.';
      return '';

    default:
      return '';
  }
}

export function validateStep(step, values) {
  const fields = STEP_FIELDS[step] || [];
  const errors = {};
  fields.forEach((field) => {
    const message = validateField(field, values);
    if (message) {
      errors[field] = message;
    }
  });
  return errors;
}

export function formatDisplayDate(value) {
  if (!value) return '—';
  const parsed = parseLocalDate(value);
  if (!parsed) return value;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
