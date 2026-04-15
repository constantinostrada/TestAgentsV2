'use client';

import { useState } from 'react';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { EditProfileModal } from '@/components/profile/EditProfileModal';
import { Button } from '@/components/ui/Button';
import type { UserProfile } from '@/types';

const INITIAL_PROFILE: UserProfile = {
  id: 'usr_01',
  name: 'María García López',
  email: 'maria.garcia@ejemplo.com',
  role: 'admin',
  registeredAt: '2023-03-15T09:00:00.000Z',
};

export default function PerfilPage() {
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSave = (updated: Pick<UserProfile, 'name' | 'role'>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        {/* Back nav */}
        <div className="mb-8 max-w-lg mx-auto">
          <Button href="/" variant="outline" size="sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="mr-1.5 h-4 w-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                clipRule="evenodd"
              />
            </svg>
            Inicio
          </Button>
        </div>

        {/* Page header */}
        <div className="max-w-lg mx-auto mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Mi Perfil</h2>
          <p className="mt-1 text-gray-500 text-sm">
            Visualiza y gestiona la información de tu cuenta.
          </p>
        </div>

        {/* Profile card */}
        <div className="max-w-lg mx-auto">
          <ProfileCard
            profile={profile}
            onEdit={() => setIsModalOpen(true)}
          />
        </div>
      </div>

      {/* Edit modal */}
      <EditProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        profile={profile}
        onSave={handleSave}
      />
    </main>
  );
}
