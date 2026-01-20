import Link from 'next/link';
import { Teacher, SUBJECTS, ZONES } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, Badge, Avatar, StarRating } from '@/components/ui';

interface TeacherCardProps {
  teacher: Teacher;
}

export function TeacherCard({ teacher }: TeacherCardProps) {
  const getSubjectLabel = (subject: string) => {
    return SUBJECTS.find((s) => s.value === subject)?.label || subject;
  };

  const getZoneLabel = (zone: string) => {
    return ZONES.find((z) => z.value === zone)?.label || zone;
  };

  return (
    <Link href={`/profesores/${teacher.id}`}>
      <Card hover className="h-full">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <Avatar
              src={teacher.user?.avatar_url}
              name={teacher.user?.full_name || 'Profesor'}
              size="lg"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-lg text-gray-900 truncate">
                  {teacher.user?.full_name}
                </h3>
                {teacher.is_verified && (
                  <Badge variant="success">✓ Verificado</Badge>
                )}
                {teacher.is_premium && (
                  <Badge variant="premium">⭐ Premium</Badge>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <StarRating rating={teacher.average_rating} size="sm" showValue />
                <span className="text-sm text-gray-500">
                  ({teacher.total_reviews} reseñas)
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <p className="mt-4 text-gray-600 text-sm line-clamp-2">{teacher.bio}</p>

          {/* Subjects */}
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {teacher.subjects.slice(0, 3).map((subject) => (
                <Badge key={subject} variant="default">
                  {getSubjectLabel(subject)}
                </Badge>
              ))}
              {teacher.subjects.length > 3 && (
                <Badge variant="default">+{teacher.subjects.length - 3}</Badge>
              )}
            </div>
          </div>

          {/* Zones */}
          <div className="mt-3 flex items-center gap-1 text-sm text-gray-500">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>{teacher.zones.map(getZoneLabel).join(', ')}</span>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-blue-600">
                {formatCurrency(teacher.hourly_rate)}
              </span>
              <span className="text-gray-500 text-sm">/hora</span>
            </div>
            <div className="text-sm text-gray-500">
              {teacher.experience_years} años exp.
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
