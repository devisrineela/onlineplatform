import { useEffect, useState } from 'react';
import { api } from '../services/api';
import Quiz from '../components/Quiz';

export default function CourseDetails({ courseId, user }) {
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setCourse(null);
    setError('');
    api.getCourse(courseId).then(setCourse).catch((requestError) => setError(requestError.message));
  }, [courseId]);

  useEffect(() => {
    if (!user) {
      setEnrolled(false);
      return;
    }
    api.getEnrollments(user.id).then((items) => setEnrolled(items.some((item) => item.courseId === Number(courseId))))
      .catch((requestError) => setError(requestError.message));
  }, [courseId, user]);

  async function enroll() {
    if (!user) {
      window.location.hash = '#/login';
      return;
    }
    setError('');
    try {
      await api.enroll(user.id, Number(courseId));
      setEnrolled(true);
      setMessage('You’re enrolled in this course.');
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function saveQuizProgress(percentage) {
    if (!user || !enrolled) return;
    try {
      await api.saveProgress({ userId: user.id, courseId: Number(courseId), completionPercentage: percentage });
      setMessage(`Quiz complete. Your course progress is now ${percentage}%.`);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  if (error && !course) return <main className="page-container"><p className="notice notice-error">{error}</p><a className="text-link" href="#/courses">← Back to courses</a></main>;
  if (!course) return <main className="page-container"><p className="loading-message">Finding your course…</p></main>;

  return (
    <main className="page-container detail-page">
      <a className="back-link" href="#/courses">← All courses</a>
      <section className="detail-hero">
        <div className={`detail-art course-art-${course.id % 4}`}><span className="course-category">{course.category}</span><span className="detail-art-mark">✳</span></div>
        <div className="detail-copy">
          <div className="section-eyebrow">{course.duration} <span>·</span> Taught by {course.instructor}</div>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          {error && <p className="notice notice-error" role="alert">{error}</p>}
          {message && <p className="notice notice-success" role="status">{message}</p>}
          <button className="button" onClick={enroll} type="button" disabled={enrolled}>{enrolled ? 'You’re enrolled' : 'Enroll in this course'} {!enrolled && <span aria-hidden="true">→</span>}</button>
          {!user && <p className="detail-hint">Log in or create a free account to enroll.</p>}
        </div>
      </section>
      <section className="detail-content">
        <div className="detail-about"><div className="section-eyebrow">ABOUT THIS COURSE</div><h2>Make progress, one lesson at a time.</h2><p>{course.description} Learn at a pace that works for you, revisit lessons whenever you need, and check your understanding with a short quiz.</p><div className="course-facts"><span><strong>Duration</strong>{course.duration}</span><span><strong>Instructor</strong>{course.instructor}</span><span><strong>Topic</strong>{course.category}</span></div></div>
        <Quiz onComplete={saveQuizProgress} />
      </section>
    </main>
  );
}
