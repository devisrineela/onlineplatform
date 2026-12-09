import { useEffect, useState } from 'react';
import { api } from '../services/api';
import CourseCard from '../components/CourseCard';

export default function MyCourses({ user }) {
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([api.getEnrollments(user.id), api.getCourses(), api.getProgress(user.id)])
      .then(([enrollments, availableCourses, learningProgress]) => {
        const enrolled = new Set(enrollments.map((item) => item.courseId));
        setCourses(availableCourses.filter((course) => enrolled.has(course.id)));
        setProgress(learningProgress);
      })
      .catch((requestError) => setError(requestError.message));
  }, [user.id]);

  return (
    <main className="page-container">
      <section className="page-intro compact-intro"><div className="section-eyebrow">YOUR OWN LITTLE LIBRARY</div><h1>My courses<span className="brand-period">.</span></h1><p>Everything you’ve started, all in one place.</p></section>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {courses.length ? <div className="course-grid">{courses.map((course) => <CourseCard course={course} key={course.id} progress={progress.find((item) => item.courseId === course.id)} />)}</div> : !error && <div className="empty-state"><span>✳</span><h2>Your course list is still open</h2><p>Enroll in a course to see it here.</p><a className="button" href="#/courses">Browse courses</a></div>}
    </main>
  );
}
