import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, DownloadCloud } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export const MyLearningPage: React.FC = () => {
  const { currentUser, enrolments, courses } = useAcademy();
  if (!currentUser) return null;

  const myEnrolments = enrolments.filter((e) => e.userId === currentUser.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-royal-600">MY LEARNING</p>
          <h1 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Enrolled Courses &amp; Progress
          </h1>
        </div>
        <Link to="/courses" className="btn-outline text-sm">
          Explore More Courses
        </Link>
      </div>

      {myEnrolments.length === 0 ? (
        <div className="academy-card p-10 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-royal-600" />
          <h2 className="mt-3 text-lg font-bold text-navy-900">You have no enrolled courses yet</h2>
          <p className="mt-1 text-sm text-ink-600">
            Browse our 3 flagship courses and start learning at your own pace.
          </p>
          <Link to="/courses" className="btn-primary mt-5">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {myEnrolments.map((enr) => {
            const course = courses.find((c) => c.id === enr.courseId);
            if (!course) return null;
            const totalLessons = course.modules.reduce((s, m) => s + m.lessons.length, 0);
            const targetLesson = enr.lastLessonId || course.modules[0]?.lessons[0]?.id;

            return (
              <div key={enr.id} className="academy-card-hover overflow-hidden">
                <div className="relative h-40 bg-navy-900">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                  {enr.completionStatus === 'completed' && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-tealbrand-500 px-3 py-1 text-xs font-bold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-royal-600">
                    {course.pathwayTitle}
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-navy-900">{course.title}</h2>

                  <div className="mt-4">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-tealbrand-600">{enr.progressPercent}% Complete</span>
                      <span className="text-ink-600">
                        {enr.completedLessonIds.length} / {totalLessons} Lessons
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface-divider">
                      <div
                        className="h-full rounded-full bg-tealbrand-500"
                        style={{ width: `${enr.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-xs text-ink-600">
                    <DownloadCloud className="h-4 w-4 text-royal-600" />
                    <span>{enr.offlineCachedLessonIds.length} lesson(s) saved for offline reading</span>
                  </div>

                  <div className="mt-5 flex gap-2.5">
                    <Link
                      to={`/learn/${course.id}/${targetLesson}`}
                      className="btn-primary flex-1 py-2.5 text-sm"
                    >
                      Continue Learning <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/learn/${course.id}/final-assessment`}
                      className="btn-outline px-3.5 py-2.5 text-xs"
                    >
                      Final Quiz
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
