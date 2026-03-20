import siteData from './data/sites.json';
import Header from './components/Header';
import TileGrid from './components/TileGrid';
import Footer from './components/Footer';
import './styles/theme.css';
import styles from './App.module.css';

export default function App() {
  const { title, shield, sites } = siteData;

  return (
    <div className={styles.layout}>
      <Header />

      <main className={styles.main}>
        <div className={styles.shieldHero}>
          <img src={shield} alt={`${title} shield`} className={styles.shieldImg} />
          <p className={styles.shieldTitle}>Welcome to Snakefat</p>
        </div>
        <TileGrid sites={sites} />
      </main>

      <Footer />
    </div>
  );
}
