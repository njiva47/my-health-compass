'use client';

import { HealthAdvice } from '@/lib/types';

interface HealthCardProps {
  advice: HealthAdvice;
}

export default function HealthCard({ advice }: HealthCardProps) {
  const priorityColors = {
    low: 'border-green-200 bg-green-50',
    medium: 'border-yellow-200 bg-yellow-50',
    high: 'border-red-200 bg-red-50',
  };

  const priorityBadgeColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
  };

  const priorityLabels = {
    low: 'Faible',
    medium: 'Moyen',
    high: 'Important',
  };

  return (
    <div
      className={`border rounded-lg p-6 space-y-4 ${priorityColors[advice.priority]}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground">{advice.title}</h3>
          <p className="text-sm text-muted-foreground mt-2">{advice.content}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
            priorityBadgeColors[advice.priority]
          }`}
        >
          {priorityLabels[advice.priority]}
        </span>
      </div>

      {advice.recommendations.length > 0 && (
        <div className="space-y-2 pt-4 border-t border-gray-200">
          <h4 className="font-medium text-sm text-foreground">
            Recommandations:
          </h4>
          <ul className="space-y-1">
            {advice.recommendations.map((rec, idx) => (
              <li
                key={idx}
                className="text-sm text-foreground flex items-start gap-2"
              >
                <span className="text-primary font-bold">•</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
