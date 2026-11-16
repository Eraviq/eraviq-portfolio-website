import { useState } from "react";
import { migrateLegacyProjects } from "../services/legacyProjectMigration";
import { useAdminAuth } from "../hooks/useAdminAuth";

export default function LegacyProjectMigration({ onComplete }) {
  const { user } = useAdminAuth();
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(null);
  const [result, setResult] = useState(null);

  const startMigration = async () => {
    if (!window.confirm("Import the 10 legacy projects? Existing images will be uploaded automatically to Cloudinary, and matching slugs will be skipped.")) return;
    setRunning(true);
    setResult(null);
    try {
      const summary = await migrateLegacyProjects(user.uid, setProgress);
      setResult(summary);
      if (summary.migrated > 0) onComplete();
    } catch (error) {
      setResult({ total: 10, migrated: 0, skipped: 0, failed: [{ title: "Migration", message: error.message || "Migration could not be completed." }] });
    } finally {
      setRunning(false);
      setProgress(null);
    }
  };

  return <section className="admin-migration-panel">
    <div><strong>Legacy portfolio migration</strong><p>Import the original projects and preserve their artwork. Existing project slugs are skipped.</p></div>
    <button className="admin-secondary" type="button" onClick={startMigration} disabled={running}>
      {running ? `Migrating ${progress?.current || 0} of ${progress?.total || 10}…` : "Migrate legacy projects"}
    </button>
    {result && <div className="admin-migration-result" role="status">
      <p>{result.migrated} imported · {result.skipped} already present · {result.failed.length} failed</p>
      {result.failed.map((failure) => <p className="admin-error" key={failure.title}>{failure.title}: {failure.message}</p>)}
    </div>}
  </section>;
}
