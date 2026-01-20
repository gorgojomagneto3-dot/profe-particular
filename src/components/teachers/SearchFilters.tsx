'use client';

import { useState } from 'react';
import { Select, Input, Button } from '@/components/ui';
import { SUBJECTS, ZONES, TeacherSearchFilters } from '@/types';

interface SearchFiltersProps {
  onFilter: (filters: TeacherSearchFilters) => void;
  initialFilters?: TeacherSearchFilters;
}

export function SearchFilters({ onFilter, initialFilters = {} }: SearchFiltersProps) {
  const [filters, setFilters] = useState<TeacherSearchFilters>(initialFilters);

  const handleChange = (key: keyof TeacherSearchFilters, value: string | number | boolean) => {
    const newFilters = { ...filters, [key]: value || undefined };
    setFilters(newFilters);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleClear = () => {
    setFilters({});
    onFilter({});
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Subject */}
        <Select
          label="Materia"
          options={SUBJECTS}
          placeholder="Todas las materias"
          value={filters.subject || ''}
          onChange={(e) => handleChange('subject', e.target.value)}
        />

        {/* Zone */}
        <Select
          label="Zona"
          options={ZONES}
          placeholder="Todas las zonas"
          value={filters.zone || ''}
          onChange={(e) => handleChange('zone', e.target.value)}
        />

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Precio máximo
          </label>
          <Input
            type="number"
            placeholder="S/ máximo"
            value={filters.max_price || ''}
            onChange={(e) => handleChange('max_price', Number(e.target.value))}
            min={0}
          />
        </div>

        {/* Rating */}
        <Select
          label="Calificación mínima"
          options={[
            { value: '4', label: '4+ estrellas' },
            { value: '3', label: '3+ estrellas' },
            { value: '2', label: '2+ estrellas' },
          ]}
          placeholder="Cualquier calificación"
          value={filters.min_rating?.toString() || ''}
          onChange={(e) => handleChange('min_rating', Number(e.target.value))}
        />
      </div>

      {/* Verified checkbox */}
      <div className="mt-4 flex items-center gap-2">
        <input
          type="checkbox"
          id="verified"
          checked={filters.is_verified || false}
          onChange={(e) => handleChange('is_verified', e.target.checked)}
          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
        />
        <label htmlFor="verified" className="text-sm text-gray-700">
          Solo profesores verificados
        </label>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <Button type="submit">Buscar</Button>
        <Button type="button" variant="ghost" onClick={handleClear}>
          Limpiar filtros
        </Button>
      </div>
    </form>
  );
}
