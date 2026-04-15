'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { Contact, ContactFormData, ContactFormErrors } from '@/types';
import { validateContactForm } from '@/hooks/useContacts';
import { cn } from '@/lib/utils';

interface ContactFormModalProps {
  isOpen: boolean;
  contact?: Contact | null;
  onClose: () => void;
  onSubmit: (data: ContactFormData) => void;
}

const EMPTY_FORM: ContactFormData = { name: '', email: '', phone: '' };

export function ContactFormModal({
  isOpen,
  contact,
  onClose,
  onSubmit,
}: ContactFormModalProps) {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const firstInputRef = useRef<HTMLInputElement>(null);
  const isEditing = Boolean(contact);

  // Populate form when editing
  useEffect(() => {
    if (isOpen) {
      if (contact) {
        setForm({ name: contact.name, email: contact.email, phone: contact.phone });
      } else {
        setForm(EMPTY_FORM);
      }
      setErrors({});
      setTouched({});
    }
  }, [isOpen, contact]);

  // Focus first input when modal opens
  useEffect(() => {
    if (isOpen) {
      const timeout = setTimeout(() => firstInputRef.current?.focus(), 50);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (field: keyof ContactFormData, value: string) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      setErrors(validateContactForm(updated));
    }
  };

  const handleBlur = (field: keyof ContactFormData) => {
    setTouched((prev: Record<string, boolean>) => ({ ...prev, [field]: true }));
    setErrors(validateContactForm(form));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, phone: true };
    setTouched(allTouched);
    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    onSubmit(form);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold',
                isEditing ? 'bg-amber-500' : 'bg-blue-600'
              )}
            >
              {isEditing ? '✏️' : '＋'}
            </div>
            <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
              {isEditing ? 'Editar contacto' : 'Nuevo contacto'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Cerrar"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-5 space-y-4">
            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Nombre completo <span className="text-red-500">*</span>
              </label>
              <input
                ref={firstInputRef}
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                placeholder="Ej: Juan Pérez"
                className={cn(
                  'w-full px-3 py-2 rounded-lg border text-sm transition-colors outline-none',
                  'focus:ring-2 focus:ring-offset-0',
                  errors.name && touched.name
                    ? 'border-red-400 focus:ring-red-200 bg-red-50'
                    : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500 bg-white'
                )}
              />
              {errors.name && touched.name && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <span>⚠</span> {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                placeholder="Ej: juan@ejemplo.com"
                className={cn(
                  'w-full px-3 py-2 rounded-lg border text-sm transition-colors outline-none',
                  'focus:ring-2 focus:ring-offset-0',
                  errors.email && touched.email
                    ? 'border-red-400 focus:ring-red-200 bg-red-50'
                    : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500 bg-white'
                )}
              />
              {errors.email && touched.email && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <span>⚠</span> {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Teléfono <span className="text-red-500">*</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={form.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                placeholder="Ej: +54 11 1234-5678"
                className={cn(
                  'w-full px-3 py-2 rounded-lg border text-sm transition-colors outline-none',
                  'focus:ring-2 focus:ring-offset-0',
                  errors.phone && touched.phone
                    ? 'border-red-400 focus:ring-red-200 bg-red-50'
                    : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500 bg-white'
                )}
              />
              {errors.phone && touched.phone && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <span>⚠</span> {errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 bg-gray-50 rounded-b-2xl border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className={cn(
                'px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors',
                isEditing
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : 'bg-blue-600 hover:bg-blue-700'
              )}
            >
              {isEditing ? 'Guardar cambios' : 'Agregar contacto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
