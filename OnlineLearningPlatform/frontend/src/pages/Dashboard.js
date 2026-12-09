import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Dashboard({ user }) {
  const [enrollments, setEnrollments] = useState([]);
  const [progress, setProgress] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([api.getEnrollments(user.id), api.getProgress(user.id)])
      .then(([enrolled, learningProgress]) => { setEnrollments(enrolled); setProgress(learningProgress); })
      .catch((requestError) => setError(requestError.message));
  }, [user.id]);

  const completed = progress.filter((item) => item.completed).length;
  return (
    <main className="page-container dashboard-page">
      <section className="dashboard-welcome"><div><div className="section-eyebrow">YOUR LEARNING SPACE</div><h1>Good to see you,<br /><span>{user.name.split(' ')[0]}.</span></h1><p>Every little bit of progress adds up. Keep going.</p></div><div className="dashboard-sparkle">✳</div></section>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      <div className="stat-grid"><article className="stat-card"><span>COURSES JOINED</span><strong>{enrollments.length}</strong><small>Every expert was once a beginner.</small></article><article className="stat-card stat-card-green"><span>COURSES COMPLETED</span><strong>{completed}</strong><small>Look how far you’ve come.</small></article><article className="stat-card stat-card-peach"><span>IN PROGRESS</span><strong>{enrollments.length - completed}</strong><small>Your next step is waiting.</small></article></div>
      <section className="dashboard-section">
        <div className="section-heading"><div><div className="section-eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Your learning</h2></div><a className="text-link" href="#/my-courses">See all <span aria-hidden="true">→</span></a></div>
        {enrollments.length ? <div className="learning-list">{enrollments.slice(0, 3).map((enrollment) => {
          const item = progress.find((entry) => entry.courseId === enrollment.courseId);
          const percent = item?.completionPercentage || 0;
          return <a className="learning-row" href={`#/courses/${enrollment.courseId}`} key={enrollment.id}><span className="learning-row-icon">✳</span><span className="learning-row-main"><strong>{enrollment.courseTitle}</strong><small>{item?.completed ? 'Completed' : `${percent}% complete`}</small><span className="progress-track"><span style={{ width: `${percent}%` }} /></span></span><span className="learning-row-arrow">→</span></a>;
        })}</div> : <div className="empty-state"><span>✳</span><h2>Your first course is waiting</h2><p>Choose something you’re curious about and get started.</p><a className="button" href="#/courses">Explore courses</a></div>}
      </section>
    </main>
  );
}
