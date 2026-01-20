import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              ProfeParticular
              <span className="text-blue-600">.pe</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/profesores"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Buscar Profesores
            </Link>
            <Link
              href="/como-funciona"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              ¿Cómo funciona?
            </Link>
            <Link
              href="/para-profesores"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Para Profesores
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/registro"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Registrarse
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
