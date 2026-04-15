'use client';

import { useState, useCallback } from 'react';
import { Contact, ContactFormData, ContactFormErrors } from '@/types';
import { generateId } from '@/lib/utils';

const INITIAL_CONTACTS: Contact[] = [
  {
    id: generateId(),
    name: 'Ana García',
    email: 'ana.garcia@example.com',
    phone: '+54 11 1234-5678',
    createdAt: new Date('2024-01-15').toISOString(),
  },
  {
    id: generateId(),
    name: 'Carlos López',
    email: 'carlos.lopez@example.com',
    phone: '+54 11 9876-5432',
    createdAt: new Date('2024-02-20').toISOString(),
  },
  {
    id: generateId(),
    name: 'María Fernández',
    email: 'maria.fernandez@example.com',
    phone: '+54 9 11 5555-0000',
    createdAt: new Date('2024-03-05').toISOString(),
  },
];

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'El nombre es requerido.';
  } else if (data.name.trim().length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres.';
  }

  if (!data.email.trim()) {
    errors.email = 'El email es requerido.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Ingresá un email válido.';
  }

  if (!data.phone.trim()) {
    errors.phone = 'El teléfono es requerido.';
  } else if (!/^[\d\s+\-().]{6,20}$/.test(data.phone.trim())) {
    errors.phone = 'Ingresá un teléfono válido.';
  }

  return errors;
}

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [search, setSearch] = useState('');

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const addContact = useCallback((data: ContactFormData): Contact => {
    const newContact: Contact = {
      id: generateId(),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      createdAt: new Date().toISOString(),
    };
    setContacts((prev) => [newContact, ...prev]);
    return newContact;
  }, []);

  const updateContact = useCallback(
    (id: string, data: ContactFormData): void => {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === id
            ? {
                ...c,
                name: data.name.trim(),
                email: data.email.trim().toLowerCase(),
                phone: data.phone.trim(),
              }
            : c
        )
      );
    },
    []
  );

  const deleteContact = useCallback((id: string): void => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return {
    contacts,
    filteredContacts,
    search,
    setSearch,
    addContact,
    updateContact,
    deleteContact,
  };
}
