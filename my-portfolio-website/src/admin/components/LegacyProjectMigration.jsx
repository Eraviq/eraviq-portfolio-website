import { useState } from "react";
import { migrateLegacyProjects } from "../services/legacyProjectMigration";
import { useAdminAuth } from "../hooks/useAdminAuth";
import AdminConfirmDialog from "./AdminConfirmDialog";

export default function LegacyProjectMigration({ onComplete }) {
  const { user } = useAdminAuth();
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(null);
  const [result, setResult] = useState(null);
  const [confirmMigration, setConfirmMigration] = useState(false);

  const startMigration = async () => {
    setConfirmMigration(false);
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
    <button className="admin-secondary" type="button" onClick={() => setConfirmMigration(true)} disabled={running}>
      {running ? `Migrating ${progress?.current || 0} of ${progress?.total || 10}…` : "Migrate legacy projects"}
    </button>
    {result && <div className="admin-migration-result" role="status">
      <p>{result.migrated} imported · {result.skipped} already present · {result.failed.length} failed</p>
      {result.failed.map((failure) => <p className="admin-error" key={failure.title}>{failure.title}: {failure.message}</p>)}
    </div>}
    {confirmMigration && <AdminConfirmDialog
      title="Import the 10 legacy projects?"
      description="Existing images will be uploaded automatically to Cloudinary. Projects with matching slugs will be skipped."
      confirmLabel="Import projects"
      danger={false}
      onCancel={() => setConfirmMigration(false)}
      onConfirm={startMigration}
    />}
  </section>;
}
