import Link from 'next/link';
import { Header, Footer } from '@/components/layout';
import { Button, Card, CardContent, StarRating, Badge } from '@/components/ui';
import { SUBJECTS, ZONES } from '@/types';

// Demo data for featured teachers
const featuredTeachers = [
  {
    id: '1',
    name: 'María García',
    subject: 'Matemáticas',
    rating: 4.9,
    reviews: 127,
    hourlyRate: 45,
    zone: 'San Borja',
    isPremium: true,
    isVerified: true,
  },
  {
    id: '2',
    name: 'Carlos Rodríguez',
    subject: 'Inglés',
    rating: 4.8,
    reviews: 89,
    hourlyRate: 50,
    zone: 'Miraflores',
    isPremium: true,
    isVerified: true,
  },
  {
    id: '3',
    name: 'Ana Martínez',
    subject: 'Física',
    rating: 4.7,
    reviews: 64,
    hourlyRate: 40,
    zone: 'Surco',
    isPremium: false,
    isVerified: true,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Encuentra al profesor particular perfecto para tu hijo
              </h1>
              <p className="mt-6 text-xl text-blue-100">
                Conectamos padres con los mejores profesores particulares en San
                Borja, Miraflores y Surco. Perfiles verificados, reviews reales.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/profesores">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                    Buscar Profesores
                  </Button>
                </Link>
                <Link href="/registro?role=teacher">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Soy Profesor
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Search */}
        <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl shadow-lg p-6 -mt-16 relative z-10">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Búsqueda rápida
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Selecciona materia</option>
                  {SUBJECTS.map((subject) => (
                    <option key={subject.value} value={subject.value}>
                      {subject.label}
                    </option>
                  ))}
                </select>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Selecciona zona</option>
                  {ZONES.map((zone) => (
                    <option key={zone.value} value={zone.value}>
                      {zone.label}
                    </option>
                  ))}
                </select>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Precio por hora</option>
                  <option value="30">Hasta S/30</option>
                  <option value="50">Hasta S/50</option>
                  <option value="80">Hasta S/80</option>
                  <option value="100">Hasta S/100</option>
                </select>
                <Link href="/profesores">
                  <Button className="w-full h-full">Buscar</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-600">500+</div>
                <div className="mt-2 text-gray-600">Profesores Activos</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600">10,000+</div>
                <div className="mt-2 text-gray-600">Clases Realizadas</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600">4.8</div>
                <div className="mt-2 text-gray-600">Calificación Promedio</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600">98%</div>
                <div className="mt-2 text-gray-600">Padres Satisfechos</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Teachers */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Profesores Destacados
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Los profesores mejor calificados por nuestra comunidad
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredTeachers.map((teacher) => (
                <Card key={teacher.id} hover>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                        {teacher.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{teacher.name}</h3>
                          {teacher.isPremium && <Badge variant="premium">⭐</Badge>}
                        </div>
                        <p className="text-gray-600">{teacher.subject}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <StarRating rating={teacher.rating} size="sm" />
                      <span className="text-sm text-gray-600">
                        {teacher.rating} ({teacher.reviews} reseñas)
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-sm text-gray-500">📍 {teacher.zone}</div>
                      <div className="text-lg font-bold text-blue-600">
                        S/{teacher.hourlyRate}/hora
                      </div>
                    </div>
                    <Link href={`/profesores/${teacher.id}`}>
                      <Button className="w-full mt-4" variant="outline">
                        Ver Perfil
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/profesores">
                <Button size="lg">Ver Todos los Profesores</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">¿Cómo Funciona?</h2>
              <p className="mt-4 text-lg text-gray-600">
                En 3 simples pasos
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  1
                </div>
                <h3 className="mt-6 text-xl font-semibold">Busca</h3>
                <p className="mt-2 text-gray-600">
                  Encuentra profesores por materia, zona y precio. Lee sus
                  perfiles y reseñas.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  2
                </div>
                <h3 className="mt-6 text-xl font-semibold">Reserva</h3>
                <p className="mt-2 text-gray-600">
                  Elige el horario que mejor te convenga y reserva la clase
                  directamente.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  3
                </div>
                <h3 className="mt-6 text-xl font-semibold">Aprende</h3>
                <p className="mt-2 text-gray-600">
                  El profesor va a tu casa. Después de la clase, deja tu reseña
                  para ayudar a otros padres.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold">¿Eres Profesor Particular?</h2>
            <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
              Únete a nuestra plataforma y consigue más alumnos. Sin búsqueda
              activa, los padres te encuentran.
            </p>
            <div className="mt-8">
              <Link href="/registro?role=teacher">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  Registrarme como Profesor
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-blue-200 text-sm">
              Plan Premium desde S/49/mes - Aparece primero en las búsquedas
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
