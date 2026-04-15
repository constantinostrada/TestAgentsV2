'use client';

import { useEffect, useRef, useState } from 'react';
import { Employee, CreateEmployeeInput, DEPARTMENTS } from '@/types/employee';
import { cn } from '@/lib/utils';

interface EmployeeModalProps {
  employee?: Employee | null;
  onClose: () => void;
  onSave: (data: CreateEmployeeInput) => void;
}

const EMPTY_FORM: CreateEmployeeInput = {
  name: '',
  email: '',
  department: 'Engineering',
  role: '',
  status: 'active',
};

export function EmployeeModal({ employee, onClose, onSave }: EmployeeModalProps) {
  const [form, setForm] = useState<CreateEmployeeInput>(
    employee
      ? {
          name: employee.name,
          email: employee.email,
          department: employee.department,
          role: employee.role,
          status: employee.status,
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState<Partial<Record<keyof CreateEmployeeInput, string>>>({});
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  function validate(): boolean {
    const newErrors: Partial<Record<keyof CreateEmployeeInput, string>> = {};
    if (!form.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!form.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'El email no es válido';
    }
    if (!form.role.trim()) newErrors.role = 'El rol es requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSave(form);
  }

  function setField<K extends keyof CreateEmployeeInput>(key: K, value: CreateEmployeeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="text-base font-semibold text-gray-900">
            {employee ? 'Editar empleado' : 'Nuevo empleado'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4 px-6 py-5">
            {/* Name */}
            <Field label="Nombre completo" error={errors.name} required>
              <input
                ref={firstInputRef}
                type="text"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="Ej: Ana García"
                className={inputClass(!!errors.name)}
              />
            </Field>

            {/* Email */}
            <Field label="Email" error={errors.email} required>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                placeholder="ana@empresa.com"
                className={inputClass(!!errors.email)}
              />
            </Field>

            {/* Department + Role row */}
            <div className="grid grid-cols-2 gap-4">
              <Field label="Departamento" error={errors.department} required>
                <select
                  value={form.department}
                  onChange={(e) =>
                    setField('department', e.target.value as CreateEmployeeInput['department'])
                  }
                  className={cn(inputClass(!!errors.department), 'appearance-none')}
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Rol" error={errors.role} required>
                <input
                  type="text"
                  value={form.role}
                  onChange={(e) => setField('role', e.target.value)}
                  placeholder="Ej: Developer"
                  className={inputClass(!!errors.role)}
                />
              </Field>
            </div>

            {/* Status */}
            <Field label="Estado">
              <div className="flex gap-3">
                {(['active', 'inactive'] as const).map((s) => (
                  <label
                    key={s}
                    className={cn(
                      'flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-all duration-150',
                      form.status === s
                        ? s === 'active'
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-red-400 bg-red-50 text-red-700'
                        : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    <input
                      type="radio"
                      name="status"
                      value={s}
                      checked={form.status === s}
                      onChange={() => setField('status', s)}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        form.status === s
                          ? s === 'active'
                            ? 'bg-green-500'
                            : 'bg-red-500'
                          : 'bg-gray-300'
                      )}
                    />
                    {s === 'active' ? 'Activo' : 'Inactivo'}
                  </label>
                ))}
              </div>
            </Field>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              {employee ? 'Guardar cambios' : 'Crear empleado'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    'block w-full rounded-lg border px-3 py-2.5 text-sm text-gray-900',
    'placeholder:text-gray-400',
    'transition-all duration-150',
    'focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20'
      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}
