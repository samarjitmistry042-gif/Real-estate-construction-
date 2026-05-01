import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from '../BackToTop';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-primary-black text-white">
      <Navbar />
      <main className="flex-grow pt-24">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
