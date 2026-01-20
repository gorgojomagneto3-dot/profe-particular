'use client';

import { useState } from 'react';
import { Header, Footer } from '@/components/layout';
import { TeacherCard, SearchFilters } from '@/components/teachers';
import { Teacher, TeacherSearchFilters, Subject, Zone } from '@/types';

// Demo teachers data
const demoTeachers: Teacher[] = [
  {
    id: '1',
    user_id: 'u1',
    bio: 'Profesora de matemáticas con más de 10 años de experiencia enseñando a estudiantes de primaria y secundaria. Especialista en preparación para exámenes de admisión.',
    subjects: ['matematicas', 'fisica'] as Subject[],
    zones: ['san_borja', 'surco'] as Zone[],
    hourly_rate: 45,
    experience_years: 10,
    education: 'Licenciada en Educación Matemática - PUCP',
    is_verified: true,
    is_premium: true,
    average_rating: 4.9,
    total_reviews: 127,
    total_classes: 450,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    user: {
      id: 'u1',
      email: 'maria@email.com',
      full_name: 'María García',
      role: 'teacher',
      created_at: '2024-01-01',
      updated_at: '2024-01-01',
    },
  },
  {
    id: '2',
    user_id: 'u2',
    bio: 'Profesor nativo de inglés con certificación TEFL. Clases dinámicas y personalizadas para todas las edades. Preparación para exámenes internacionales.',
    subjects: ['ingles'] as Subject[],
    zones: ['miraflores', 'san_isidro'] as Zone[],
    hourly_rate: 60,
    experience_years: 8,
    education: 'Bachelor in English Literature - University of Manchester',
    is_verified: true,
    is_premium: true,
    average_rating: 4.8,
    total_reviews: 89,
    total_classes: 320,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    user: {
      id: 'u2',
      email: 'carlos@email.com',
      full_name: 'Carlos Rodríguez',
      role: 'teacher',
      created_at: '2024-01-01',
      updated_at: '2024-01-01',
    },
  },
  {
    id: '3',
    user_id: 'u3',
    bio: 'Ingeniera física con pasión por la enseñanza. Explico conceptos complejos de manera sencilla y práctica. Ideal para estudiantes de secundaria.',
    subjects: ['fisica', 'matematicas'] as Subject[],
    zones: ['surco', 'la_molina'] as Zone[],
    hourly_rate: 40,
    experience_years: 5,
    education: 'Ingeniera Física - UNI',
    is_verified: true,
    is_premium: false,
    average_rating: 4.7,
    total_reviews: 64,
    total_classes: 180,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    user: {
      id: 'u3',
      email: 'ana@email.com',
      full_name: 'Ana Martínez',
      role: 'teacher',
      created_at: '2024-01-01',
      updated_at: '2024-01-01',
    },
  },
  {
    id: '4',
    user_id: 'u4',
    bio: 'Químico farmacéutico con experiencia en clases particulares. Hago que la química sea interesante y fácil de entender para estudiantes de todos los niveles.',
    subjects: ['quimica', 'biologia'] as Subject[],
    zones: ['san_borja', 'miraflores'] as Zone[],
    hourly_rate: 50,
    experience_years: 7,
    education: 'Químico Farmacéutico - UNMSM',
    is_verified: true,
    is_premium: false,
    average_rating: 4.6,
    total_reviews: 45,
    total_classes: 120,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    user: {
      id: 'u4',
      email: 'pedro@email.com',
      full_name: 'Pedro Sánchez',
      role: 'teacher',
      created_at: '2024-01-01',
      updated_at: '2024-01-01',
    },
  },
  {
    id: '5',
    user_id: 'u5',
    bio: 'Profesora de lenguaje y comunicación. Ayudo a mejorar comprensión lectora, redacción y expresión oral. Preparación para exámenes de admisión.',
    subjects: ['lenguaje', 'historia'] as Subject[],
    zones: ['surco', 'san_borja', 'la_molina'] as Zone[],
    hourly_rate: 35,
    experience_years: 12,
    education: 'Licenciada en Literatura - PUCP',
    is_verified: true,
    is_premium: true,
    average_rating: 4.9,
    total_reviews: 156,
    total_classes: 580,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    user: {
      id: 'u5',
      email: 'lucia@email.com',
      full_name: 'Lucía Fernández',
      role: 'teacher',
      created_at: '2024-01-01',
      updated_at: '2024-01-01',
    },
  },
  {
    id: '6',
    user_id: 'u6',
    bio: 'Ingeniero de sistemas especializado en programación y computación. Enseño desde conceptos básicos hasta programación avanzada para jóvenes.',
    subjects: ['computacion', 'matematicas'] as Subject[],
    zones: ['miraflores', 'san_isidro', 'surco'] as Zone[],
    hourly_rate: 55,
    experience_years: 6,
    education: 'Ingeniero de Sistemas - UPC',
    is_verified: true,
    is_premium: false,
    average_rating: 4.5,
    total_reviews: 38,
    total_classes: 95,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    user: {
      id: 'u6',
      email: 'jorge@email.com',
      full_name: 'Jorge López',
      role: 'teacher',
      created_at: '2024-01-01',
      updated_at: '2024-01-01',
    },
  },
];

export default function ProfesoresPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(demoTeachers);
  const [isLoading, setIsLoading] = useState(false);

  const handleFilter = (filters: TeacherSearchFilters) => {
    setIsLoading(true);

    // Simulate API call with filtering
    setTimeout(() => {
      let filtered = [...demoTeachers];

      if (filters.subject) {
        filtered = filtered.filter((t) => t.subjects.includes(filters.subject!));
      }

      if (filters.zone) {
        filtered = filtered.filter((t) => t.zones.includes(filters.zone!));
      }

      if (filters.max_price) {
        filtered = filtered.filter((t) => t.hourly_rate <= filters.max_price!);
      }

      if (filters.min_rating) {
        filtered = filtered.filter((t) => t.average_rating >= filters.min_rating!);
      }

      if (filters.is_verified) {
        filtered = filtered.filter((t) => t.is_verified);
      }

      // Sort: Premium first, then by rating
      filtered.sort((a, b) => {
        if (a.is_premium && !b.is_premium) return -1;
        if (!a.is_premium && b.is_premium) return 1;
        return b.average_rating - a.average_rating;
      });

      setTeachers(filtered);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Encuentra tu Profesor Ideal
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              {teachers.length} profesores disponibles en Lima
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <SearchFilters onFilter={handleFilter} />
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-200 rounded-full" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                      <div className="h-3 bg-gray-200 rounded w-1/2" />
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 bg-gray-200 rounded" />
                    <div className="h-3 bg-gray-200 rounded w-5/6" />
                  </div>
                </div>
              ))}
            </div>
          ) : teachers.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900">
                No encontramos profesores
              </h3>
              <p className="mt-2 text-gray-600">
                Intenta ajustar los filtros de búsqueda
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teachers.map((teacher) => (
                <TeacherCard key={teacher.id} teacher={teacher} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
