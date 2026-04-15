'use client';

import { useState, FormEvent } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { UserProfile, UserRole } from '@/types';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSave: (updated: Pick<UserProfile, 'name' | 'role'>) => void;
}

const roleOptions: { value: UserRole; label: string }[] = [
  { value: 'admin', label: 'Administrador' },
  { value: 'user', label: 'Usuario' },
];

interface FieldError {
  name?: string;
}

export function EditProfileModal({
  isOpen,
  onClose,
  profile,
  onSave,
}: EditProfileModalProps) {
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState<UserRole>(profile.role);
  const [errors, setErrors] = useState<FieldError>({});

  // Keep form in sync when the profile prop changes (e.g. after a save)
  const resetForm = () => {
    setName(profile.name);
    setRole(profile.role);
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const validate = (): boolean => {
    const newErrors: FieldError = {};
    if (!name.trim()) {
      newErrors.name = 'El nombre es obligatorio.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({ name: name.trim(), role });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Editar perfil">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Name field */}
        <div>
          <label
            htmlFor="edit-name"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Nombre completo
          </label>
          <input
            id="edit-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Ej. María García"
            autoComplete="name"
            className={cn(
              'w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400',
              'transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1',
              errors.name
                ? 'border-red-400 bg-red-50 focus:ring-red-400'
                : 'border-gray-300 bg-white hover:border-gray-400',
            )}
          />
          {errors.name && (
            <p role="alert" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Role field */}
        <div>
          <label
            htmlFor="edit-role"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Rol
          </label>
          <select
            id="edit-role"
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className={cn(
              'w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900',
              'transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1',
              'hover:border-gray-400',
            )}
          >
            {roleOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Guardar cambios
          </Button>
        </div>
      </form>
    </Modal>
  );
}
