# ProfeParticular.pe 🎓

Marketplace de profesores particulares para padres en Perú. Conectamos familias con los mejores profesores en San Borja, Miraflores, Surco y más.

## 🚀 Características

- **Búsqueda de Profesores**: Filtra por materia, zona, precio y calificación
- **Perfiles Verificados**: Sistema de verificación de profesores
- **Reviews y Ratings**: Sistema de reseñas de padres
- **Reservas Online**: Agenda clases directamente desde la plataforma
- **Plan Premium**: Los profesores premium aparecen primero en búsquedas
- **Autenticación**: Login/Registro con Supabase Auth

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 14+ con App Router
- **Styling**: Tailwind CSS
- **Backend/Database**: Supabase (PostgreSQL + Auth + Storage)
- **Lenguaje**: TypeScript

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router pages
│   ├── login/             # Página de login
│   ├── registro/          # Página de registro
│   ├── profesores/        # Listado y perfiles de profesores
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # Componentes UI reutilizables
│   ├── layout/           # Header, Footer
│   └── teachers/         # Componentes de profesores
├── lib/                   # Utilities y configs
│   ├── supabase/         # Cliente Supabase
│   └── utils/            # Funciones helper
├── types/                 # TypeScript types
└── middleware.ts          # Middleware de autenticación
```

## 🔧 Configuración

### 1. Variables de Entorno

Crea un archivo `.env.local` con tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
```

### 2. Base de Datos

Ejecuta el schema SQL en tu proyecto Supabase:
- Ve a SQL Editor en Supabase Dashboard
- Copia y ejecuta el contenido de `supabase/schema.sql`

### 3. Instalación

```bash
npm install
```

## 💻 Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Build de Producción

```bash
npm run build
npm start
```

## 💰 Modelo de Negocio

- **Comisión**: 15% sobre cada clase reservada
- **Plan Premium Profesor**: S/49/mes (aparece primero, badge verificado)

## 🌍 Zonas Disponibles

- San Borja
- Miraflores
- Surco
- La Molina
- San Isidro

## 📚 Materias

- Matemáticas
- Inglés
- Física
- Química
- Lenguaje
- Historia
- Biología
- Computación

## 📄 Licencia

Proyecto privado - Todos los derechos reservados
