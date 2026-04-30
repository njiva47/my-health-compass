'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserProfile, BloodWork } from '@/lib/types';
import { getStoredProfile, setStoredProfile, getAuthData } from '@/lib/storage';
import Navigation from '@/components/Navigation';

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    const auth = getAuthData();
    if (!auth?.isLoggedIn) {
      router.push('/login');
      return;
    }

    const storedProfile = getStoredProfile();
    if (storedProfile) {
      setProfile(storedProfile);
    }
  }, [router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!profile) return;
    const { name, value } = e.target;

    setProfile({
      ...profile,
      [name]: name === 'age' || name === 'weight' || name === 'height' || name === 'dailySleepHours'
        ? parseFloat(value)
        : value,
    });
  };

  const handleBloodWorkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!profile) return;
    const { name, value } = e.target;

    setProfile({
      ...profile,
      bloodWork: {
        ...profile.bloodWork,
        [name]: name === 'testDate' ? value : parseFloat(value) || value,
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    setIsSaving(true);
    try {
      const updatedProfile = {
        ...profile,
        updatedAt: new Date().toISOString(),
      };
      setStoredProfile(updatedProfile);
      setProfile(updatedProfile);
      setSaveMessage('Profil mis à jour avec succès!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      console.error('Error saving profile:', error);
      setSaveMessage('Erreur lors de la sauvegarde.');
    } finally {
      setIsSaving(false);
    }
  };

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-24">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Gestion du Profil</h1>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border rounded-lg p-6">
            {/* Save Message */}
            {saveMessage && (
              <div className={`p-4 rounded-lg text-sm font-medium ${
                saveMessage.includes('succès')
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                {saveMessage}
              </div>
            )}

            {/* Informations Personnelles */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Informations Personnelles</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nom Complet
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Âge
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={profile.age}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Genre
                  </label>
                  <select
                    name="gender"
                    value={profile.gender}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="male">Homme</option>
                    <option value="female">Femme</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Mesures Physiques */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h2 className="text-xl font-semibold text-foreground">Mesures Physiques</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Poids (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={profile.weight}
                    onChange={handleInputChange}
                    step="0.1"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Taille (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={profile.height}
                    onChange={handleInputChange}
                    step="0.1"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sommeil Quotidien (heures)
                  </label>
                  <input
                    type="number"
                    name="dailySleepHours"
                    value={profile.dailySleepHours}
                    onChange={handleInputChange}
                    step="0.5"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Analyses Sanguines */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h2 className="text-xl font-semibold text-foreground">Analyses Sanguines</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Hémoglobine (g/dL)
                  </label>
                  <input
                    type="number"
                    name="hemoglobin"
                    value={profile.bloodWork.hemoglobin}
                    onChange={handleBloodWorkChange}
                    step="0.1"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Glucose (mg/dL)
                  </label>
                  <input
                    type="number"
                    name="glucose"
                    value={profile.bloodWork.glucose}
                    onChange={handleBloodWorkChange}
                    step="1"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cholestérol (mg/dL)
                  </label>
                  <input
                    type="number"
                    name="cholesterol"
                    value={profile.bloodWork.cholesterol}
                    onChange={handleBloodWorkChange}
                    step="1"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Tension Artérielle
                  </label>
                  <input
                    type="text"
                    name="bloodPressure"
                    value={profile.bloodWork.bloodPressure}
                    onChange={handleBloodWorkChange}
                    placeholder="e.g., 120/80"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Date du Test
                  </label>
                  <input
                    type="date"
                    name="testDate"
                    value={profile.bloodWork.testDate}
                    onChange={handleBloodWorkChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-border flex justify-end gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-2 text-foreground bg-secondary hover:bg-secondary/80 rounded-lg transition font-medium"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium disabled:opacity-50"
              >
                {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
