import { Outlet } from 'react-router-dom';
import { Header } from '../Header/Header';
import { Sidebar } from '../Sidebar/Sidebar';
import { Breadcrumbs } from '../Breadcrumbs/Breadcrumbs';
import { Footer } from '../Footer/Footer';
import styles from './Layout.module.scss';

export function Layout() {
  return (
    <div className={styles.appShell}>
      <Header />

      <div className={styles.bodyWrapper}>
        <Sidebar />

        <div className={styles.rightColumn}>
          <Breadcrumbs />
          
          <main className={styles.contentArea}>
            <Outlet />
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}