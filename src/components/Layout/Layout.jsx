import { Outlet } from 'react-router-dom';
import { Header } from '../Header/Header';
import { Sidebar } from '../Sidebar/Sidebar';
import { Breadcrumbs } from '../Breadcrumbs/Breadcrumbs';
import styles from './Layout.module.scss';

export function Layout() {
  return (
    <div className={styles.appShell}>
      {/* Fixed top block: hero slider/video + horizontal nav with submenus */}
      <Header />

      <div className={styles.bodyWrapper}>
        {/* Fixed-width left multi-level menu with independent vertical scroll */}
        <Sidebar />

        <div className={styles.rightColumn}>
          <Breadcrumbs />
          
          {/* Only this block scrolls vertically; stretches to fill remaining space */}
          <main className={styles.contentArea}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}