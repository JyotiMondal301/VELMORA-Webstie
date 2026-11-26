import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_SUBJECTS,
  createSubmittedInquiry,
  hasFormErrors,
  validateContactForm,
  type ContactFormData,
} from './contactForm';

test('validateContactForm rejects empty submission with field-level errors', () => {
  const empty: ContactFormData = {
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  };
  const errors = validateContactForm(empty);
  assert.equal(hasFormErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);
  assert.equal(errors.subject, undefined);
});

test('validateContactForm rejects malformed email and short message', () => {
  const invalid: ContactFormData = {
    name: 'Alex Rivera',
    email: 'not-an-email',
    subject: 'Publishing & Press',
    message: 'Too short',
  };
  const errors = validateContactForm(invalid);
  assert.equal(hasFormErrors(errors), true);
  assert.equal(errors.name, undefined);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test('validateContactForm accepts valid trimmed inputs', () => {
  const valid: ContactFormData = {
    name: '  Elena Vance  ',
    email: 'elena@publisher.example',
    subject: 'Collaboration',
    message: 'We would love to discuss sound design collaboration for Project 01.',
  };
  const errors = validateContactForm(valid);
  assert.equal(hasFormErrors(errors), false);
});

test('CONTACT_SUBJECTS includes all three requested inquiry types', () => {
  assert.deepEqual(CONTACT_SUBJECTS, [
    'General Inquiry',
    'Publishing & Press',
    'Collaboration',
  ]);
});

test('createSubmittedInquiry trims fields and generates deterministic reference ID', () => {
  const fixedDate = new Date('2026-11-26T18:30:00.000Z');
  const inquiry = createSubmittedInquiry(
    {
      name: '  Jyoti Monda  ',
      email: ' press@example.com ',
      subject: 'Publishing & Press',
      message: '  Requesting press kit details for VELMORA INTERACTIVE.  ',
    },
    fixedDate
  );

  assert.equal(inquiry.name, 'Jyoti Monda');
  assert.equal(inquiry.email, 'press@example.com');
  assert.equal(inquiry.subject, 'Publishing & Press');
  assert.equal(inquiry.message, 'Requesting press kit details for VELMORA INTERACTIVE.');
  assert.equal(inquiry.submittedAtIso, '2026-11-26T18:30:00.000Z');
  assert.match(inquiry.referenceId, /^VLM-\d{6}$/);
});
