// src/layout/Root.jsx
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/ui/Footer/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import { Outlet } from "react-router-dom";

function Root() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <ScrollToTop />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Root;
