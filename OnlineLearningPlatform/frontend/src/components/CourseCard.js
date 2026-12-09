export default function CourseCard({ course, progress, onEnroll, enrolled = false }) {
  const percent = progress?.completionPercentage || 0;
  return (
    <article className="course-card">
      <div className={`course-art course-art-${course.id % 4}`}>
        <span className="course-category">{course.category}</span>
        <span className="course-art-number">{String(course.id).padStart(2, '0')}</span>
      </div>
      <div className="course-card-body">
        <div className="course-meta"><span>{course.duration}</span><span>•</span><span>By {course.instructor}</span></div>
        <h3><a href={`#/courses/${course.id}`}>{course.title}</a></h3>
        <p>{course.description}</p>
        {progress && <div className="progress-wrap"><div className="progress-label"><span>{progress.completed ? 'Completed' : 'Your progress'}</span><span>{percent}%</span></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div></div>}
        <div className="course-card-actions">
          <a className="text-link" href={`#/courses/${course.id}`}>View course <span aria-hidden="true">→</span></a>
          {onEnroll && (enrolled
            ? <span className="enrolled-label">Enrolled</span>
            : <button className="button button-small" onClick={() => onEnroll(course.id)} type="button">Enroll</button>)}
        </div>
      </div>
    </article>
  );
}
