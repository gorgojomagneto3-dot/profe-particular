import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-bold">
                ProfeParticular
                <span className="text-blue-400">.pe</span>
              </span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm">
              Conectamos padres con los mejores profesores particulares en Lima.
            </p>
          </div>

          {/* Para Padres */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Para Padres</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/profesores" className="hover:text-white">
                  Buscar Profesores
                </Link>
              </li>
              <li>
                <Link href="/como-funciona" className="hover:text-white">
                  ¿Cómo funciona?
                </Link>
              </li>
              <li>
                <Link href="/precios" className="hover:text-white">
                  Precios
                </Link>
              </li>
            </ul>
          </div>

          {/* Para Profesores */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Para Profesores</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/para-profesores" className="hover:text-white">
                  Únete como Profesor
                </Link>
              </li>
              <li>
                <Link href="/premium" className="hover:text-white">
                  Plan Premium
                </Link>
              </li>
              <li>
                <Link href="/recursos" className="hover:text-white">
                  Recursos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="mailto:hola@profeparticular.pe" className="hover:text-white">
                  hola@profeparticular.pe
                </a>
              </li>
              <li>
                <a href="https://wa.me/51999999999" className="hover:text-white">
                  WhatsApp: +51 999 999 999
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} ProfeParticular.pe - Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  );
}
