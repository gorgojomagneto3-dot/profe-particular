import { Header, Footer } from '@/components/layout';
import { Card, CardContent, CardHeader, Button } from '@/components/ui';
import Link from 'next/link';
import { UserRole } from '@/types';

export default function DashboardPage() {
  // TODO: Get user data from Supabase session
  const user: { full_name: string; role: UserRole; email: string } = {
    full_name: 'Usuario Demo',
    role: 'parent',
    email: 'demo@email.com',
  };

  const isTeacher = user.role === 'teacher';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              ¡Hola, {user.full_name}!
            </h1>
            <p className="mt-2 text-gray-600">
              Bienvenido a tu panel de {isTeacher ? 'profesor' : 'padre'}
            </p>
          </div>

          {isTeacher ? (
            // Teacher Dashboard
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Stats */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-blue-600">0</div>
                  <div className="mt-2 text-gray-600">Clases este mes</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-green-600">S/0</div>
                  <div className="mt-2 text-gray-600">Ganancias este mes</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-yellow-600">0</div>
                  <div className="mt-2 text-gray-600">Reservas pendientes</div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="md:col-span-3">
                <CardHeader>
                  <h2 className="text-xl font-semibold">Acciones Rápidas</h2>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                  <Link href="/dashboard/perfil">
                    <Button>Editar Perfil</Button>
                  </Link>
                  <Link href="/dashboard/reservas">
                    <Button variant="outline">Ver Reservas</Button>
                  </Link>
                  <Link href="/dashboard/disponibilidad">
                    <Button variant="outline">Configurar Horarios</Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Recent Bookings */}
              <Card className="md:col-span-3">
                <CardHeader>
                  <h2 className="text-xl font-semibold">Próximas Clases</h2>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    <p>No tienes clases programadas</p>
                    <p className="text-sm mt-2">
                      Completa tu perfil para empezar a recibir reservas
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            // Parent Dashboard
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Buscar Profesor</h2>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Encuentra al profesor ideal para tu hijo
                  </p>
                  <Link href="/profesores">
                    <Button>Buscar Profesores</Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Mis Reservas</h2>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Administra tus clases reservadas
                  </p>
                  <Link href="/dashboard/reservas">
                    <Button variant="outline">Ver Reservas</Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Recent Bookings */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <h2 className="text-xl font-semibold">Próximas Clases</h2>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    <p>No tienes clases programadas</p>
                    <Link href="/profesores" className="text-blue-600 hover:underline text-sm mt-2 block">
                      Busca un profesor y reserva tu primera clase
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Favorite Teachers */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <h2 className="text-xl font-semibold">Profesores Favoritos</h2>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    <p>Aún no tienes profesores favoritos</p>
                    <p className="text-sm mt-2">
                      Guarda tus profesores preferidos para encontrarlos fácilmente
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
