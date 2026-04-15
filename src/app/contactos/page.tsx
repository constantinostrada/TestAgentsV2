'use client';

import { useState, useMemo } from 'react';
import { Contact, ContactFormData } from '@/types';
import { useContacts } from '@/hooks/useContacts';
import { ContactCard } from '@/components/contacts/ContactCard';
import { ContactFormModal } from '@/components/contacts/ContactFormModal';
import { DeleteConfirmModal } from '@/components/contacts/DeleteConfirmModal';
import { cn } from '@/lib/utils';

type SortKey = 'name' | 'email' | 'createdAt';

export default function ContactosPage() {
  const { contacts, filteredContacts, search, setSearch, addContact, updateContact, deleteContact } =
    useContacts();

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [deletingContact, setDeletingContact] = useState<Contact | null>(null);

  // Sort state
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);

  // Toast notification
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Sorted contacts
  const sortedContacts = useMemo(() => {
    return [...filteredContacts].sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];
      const cmp = valA.localeCompare(valB, 'es', { sensitivity: 'base' });
      return sortAsc ? cmp : -cmp;
    });
  }, [filteredContacts, sortKey, sortAsc]);

  const handleSortChange = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev: boolean) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const handleOpenAdd = () => {
    setEditingContact(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (contact: Contact) => {
    setEditingContact(contact);
    setIsFormOpen(true);
  };

  const handleOpenDelete = (contact: Contact) => {
    setDeletingContact(contact);
  };

  const handleFormSubmit = (data: ContactFormData) => {
    if (editingContact) {
      updateContact(editingContact.id, data);
      showToast(`${data.name} actualizado correctamente.`);
    } else {
      const created = addContact(data);
      showToast(`${created.name} agregado correctamente.`);
    }
  };

  const handleDeleteConfirm = () => {
    if (!deletingContact) return;
    const name = deletingContact.name;
    deleteContact(deletingContact.id);
    setDeletingContact(null);
    showToast(`${name} eliminado correctamente.`);
  };

  const SortButton = ({ label, keyName }: { label: string; keyName: SortKey }) => (
    <button
      type="button"
      onClick={() => handleSortChange(keyName)}
      className={cn(
        'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md transition-colors',
        sortKey === keyName
          ? 'bg-blue-100 text-blue-700'
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
      )}
    >
      {label}
      <span className="text-[10px]">
        {sortKey === keyName ? (sortAsc ? '↑' : '↓') : '↕'}
      </span>
    </button>
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-10 max-w-4xl">
        {/* ── Header ── */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Contactos</h1>
              <p className="text-sm text-gray-500">
                {contacts.length} {contacts.length === 1 ? 'contacto' : 'contactos'} en total
              </p>
            </div>
          </div>
        </div>

        {/* ── Stats strip ── */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total', value: contacts.length, color: 'blue' },
            {
              label: 'Resultados',
              value: filteredContacts.length,
              color: 'indigo',
            },
            {
              label: 'Ocultos',
              value: contacts.length - filteredContacts.length,
              color: 'gray',
            },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm"
            >
              <p className="text-xs text-gray-500 font-medium">{label}</p>
              <p
                className={cn(
                  'text-2xl font-bold',
                  color === 'blue' && 'text-blue-600',
                  color === 'indigo' && 'text-indigo-600',
                  color === 'gray' && 'text-gray-400'
                )}
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* ── Toolbar ── */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, email o teléfono…"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Limpiar búsqueda"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Sort buttons */}
          <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2 py-1 shadow-sm">
            <span className="text-xs text-gray-400 mr-1 font-medium">Ordenar:</span>
            <SortButton label="Nombre" keyName="name" />
            <SortButton label="Email" keyName="email" />
            <SortButton label="Fecha" keyName="createdAt" />
          </div>

          {/* Add button */}
          <button
            type="button"
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-sm whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nuevo contacto
          </button>
        </div>

        {/* ── Contact list ── */}
        {sortedContacts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sortedContacts.map((contact: Contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onEdit={handleOpenEdit}
                onDelete={handleOpenDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            {search ? (
              <>
                <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium mb-1">Sin resultados</p>
                <p className="text-sm text-gray-400 mb-4">
                  No se encontraron contactos para &quot;{search}&quot;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Limpiar búsqueda
                </button>
              </>
            ) : (
              <>
                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium mb-1">No hay contactos</p>
                <p className="text-sm text-gray-400 mb-4">
                  Empezá agregando tu primer contacto.
                </p>
                <button
                  type="button"
                  onClick={handleOpenAdd}
                  className="text-sm text-blue-600 hover:underline font-medium"
                >
                  + Agregar contacto
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      <ContactFormModal
        isOpen={isFormOpen}
        contact={editingContact}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingContact)}
        contact={deletingContact}
        onClose={() => setDeletingContact(null)}
        onConfirm={handleDeleteConfirm}
      />

      {/* ── Toast ── */}
      {toast && (
        <div
          className={cn(
            'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-sm font-medium text-white animate-fade-in',
            toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
          )}
          role="status"
          aria-live="polite"
        >
          <span>{toast.type === 'success' ? '✓' : '✕'}</span>
          {toast.message}
        </div>
      )}
    </main>
  );
}
