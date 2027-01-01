import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Play,
  Sparkles,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export const DashboardPage: React.FC = () => {
  const { currentUser, courses, enrolments, certificates } = useAcademy();
  if (!currentUser) return null;

  const myEnrolments = enrolments.filter((e) => e.userId === currentUser.id);
  const myCerts = certificates.filter((c) => c.userId === currentUser.id && c.status === 'valid');

  const completedCoursesCount = myEnrolments.filter((e) => e.completionStatus === 'completed').length;
  const totalLessonsCompleted = myEnrolments.reduce(
    (sum, e) => sum + e.completedLessonIds.length,
    0
  );

  const activeEnrolment =
    myEnrolments.find((e) => e.completionStatus !== 'completed') || myEnrolments[0];
  const activeCourse = activeEnrolment
    ? courses.find((c) => c.id === activeEnrolment.courseId)
    : undefined;
  const resumeLesson = activeCourse
    ? activeCourse.modules
        .flatMap((m) => m.lessons)
        .find((l) => l.id === activeEnrolment?.lastLessonId) ||
      activeCourse.modules[0]?.lessons[0]
    : undefined;

  const enrolledIds = new Set(myEnrolments.map((e) => e.courseId));
  const recommendedCourses = courses.filter((c) => c.published && !enrolledIds.has(c.id));

  const rawFirst = currentUser.fullName.trim().split(/\s+/)[0] || 'Educator';
  const firstName = rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-navy-900 via-navy-800 to-royal-600 px-6 py-6 text-white shadow-card sm:px-8 sm:py-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold-500/10 blur-2xl" />
        <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11.5px] font-bold tracking-wide text-gold-500">
              <Sparkles className="h-3.5 w-3.5" /> Teacher CPD Dashboard
            </p>
            <h1 className="mt-2.5 text-[26px] font-extrabold leading-tight tracking-tight sm:text-[31px]">
              Welcome back, {firstName}!
            </h1>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-royal-100 sm:text-[15.5px]">
              Continue building your digital teaching skills. Every practical lesson moves you
              closer to verifiable classroom mastery.
            </p>
          </div>

          {activeCourse && resumeLesson ? (
            <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold-500">
                Continue Learning
              </p>
              <p className="mt-1 font-bold text-white">{activeCourse.title}</p>
              <p className="mt-0.5 truncate text-xs text-royal-100">
                Next up: {resumeLesson.title}
              </p>
              <Link
                to={`/learn/${activeCourse.id}/${resumeLesson.id}`}
                className="btn-primary mt-3 w-full py-2.5 text-sm"
              >
                <Play className="h-4 w-4 fill-current" /> Resume Lesson
              </Link>
            </div>
          ) : (
            <Link to="/courses" className="btn-primary shrink-0">
              Explore Courses <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </section>

      {/* Learning Progress Stats */}
      <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-4">
        {[
          { label: 'Courses Enrolled', value: myEnrolments.length, icon: BookOpen, tone: 'bg-royal-50 text-royal-600' },
          { label: 'Courses Completed', value: completedCoursesCount, icon: CheckCircle2, tone: 'bg-tealbrand-100 text-tealbrand-600' },
          { label: 'Lessons Completed', value: totalLessonsCompleted, icon: Clock, tone: 'bg-royal-50 text-navy-800' },
          { label: 'Certificates Earned', value: myCerts.length, icon: Award, tone: 'bg-gold-100 text-ink-900' },
        ].map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="academy-card-hover flex items-center gap-3.5 px-4 py-4 sm:px-5">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[24px] font-extrabold leading-none tabular-nums text-navy-900">
                {value}
              </p>
              <p className="mt-1 truncate text-[12.5px] font-medium text-ink-600">{label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* My Learning */}
      <section>
        <div className="mb-3.5 flex items-end justify-between">
          <div>
            <h2 className="text-[20px] font-extrabold leading-tight text-navy-900">My Learning</h2>
            <p className="mt-0.5 text-[13.5px] text-ink-600">Pick up right where you paused.</p>
          </div>
          <Link to="/my-learning" className="text-[13.5px] font-bold text-royal-600 hover:underline">
            View All →
          </Link>
        </div>

        {myEnrolments.length === 0 ? (
          <div className="academy-card flex flex-col items-center justify-center px-6 py-7 text-center sm:py-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-50 text-royal-600">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-[17px] font-bold text-navy-900">No courses enrolled yet</h3>
            <p className="mt-1 max-w-md text-[13.5px] leading-relaxed text-ink-600">
              Explore our 3 flagship courses in Digital Literacy, ICT Integration, and AI for
              Educators to begin your CPD journey.
            </p>
            <Link to="/courses" className="btn-primary mt-4">
              Browse Flagship Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {myEnrolments.map((enr) => {
              const course = courses.find((c) => c.id === enr.courseId);
              if (!course) return null;
              const allLessons = course.modules.flatMap((m) => m.lessons);
              const remainingHours = Math.max(
                1,
                Math.round(course.durationHours * (1 - enr.progressPercent / 100))
              );
              const targetLesson = enr.lastLessonId || allLessons[0]?.id;

              return (
                <div key={enr.id} className="academy-card-hover flex flex-col overflow-hidden sm:flex-row">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-40 w-full object-cover sm:h-auto sm:w-40"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-royal-600">
                      {course.pathwayTitle}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-navy-900">{course.title}</h3>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-tealbrand-600">{enr.progressPercent}% complete</span>
                        <span className="text-ink-600">
                          {enr.completedLessonIds.length} of {allLessons.length} lessons
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-surface-divider">
                        <div
                          className="h-full rounded-full bg-tealbrand-500 transition-all"
                          style={{ width: `${enr.progressPercent}%` }}
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-ink-400">
                        Est. {enr.completionStatus === 'completed' ? 'Completed' : `${remainingHours} hrs remaining`}
                      </p>
                    </div>

                    <div className="mt-4">
                      <Link
                        to={`/learn/${course.id}/${targetLesson}`}
                        className="btn-secondary w-full py-2.5 text-sm"
                      >
                        Continue Learning <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recommended Courses & Certificates Quick Access */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-8">
          <h2 className="mb-4 text-xl font-extrabold text-navy-900">Recommended for You</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {recommendedCourses.map((course) => (
              <div key={course.id} className="academy-card-hover flex flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-royal-600">
                  {course.pathwayTitle}
                </span>
                <h3 className="mt-1 text-base font-bold text-navy-900">{course.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-ink-600">{course.subtitle}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-sm font-extrabold text-navy-900">
                    KES {course.priceKes.toLocaleString()}
                  </span>
                  <Link
                    to={`/courses/${course.id}`}
                    className="text-sm font-bold text-royal-600 hover:underline"
                  >
                    View Course →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-navy-900">Certificates</h2>
            <Link to="/certificates" className="text-xs font-bold text-royal-600 hover:underline">
              All ({myCerts.length})
            </Link>
          </div>
          <div className="academy-card p-5">
            {myCerts.length === 0 ? (
              <p className="text-sm text-ink-600">
                Complete all lessons and pass the final competency assessment of any course to
                automatically unlock your PDF certificate.
              </p>
            ) : (
              <div className="space-y-3">
                {myCerts.slice(0, 3).map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-gold-500/40 bg-gold-100/30 p-3.5"
                  >
                    <p className="text-xs font-bold text-navy-900">{cert.courseTitle}</p>
                    <p className="mt-0.5 text-[11px] text-ink-600">
                      {cert.certificateNumber} • {cert.completionDate}
                    </p>
                    <Link
                      to="/certificates"
                      className="mt-2 inline-block text-xs font-bold text-royal-600 hover:underline"
                    >
                      Download PDF / Verify →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
