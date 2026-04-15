'use client';

import { useState, useCallback, useMemo } from 'react';

// ---------------------------------------------------------------------------
// Validation rule types
// ---------------------------------------------------------------------------

/** All supported validation rules for a single field. */
export interface FieldRules {
  /** Field must have a non-empty value. */
  required?: boolean | { value: boolean; message: string };
  /** Minimum number of characters. */
  minLength?: number | { value: number; message: string };
  /** Maximum number of characters. */
  maxLength?: number | { value: number; message: string };
  /** Custom regex pattern the value must match. */
  pattern?: RegExp | { value: RegExp; message: string };
  /** Validate the value as a well-formed e-mail address. */
  email?: boolean | { value: boolean; message: string };
}

/**
 * Schema maps every form field name to its validation rules.
 * `TValues` is inferred automatically from the initial values you pass.
 */
export type ValidationSchema<TValues extends Record<string, string>> = {
  [K in keyof TValues]?: FieldRules;
};

/** Map of field names → current error message (empty string = no error). */
export type FormErrors<TValues extends Record<string, string>> = {
  [K in keyof TValues]: string;
};

// ---------------------------------------------------------------------------
// Return type
// ---------------------------------------------------------------------------

export interface UseFormValidationReturn<TValues extends Record<string, string>> {
  /** Current field values. */
  values: TValues;
  /** Current field error messages (empty string means valid). */
  errors: FormErrors<TValues>;
  /** Whether every field passes its validation rules. */
  isValid: boolean;
  /**
   * onChange handler — wire directly to any `<input>`, `<select>`, or
   * `<textarea>` element whose `name` matches a key in `TValues`.
   */
  handleChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
  /**
   * Returns an onSubmit handler.  Validates all fields; if all pass it
   * calls `onSuccess` with the current values; otherwise it surfaces
   * errors without calling `onSuccess`.
   */
  handleSubmit: (
    onSuccess: (values: TValues) => void | Promise<void>,
  ) => (event: React.FormEvent<HTMLFormElement>) => void;
  /** Reset all values and errors to their initial state. */
  reset: () => void;
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normaliseRequired(rule: FieldRules['required']): { active: boolean; message: string } {
  if (rule === undefined) return { active: false, message: '' };
  if (typeof rule === 'boolean') return { active: rule, message: 'This field is required' };
  return { active: rule.value, message: rule.message };
}

function normaliseMinLength(
  rule: FieldRules['minLength'],
): { value: number; message: string } | null {
  if (rule === undefined) return null;
  if (typeof rule === 'number') return { value: rule, message: `Minimum length is ${rule} characters` };
  return { value: rule.value, message: rule.message };
}

function normaliseMaxLength(
  rule: FieldRules['maxLength'],
): { value: number; message: string } | null {
  if (rule === undefined) return null;
  if (typeof rule === 'number') return { value: rule, message: `Maximum length is ${rule} characters` };
  return { value: rule.value, message: rule.message };
}

function normalisePattern(
  rule: FieldRules['pattern'],
): { value: RegExp; message: string } | null {
  if (rule === undefined) return null;
  if (rule instanceof RegExp) return { value: rule, message: 'Value does not match the required pattern' };
  return { value: rule.value, message: rule.message };
}

function normaliseEmail(rule: FieldRules['email']): { active: boolean; message: string } {
  if (rule === undefined) return { active: false, message: '' };
  if (typeof rule === 'boolean') return { active: rule, message: 'Please enter a valid e-mail address' };
  return { active: rule.value, message: rule.message };
}

/**
 * Run all validation rules for a single field value.
 * Returns an error message string, or an empty string when the value is valid.
 */
function validateField(value: string, rules: FieldRules | undefined): string {
  if (!rules) return '';

  const required = normaliseRequired(rules.required);
  if (required.active && value.trim() === '') {
    return required.message;
  }

  // Skip length / pattern / email checks for empty optional fields
  if (value === '') return '';

  const minLength = normaliseMinLength(rules.minLength);
  if (minLength !== null && value.length < minLength.value) {
    return minLength.message;
  }

  const maxLength = normaliseMaxLength(rules.maxLength);
  if (maxLength !== null && value.length > maxLength.value) {
    return maxLength.message;
  }

  const pattern = normalisePattern(rules.pattern);
  if (pattern !== null && !pattern.value.test(value)) {
    return pattern.message;
  }

  const email = normaliseEmail(rules.email);
  if (email.active && !EMAIL_REGEX.test(value)) {
    return email.message;
  }

  return '';
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * `useFormValidation` — generic, schema-driven form validation hook.
 *
 * @param initialValues - Object whose keys are field names and values are the
 *   initial field values (usually empty strings).
 * @param schema - Validation rules keyed by the same field names.
 *
 * @example
 * ```tsx
 * const { values, errors, handleChange, handleSubmit, isValid } =
 *   useFormValidation(
 *     { email: '', password: '' },
 *     {
 *       email:    { required: true, email: true },
 *       password: { required: true, minLength: 8 },
 *     },
 *   );
 * ```
 */
export function useFormValidation<TValues extends Record<string, string>>(
  initialValues: TValues,
  schema: ValidationSchema<TValues>,
): UseFormValidationReturn<TValues> {
  const [values, setValues] = useState<TValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors<TValues>>(
    () =>
      Object.fromEntries(Object.keys(initialValues).map((k) => [k, ''])) as FormErrors<TValues>,
  );
  // Track which fields have been touched so we only show errors after
  // the user has interacted with them (or after a submit attempt).
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // ---------------------------------------------------------------------------
  // Derived state
  // ---------------------------------------------------------------------------

  /** True only when every field is error-free according to the schema. */
  const isValid = useMemo<boolean>(() => {
    return (Object.keys(initialValues) as Array<keyof TValues>).every(
      (key) => validateField(values[key], schema[key]) === '',
    );
  }, [values, schema, initialValues]);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  const handleChange = useCallback(
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const { name, value } = event.target;
      const fieldName = name as keyof TValues;

      setValues((prev) => ({ ...prev, [fieldName]: value }));
      setTouched((prev) => ({ ...prev, [name]: true }));

      // Only surface errors for already-touched fields during typing
      if (touched[name]) {
        const errorMessage = validateField(value, schema[fieldName]);
        setErrors((prev) => ({ ...prev, [fieldName]: errorMessage }));
      }
    },
    [schema, touched],
  );

  const handleSubmit = useCallback(
    (onSuccess: (values: TValues) => void | Promise<void>) =>
      (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Validate every field and mark all as touched
        const newErrors = Object.fromEntries(
          (Object.keys(initialValues) as Array<keyof TValues>).map((key) => [
            key,
            validateField(values[key], schema[key]),
          ]),
        ) as FormErrors<TValues>;

        setErrors(newErrors);
        setTouched(
          Object.fromEntries(Object.keys(initialValues).map((k) => [k, true])),
        );

        const hasErrors = Object.values(newErrors).some((msg) => msg !== '');
        if (!hasErrors) {
          void onSuccess(values);
        }
      },
    [initialValues, values, schema],
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors(
      Object.fromEntries(
        Object.keys(initialValues).map((k) => [k, '']),
      ) as FormErrors<TValues>,
    );
    setTouched({});
  }, [initialValues]);

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  return { values, errors, handleChange, handleSubmit, isValid, reset };
}
