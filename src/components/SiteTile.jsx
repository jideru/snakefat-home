import { navigateToSite, formatTag } from '../utils/helpers';
import styles from './SiteTile.module.css';

export default function SiteTile({ site }) {
  const { title, description, url, image, tag } = site;

  function handleClick() {
    navigateToSite(url);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      navigateToSite(url);
    }
  }

  return (
    <article
      className={styles.tile}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Visit ${title}`}
    >
      {/* Image area */}
      <div className={styles.imageWrap}>
        <img src={image} alt={title} className={styles.image} />
        <div className={styles.imageOverlay} />
        {tag && (
          <span className={styles.tag}>{formatTag(tag)}</span>
        )}
      </div>

      {/* Content area */}
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.divider} />
        <p className={styles.description}>{description}</p>
        <div className={styles.enterBtn}>
          <span>Enter</span>
          <span className={styles.arrow}>⟶</span>
        </div>
      </div>
    </article>
  );
}
