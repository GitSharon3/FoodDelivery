import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/navbar';
import Footer from '../components/common/footer';

const CustomerLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default CustomerLayout;
