import { Header, Footer } from '@/components/layout';
import { Button, Card, CardContent } from '@/components/ui';
import Link from 'next/link';

export default function ComoFuncionaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold">¿Cómo Funciona?</h1>
            <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
              Encontrar al profesor ideal para tu hijo es fácil y seguro
            </p>
          </div>
        </section>

        {/* Steps for Parents */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Para Padres
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto">
                    1
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">Busca</h3>
                  <p className="mt-4 text-gray-600">
                    Usa nuestros filtros para encontrar profesores por materia,
                    zona y precio. Lee sus perfiles y reseñas de otros padres.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto">
                    2
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">Reserva</h3>
                  <p className="mt-4 text-gray-600">
                    Elige el horario que mejor te convenga y reserva la clase
                    directamente. También puedes contactar al profesor por WhatsApp.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto">
                    3
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">Aprende</h3>
                  <p className="mt-4 text-gray-600">
                    El profesor va a tu casa en la fecha acordada. Después de la
                    clase, deja tu reseña para ayudar a otros padres.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Link href="/profesores">
                <Button size="lg">Buscar Profesores</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              ¿Por qué ProfeParticular?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="font-semibold text-lg">Perfiles Verificados</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Verificamos la identidad y credenciales de todos los profesores
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="font-semibold text-lg">Reviews Reales</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Lee opiniones de otros padres que ya tomaron clases
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="font-semibold text-lg">Pago Seguro</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Pagos protegidos y garantía de satisfacción
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="font-semibold text-lg">Cerca de Ti</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Profesores en San Borja, Miraflores, Surco y más
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Preguntas Frecuentes
            </h2>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg">¿Cuánto cuesta el servicio?</h3>
                  <p className="mt-2 text-gray-600">
                    El uso de la plataforma es gratuito para padres. Solo pagas por las
                    clases que reserves, al precio indicado por cada profesor.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg">¿Las clases son a domicilio?</h3>
                  <p className="mt-2 text-gray-600">
                    Sí, la mayoría de profesores ofrecen clases a domicilio. Algunos
                    también ofrecen clases online o en su propio espacio.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg">¿Puedo cancelar una reserva?</h3>
                  <p className="mt-2 text-gray-600">
                    Sí, puedes cancelar hasta 24 horas antes de la clase sin costo.
                    Las cancelaciones tardías pueden tener un cargo.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg">¿Cómo sé si el profesor es bueno?</h3>
                  <p className="mt-2 text-gray-600">
                    Cada perfil tiene reseñas de otros padres, calificación promedio,
                    años de experiencia y un badge de verificación si fue validado.
                  </p>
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
              Encuentra al profesor ideal para tu hijo hoy mismo
            </p>
            <div className="mt-8">
              <Link href="/profesores">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  Buscar Profesores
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
