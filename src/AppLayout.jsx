import { Outlet } from 'react-router-dom';
import { useState } from 'react'
import SideNav from './SideNav.jsx';
import Header from './header.jsx';
import Footer from './footer.jsx';

function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="container">
      <SideNav
        isOpen={menuOpen}
        onNavigate={() => setMenuOpen(false)}
      />

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="main-wrapper">
        <Header
          onMenuClick={() => setMenuOpen(!menuOpen)}
        />

        <main className="app-page">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
export default AppLayout;