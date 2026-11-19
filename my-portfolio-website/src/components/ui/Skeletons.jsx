export function SkeletonBlock({ className = "", ...props }) {
  return <span className={`ui-skeleton${className ? ` ${className}` : ""}`} aria-hidden="true" {...props} />;
}

export function ProjectCardSkeleton() {
  return (
    <article className="project-card-item card-blur project-card-skeleton" aria-hidden="true">
      <div className="project-image-wrap"><SkeletonBlock className="skeleton-fill" /></div>
      <div className="project-meta-wrap">
        <SkeletonBlock className="skeleton-tag" />
        <SkeletonBlock className="skeleton-heading" />
        <SkeletonBlock className="skeleton-line" />
        <SkeletonBlock className="skeleton-line skeleton-line--short" />
      </div>
    </article>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <main className="project-detail-skeleton" role="status" aria-label="Loading case study">
      <div className="page-container">
        <SkeletonBlock className="skeleton-line skeleton-line--short" />
        <SkeletonBlock className="skeleton-tag" />
        <SkeletonBlock className="skeleton-heading skeleton-heading--large" />
        <SkeletonBlock className="skeleton-line skeleton-line--medium" />
        <div className="detail-skeleton-specs">{Array.from({ length: 4 }, (_, index) => <SkeletonBlock key={index} className="skeleton-spec" />)}</div>
        <div className="detail-skeleton-media">
          <SkeletonBlock className="skeleton-fill" />
          <div className="detail-skeleton-thumbs">{Array.from({ length: 3 }, (_, index) => <SkeletonBlock key={index} className="skeleton-thumb" />)}</div>
        </div>
        <div className="detail-skeleton-video-references"><SkeletonBlock className="skeleton-tag" /><div>{Array.from({ length: 3 }, (_, index) => <SkeletonBlock key={index} />)}</div></div>
        <div className="detail-skeleton-narrative"><SkeletonBlock className="skeleton-heading" /><SkeletonBlock className="skeleton-line" /><SkeletonBlock className="skeleton-line" /><SkeletonBlock className="skeleton-line skeleton-line--medium" /></div>
        <div className="detail-skeleton-related"><SkeletonBlock className="skeleton-heading" /><div>{Array.from({ length: 3 }, (_, index) => <ProjectCardSkeleton key={index} />)}</div></div>
      </div>
    </main>
  );
}

export function AdminProjectListSkeleton() {
  return (
    <div className="admin-list-skeleton" role="status" aria-label="Loading projects">
      <div className="admin-list-skeleton-head">{Array.from({ length: 4 }, (_, index) => <SkeletonBlock key={index} />)}</div>
      {Array.from({ length: 5 }, (_, row) => (
        <div className="admin-list-skeleton-row" key={row}>
          <SkeletonBlock className="admin-list-skeleton-project" />
          {Array.from({ length: 3 }, (_, index) => <SkeletonBlock key={index} className="admin-list-skeleton-cell" />)}
          <SkeletonBlock className="admin-list-skeleton-action" />
        </div>
      ))}
    </div>
  );
}

export function AdminProjectEditorSkeleton() {
  return (
    <section className="admin-form-page admin-editor-skeleton" role="status" aria-label="Loading project editor">
      <SkeletonBlock className="skeleton-line skeleton-line--short" />
      <div className="admin-editor-skeleton-heading"><SkeletonBlock className="skeleton-heading" /><SkeletonBlock className="skeleton-line" /></div>
      <div className="admin-editor-skeleton-grid">
        <div className="admin-editor-skeleton-fields">
          <SkeletonBlock className="admin-editor-skeleton-card" />
          <SkeletonBlock className="admin-editor-skeleton-card admin-editor-skeleton-card--short" />
        </div>
        <SkeletonBlock className="admin-editor-skeleton-card admin-editor-skeleton-media" />
      </div>
    </section>
  );
}
