import { Outlet } from 'react-router-dom';
import SideNav from './SideNav.jsx';
import Header from './header.jsx';
import Footer from './footer.jsx';

function AppLayout() {
  return (
    <div className="container">
      <SideNav />
      <div className="main-wrapper">
        <Header />
        <main className="app-page">
          {/* React Router injects your active page here automatically */}
           <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default AppLayout;