'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Equipment, EquipmentCategory } from '@/types';
import { CATEGORY_LABELS } from '@/lib/equipment-data';
import { cn } from '@/lib/utils';

const CATEGORIES = Object.entries(CATEGORY_LABELS) as [EquipmentCategory, string][];

interface FormData {
  name: string;
  category: EquipmentCategory;
  serialNumber: string;
  brand: string;
  model: string;
  purchaseDate: string;
  notes: string;
}

interface EquipmentFormProps {
  initialData?: Equipment;
  onSubmit: (data: Omit<FormData, 'notes'> & { notes?: string }) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const defaultForm: FormData = {
  name: '',
  category: 'laptop',
  serialNumber: '',
  brand: '',
  model: '',
  purchaseDate: new Date().toISOString().split('T')[0],
  notes: '',
};

function inputClass(hasError?: boolean) {
  return cn(
    'block w-full rounded-lg border px-3 py-2 text-sm text-gray-900 placeholder-gray-400',
    'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors',
    hasError
      ? 'border-red-400 bg-red-50'
      : 'border-gray-300 bg-white hover:border-gray-400',
  );
}

function labelClass() {
  return 'block text-sm font-medium text-gray-700 mb-1';
}

export function EquipmentForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: EquipmentFormProps) {
  const [form, setForm] = useState<FormData>(
    initialData
      ? {
          name: initialData.name,
          category: initialData.category,
          serialNumber: initialData.serialNumber,
          brand: initialData.brand,
          model: initialData.model,
          purchaseDate: initialData.purchaseDate,
          notes: initialData.notes ?? '',
        }
      : defaultForm,
  );
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  function validate(): boolean {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) next.name = 'El nombre es obligatorio';
    if (!form.serialNumber.trim()) next.serialNumber = 'El número de serie es obligatorio';
    if (!form.brand.trim()) next.brand = 'La marca es obligatoria';
    if (!form.model.trim()) next.model = 'El modelo es obligatorio';
    if (!form.purchaseDate) next.purchaseDate = 'La fecha de compra es obligatoria';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      category: form.category,
      serialNumber: form.serialNumber.trim(),
      brand: form.brand.trim(),
      model: form.model.trim(),
      purchaseDate: form.purchaseDate,
      notes: form.notes.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Name */}
        <div className="sm:col-span-2">
          <label htmlFor="eq-name" className={labelClass()}>
            Nombre del equipo <span className="text-red-500">*</span>
          </label>
          <input
            id="eq-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Ej: MacBook Pro 14&quot;"
            className={inputClass(!!errors.name)}
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        {/* Category */}
        <div>
          <label htmlFor="eq-category" className={labelClass()}>
            Categoría <span className="text-red-500">*</span>
          </label>
          <select
            id="eq-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass()}
          >
            {CATEGORIES.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* Serial Number */}
        <div>
          <label htmlFor="eq-serial" className={labelClass()}>
            Número de serie <span className="text-red-500">*</span>
          </label>
          <input
            id="eq-serial"
            name="serialNumber"
            type="text"
            value={form.serialNumber}
            onChange={handleChange}
            placeholder="Ej: MBP-2024-001"
            className={inputClass(!!errors.serialNumber)}
          />
          {errors.serialNumber && (
            <p className="mt-1 text-xs text-red-600">{errors.serialNumber}</p>
          )}
        </div>

        {/* Brand */}
        <div>
          <label htmlFor="eq-brand" className={labelClass()}>
            Marca <span className="text-red-500">*</span>
          </label>
          <input
            id="eq-brand"
            name="brand"
            type="text"
            value={form.brand}
            onChange={handleChange}
            placeholder="Ej: Apple"
            className={inputClass(!!errors.brand)}
          />
          {errors.brand && <p className="mt-1 text-xs text-red-600">{errors.brand}</p>}
        </div>

        {/* Model */}
        <div>
          <label htmlFor="eq-model" className={labelClass()}>
            Modelo <span className="text-red-500">*</span>
          </label>
          <input
            id="eq-model"
            name="model"
            type="text"
            value={form.model}
            onChange={handleChange}
            placeholder="Ej: MacBook Pro M3"
            className={inputClass(!!errors.model)}
          />
          {errors.model && <p className="mt-1 text-xs text-red-600">{errors.model}</p>}
        </div>

        {/* Purchase Date */}
        <div>
          <label htmlFor="eq-purchase-date" className={labelClass()}>
            Fecha de compra <span className="text-red-500">*</span>
          </label>
          <input
            id="eq-purchase-date"
            name="purchaseDate"
            type="date"
            value={form.purchaseDate}
            onChange={handleChange}
            className={inputClass(!!errors.purchaseDate)}
          />
          {errors.purchaseDate && (
            <p className="mt-1 text-xs text-red-600">{errors.purchaseDate}</p>
          )}
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label htmlFor="eq-notes" className={labelClass()}>
            Notas
          </label>
          <textarea
            id="eq-notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={2}
            placeholder="Observaciones adicionales..."
            className={cn(inputClass(), 'resize-none')}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel} type="button">
          Cancelar
        </Button>
        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : initialData ? 'Guardar cambios' : 'Añadir equipo'}
        </Button>
      </div>
    </form>
  );
}
