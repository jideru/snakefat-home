import SiteTile from './SiteTile';
import styles from './TileGrid.module.css';

export default function TileGrid({ sites }) {
  if (!sites || sites.length === 0) {
    return (
      <p className={styles.empty}>No destinations found, traveller.</p>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <span>⚔</span>
        <span>Destinations</span>
        <span>⚔</span>
      </div>

      <div className={styles.grid}>
        {sites.map((site) => (
          <SiteTile key={site.id} site={site} />
        ))}
      </div>
    </section>
  );
}
