import { Header, Footer } from '@/components/layout';
import { Button, Card, CardContent, Badge } from '@/components/ui';
import Link from 'next/link';

export default function ParaProfesoresPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Consigue más alumnos sin esfuerzo
              </h1>
              <p className="mt-6 text-xl text-blue-100">
                Únete a la plataforma de profesores particulares más grande de Lima.
                Los padres te encuentran, tú solo enseñas.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/registro?role=teacher">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                    Registrarme Gratis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-white border-b">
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
                <div className="text-4xl font-bold text-blue-600">5,000+</div>
                <div className="mt-2 text-gray-600">Familias Activas</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600">S/2M+</div>
                <div className="mt-2 text-gray-600">Pagados a Profesores</div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              ¿Por qué unirte?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-semibold">Alumnos te buscan</h3>
                  <p className="mt-4 text-gray-600">
                    No más publicar en grupos de Facebook o WhatsApp. Los padres
                    buscan profesores y te contactan directamente.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">📅</div>
                  <h3 className="text-xl font-semibold">Tú decides tu horario</h3>
                  <p className="mt-4 text-gray-600">
                    Configura tu disponibilidad y acepta solo las clases que te
                    convienen. Flexibilidad total.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">💰</div>
                  <h3 className="text-xl font-semibold">Tú pones el precio</h3>
                  <p className="mt-4 text-gray-600">
                    Define tu tarifa por hora. Recibe el 85% de cada clase.
                    Pagos seguros y puntuales.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              ¿Cómo funciona?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  1
                </div>
                <h3 className="mt-4 font-semibold">Regístrate</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Crea tu cuenta gratis en menos de 2 minutos
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  2
                </div>
                <h3 className="mt-4 font-semibold">Completa tu perfil</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Agrega tu experiencia, materias, zonas y precio
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  3
                </div>
                <h3 className="mt-4 font-semibold">Recibe solicitudes</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Los padres te encuentran y reservan clases
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  4
                </div>
                <h3 className="mt-4 font-semibold">Enseña y cobra</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Da la clase y recibe tu pago automáticamente
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Plan */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
              Plan Premium
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Destaca entre los demás profesores y consigue más alumnos
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Plan */}
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold">Plan Gratuito</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">S/0</span>
                    <span className="text-gray-500">/mes</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      Perfil visible en búsquedas
                    </li>
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      Recibe reservas de clases
                    </li>
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      Sistema de reseñas
                    </li>
                    <li className="flex items-center gap-2 text-gray-400">
                      <span>✗</span>
                      Apareces después de premium
                    </li>
                    <li className="flex items-center gap-2 text-gray-400">
                      <span>✗</span>
                      Sin badge de destacado
                    </li>
                  </ul>
                  <Link href="/registro?role=teacher" className="block mt-8">
                    <Button variant="outline" className="w-full">
                      Empezar Gratis
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Premium Plan */}
              <Card className="border-2 border-blue-600 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="premium" className="px-4 py-1">
                    ⭐ Más Popular
                  </Badge>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold">Plan Premium</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-blue-600">S/49</span>
                    <span className="text-gray-500">/mes</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      Todo del plan gratuito
                    </li>
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      <strong>Apareces primero</strong> en búsquedas
                    </li>
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      Badge <Badge variant="premium" className="ml-1">⭐ Premium</Badge>
                    </li>
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      Estadísticas avanzadas
                    </li>
                    <li className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      Soporte prioritario
                    </li>
                  </ul>
                  <Link href="/registro?role=teacher" className="block mt-8">
                    <Button className="w-full">
                      Empezar con Premium
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Lo que dicen nuestros profesores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <p className="text-gray-600 italic">
                    &quot;Desde que me uní a ProfeParticular, tengo mi agenda llena.
                    Ya no pierdo tiempo buscando alumnos, ellos me encuentran.&quot;
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      MG
                    </div>
                    <div>
                      <p className="font-semibold">María García</p>
                      <p className="text-sm text-gray-500">Profesora de Matemáticas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <p className="text-gray-600 italic">
                    &quot;El plan premium vale cada sol. Aparezco primero y recibo
                    el doble de solicitudes que antes.&quot;
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      CR
                    </div>
                    <div>
                      <p className="font-semibold">Carlos Rodríguez</p>
                      <p className="text-sm text-gray-500">Profesor de Inglés</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <p className="text-gray-600 italic">
                    &quot;La plataforma es muy fácil de usar y los pagos siempre
                    llegan a tiempo. Muy recomendado.&quot;
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      LF
                    </div>
                    <div>
                      <p className="font-semibold">Lucía Fernández</p>
                      <p className="text-sm text-gray-500">Profesora de Lenguaje</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold">¿Listo para empezar?</h2>
            <p className="mt-4 text-xl text-blue-100">
              Únete a la comunidad de profesores y empieza a recibir alumnos hoy
            </p>
            <div className="mt-8">
              <Link href="/registro?role=teacher">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  Registrarme como Profesor
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
