import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock, Search } from 'lucide-react';
import { LEARNING_PATHWAYS } from '../data/flagshipCourses';
import { useAcademy } from '../context/AcademyContext';
import { PathwayId } from '../types/academy';

export const CoursesPage: React.FC = () => {
  const { courses, getEnrolment } = useAcademy();
  const [selectedPathway, setSelectedPathway] = useState<PathwayId | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = courses.filter((c) => {
    if (!c.published) return false;
    if (selectedPathway !== 'all' && c.pathwayId !== selectedPathway) return false;
    if (
      query.trim() &&
      !`${c.title} ${c.subtitle} ${c.pathwayTitle}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
            CPD COURSE CATALOGUE
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Explore Practical Teacher Courses
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            Organized into three Kenyan CBE-aligned professional development pathways.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses..."
            className="field-input pl-10"
          />
        </div>
      </div>

      {/* Pathway Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedPathway('all')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            selectedPathway === 'all'
              ? 'bg-navy-900 text-white'
              : 'border border-surface-border bg-white text-ink-600 hover:bg-royal-50'
          }`}
        >
          All Pathways ({courses.filter((c) => c.published).length})
        </button>
        {LEARNING_PATHWAYS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedPathway(p.id)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              selectedPathway === p.id
                ? 'bg-gold-500 text-ink-900'
                : 'border border-surface-border bg-white text-ink-600 hover:bg-royal-50'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => {
          const enr = getEnrolment(course.id);
          const totalLessons = course.modules.reduce((s, m) => s + m.lessons.length, 0);
          return (
            <div key={course.id} className="academy-card-hover flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9] bg-navy-900">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy-900">
                  {course.level}
                </span>
                {enr && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-tealbrand-500 px-3 py-1 text-xs font-bold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Enrolled ({enr.progressPercent}%)
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-royal-600">
                  {course.pathwayTitle}
                </p>
                <h2 className="mt-1 text-lg font-bold text-navy-900">{course.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-ink-600">{course.description}</p>

                <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-ink-600">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-4 w-4 text-royal-600" /> {course.durationHours} Hours
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-4 w-4 text-royal-600" /> {totalLessons} Practical Lessons
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-surface-divider pt-4">
                  <div>
                    <p className="text-[11px] text-ink-400">Course Fee</p>
                    <p className="text-lg font-extrabold text-navy-900">
                      KES {course.priceKes.toLocaleString()}
                    </p>
                  </div>
                  <Link
                    to={
                      enr
                        ? `/learn/${course.id}/${enr.lastLessonId || course.modules[0]?.lessons[0]?.id}`
                        : `/courses/${course.id}`
                    }
                    className={enr ? 'btn-secondary px-4 py-2 text-sm' : 'btn-primary px-4 py-2 text-sm'}
                  >
                    {enr ? 'Continue' : 'View & Enrol'}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
