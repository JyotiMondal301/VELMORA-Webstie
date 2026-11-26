export type ContactSubject = 'General Inquiry' | 'Publishing & Press' | 'Collaboration';

export const CONTACT_SUBJECTS: readonly ContactSubject[] = [
  'General Inquiry',
  'Publishing & Press',
  'Collaboration',
];

export interface ContactFormData {
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface SubmittedInquiry {
  referenceId: string;
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
  submittedAtIso: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = data.name.trim();
  const trimmedEmail = data.email.trim();
  const trimmedMessage = data.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (trimmedName.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!CONTACT_SUBJECTS.includes(data.subject)) {
    errors.subject = 'Please select an inquiry subject.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  } else if (trimmedMessage.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  return errors;
}

export function hasFormErrors(errors: ContactFormErrors): boolean {
  return Object.values(errors).some((msg) => typeof msg === 'string' && msg.length > 0);
}

export function createSubmittedInquiry(
  data: ContactFormData,
  submittedAt: Date = new Date()
): SubmittedInquiry {
  const suffix = String(submittedAt.getTime()).slice(-6);
  return {
    referenceId: `VLM-${suffix}`,
    name: data.name.trim(),
    email: data.email.trim(),
    subject: data.subject,
    message: data.message.trim(),
    submittedAtIso: submittedAt.toISOString(),
  };
}
