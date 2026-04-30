'use client';

import { UserProfile } from '@/lib/types';

interface ProfileDisplayProps {
  profile: UserProfile;
}

export default function ProfileDisplay({ profile }: ProfileDisplayProps) {
  const bmi = (profile.weight / ((profile.height / 100) ** 2)).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg p-6">
        <h1 className="text-3xl font-bold">{profile.name}</h1>
        <p className="text-primary-foreground/80 mt-1">{profile.email}</p>
        <p className="text-sm text-primary-foreground/70 mt-4">
          Membre depuis {new Date(profile.createdAt).toLocaleDateString('fr-FR')}
        </p>
      </div>

      {/* Main Info Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <InfoCard label="Âge" value={`${profile.age} ans`} />
        <InfoCard label="Genre" value={profile.gender === 'male' ? 'Homme' : profile.gender === 'female' ? 'Femme' : 'Autre'} />
        <InfoCard label="Poids" value={`${profile.weight} kg`} />
        <InfoCard label="Taille" value={`${profile.height} cm`} />
      </div>

      {/* Health Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Indice de Masse Corporelle</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-primary">{bmi}</span>
              <span className="text-sm text-muted-foreground">
                {getBMIStatus(parseFloat(bmi))}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${getBMIColor(parseFloat(bmi))}`}
                style={{ width: `${Math.min(parseFloat(bmi) / 40 * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Sommeil quotidien</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-primary">
                {profile.dailySleepHours}h
              </span>
              <span className="text-sm text-muted-foreground">
                {profile.dailySleepHours >= 7 && profile.dailySleepHours <= 9
                  ? 'Optimal'
                  : 'À améliorer'}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-purple-500"
                style={{
                  width: `${Math.min(
                    (profile.dailySleepHours / 10) * 100,
                    100
                  )}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Blood Work */}
      <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
        <h3 className="font-semibold text-foreground mb-4">Analyses sanguines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <BloodWorkItem
            label="Hémoglobine"
            value={profile.bloodWork.hemoglobin}
            unit="g/dL"
          />
          <BloodWorkItem
            label="Glucose"
            value={profile.bloodWork.glucose}
            unit="mg/dL"
          />
          <BloodWorkItem
            label="Cholestérol"
            value={profile.bloodWork.cholesterol}
            unit="mg/dL"
          />
          <BloodWorkItem
            label="Tension artérielle"
            value={profile.bloodWork.bloodPressure}
            unit=""
          />
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Test du: {new Date(profile.bloodWork.testDate).toLocaleDateString('fr-FR')}
        </p>
      </div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold text-primary mt-2">{value}</p>
    </div>
  );
}

function BloodWorkItem({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number;
  unit: string;
}) {
  return (
    <div className="bg-white rounded-lg p-3 border border-pink-100">
      <p className="text-xs text-muted-foreground font-medium">{label}</p>
      <p className="text-lg font-bold text-foreground mt-1">
        {value}
        {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
      </p>
    </div>
  );
}

function getBMIStatus(bmi: number): string {
  if (bmi < 18.5) return 'Poids insuffisant';
  if (bmi < 25) return 'Poids normal';
  if (bmi < 30) return 'Surpoids';
  return 'Obésité';
}

function getBMIColor(bmi: number): string {
  if (bmi < 18.5) return 'bg-blue-500';
  if (bmi < 25) return 'bg-green-500';
  if (bmi < 30) return 'bg-yellow-500';
  return 'bg-red-500';
}
