# ProfeParticular.pe - Marketplace de Profesores Particulares

## Descripción
Marketplace de profesores particulares para padres en Perú (San Borja, Miraflores, Surco). Los padres pueden buscar profesores por materia, zona y precio, ver reviews y reservar clases directamente.

## Stack Tecnológico
- **Frontend:** Next.js 14+ con App Router
- **Styling:** Tailwind CSS
- **Backend/Database:** Supabase (PostgreSQL + Auth + Storage)
- **Lenguaje:** TypeScript

## Estructura del Proyecto
```
src/
├── app/                    # App Router pages
│   ├── (auth)/            # Auth routes (login, register)
│   ├── (dashboard)/       # Dashboard for teachers/parents
│   ├── profesores/        # Teacher listings and profiles
│   ├── reservas/          # Booking management
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── forms/            # Form components
│   └── layout/           # Layout components
├── lib/                   # Utilities and configs
│   ├── supabase/         # Supabase client and helpers
│   └── utils/            # Helper functions
└── types/                 # TypeScript types
```

## Modelos de Datos Principales
- **Users:** Padres y profesores (roles diferenciados)
- **Teachers:** Perfil extendido de profesores
- **Reviews:** Sistema de reseñas
- **Bookings:** Reservas de clases
- **Subscriptions:** Planes premium para profesores

## Monetización
- Comisión 15% sobre cada clase reservada
- Plan premium profesor: S/49/mes

## Variables de Entorno Requeridas
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## Comandos
- `npm run dev` - Desarrollo local
- `npm run build` - Build de producción
- `npm run lint` - Linting
