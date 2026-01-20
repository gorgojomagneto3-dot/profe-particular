import { Header, Footer } from '@/components/layout';
import { Button, Card, CardContent, Badge, StarRating, Avatar } from '@/components/ui';
import { SUBJECTS, ZONES } from '@/types';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

// Demo teacher data - in real app this would come from Supabase
const getTeacher = (id: string) => ({
  id,
  user_id: 'u1',
  bio: 'Profesora de matemáticas con más de 10 años de experiencia enseñando a estudiantes de primaria y secundaria. Especialista en preparación para exámenes de admisión a universidades y colegios de alto rendimiento.\n\nMi metodología se basa en entender primero cómo aprende cada estudiante para adaptar mis clases a sus necesidades. Uso ejemplos prácticos y ejercicios progresivos para asegurar que los conceptos queden bien entendidos.',
  subjects: ['matematicas', 'fisica'] as const,
  zones: ['san_borja', 'surco'] as const,
  hourly_rate: 45,
  experience_years: 10,
  education: 'Licenciada en Educación Matemática - PUCP\nMaestría en Didáctica de las Matemáticas - UNMSM',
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
    phone: '999888777',
    role: 'teacher' as const,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
  },
});

const demoReviews = [
  {
    id: 'r1',
    rating: 5,
    comment: 'Excelente profesora! Mi hijo mejoró mucho en matemáticas. Muy paciente y explica muy bien.',
    created_at: '2025-12-15',
    parent: { full_name: 'Carmen Ruiz' },
  },
  {
    id: 'r2',
    rating: 5,
    comment: 'La recomiendo totalmente. Preparó a mi hija para el examen de admisión y logró ingresar.',
    created_at: '2025-11-20',
    parent: { full_name: 'Roberto Díaz' },
  },
  {
    id: 'r3',
    rating: 4,
    comment: 'Muy buena profesora, puntual y dedicada. Las clases son muy didácticas.',
    created_at: '2025-10-08',
    parent: { full_name: 'Ana Torres' },
  },
];

export default async function TeacherProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const teacher = getTeacher(id);

  const getSubjectLabel = (subject: string) => {
    return SUBJECTS.find((s) => s.value === subject)?.label || subject;
  };

  const getZoneLabel = (zone: string) => {
    return ZONES.find((z) => z.value === zone)?.label || zone;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm">
            <Link href="/profesores" className="text-blue-600 hover:underline">
              ← Volver a profesores
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-start gap-6">
                    <Avatar
                      name={teacher.user.full_name}
                      size="xl"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-2xl font-bold text-gray-900">
                          {teacher.user.full_name}
                        </h1>
                        {teacher.is_verified && (
                          <Badge variant="success">✓ Verificado</Badge>
                        )}
                        {teacher.is_premium && (
                          <Badge variant="premium">⭐ Premium</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <StarRating rating={teacher.average_rating} showValue />
                        <span className="text-gray-500">
                          ({teacher.total_reviews} reseñas)
                        </span>
                      </div>
                      <p className="mt-2 text-gray-600">
                        {teacher.experience_years} años de experiencia •{' '}
                        {teacher.total_classes} clases realizadas
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* About */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Sobre mí
                  </h2>
                  <div className="text-gray-600 whitespace-pre-line">
                    {teacher.bio}
                  </div>
                </CardContent>
              </Card>

              {/* Education */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Formación Académica
                  </h2>
                  <div className="text-gray-600 whitespace-pre-line">
                    {teacher.education}
                  </div>
                </CardContent>
              </Card>

              {/* Reviews */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Reseñas ({teacher.total_reviews})
                  </h2>
                  <div className="space-y-6">
                    {demoReviews.map((review) => (
                      <div
                        key={review.id}
                        className="border-b border-gray-100 pb-6 last:border-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar name={review.parent.full_name} size="sm" />
                            <div>
                              <p className="font-medium text-gray-900">
                                {review.parent.full_name}
                              </p>
                              <p className="text-sm text-gray-500">
                                {new Date(review.created_at).toLocaleDateString('es-PE')}
                              </p>
                            </div>
                          </div>
                          <StarRating rating={review.rating} size="sm" />
                        </div>
                        <p className="mt-3 text-gray-600">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                  {teacher.total_reviews > 3 && (
                    <Button variant="ghost" className="w-full mt-4">
                      Ver todas las reseñas
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Booking Card */}
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-blue-600">
                      {formatCurrency(teacher.hourly_rate)}
                    </span>
                    <span className="text-gray-500">/hora</span>
                  </div>

                  <Link href={`/reservar/${teacher.id}`}>
                    <Button className="w-full" size="lg">
                      Reservar Clase
                    </Button>
                  </Link>

                  <a
                    href={`https://wa.me/51${teacher.user.phone}?text=Hola, te contacto desde ProfeParticular.pe`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-3"
                  >
                    <Button className="w-full" variant="outline" size="lg">
                      💬 Enviar WhatsApp
                    </Button>
                  </a>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Materias
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {teacher.subjects.map((subject) => (
                        <Badge key={subject}>{getSubjectLabel(subject)}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Zonas de Atención
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {teacher.zones.map((zone) => (
                        <Badge key={zone} variant="default">
                          📍 {getZoneLabel(zone)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
