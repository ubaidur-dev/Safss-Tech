import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import useScrollReveal from "../hooks/useScrollReveal";
import useCounters from "../hooks/useCounters";

export default function Layout() {
  const { pathname } = useLocation();
  useScrollReveal();
  useCounters();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
