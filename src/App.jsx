import WhatsApp from "./components/WhatsApp";
import React, { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Equipment from "./pages/Equipment";
import MedicalEquipment from "./pages/MedicalEquipment";
import Contact from "./pages/Contact";
import Faq from "./pages/Faq";
import Directory from "./pages/Directory";
import routes from "./data/routes.json";
const pages = {
  "/": Home,
  "/about/": About,
  "/services/": Services,
  "/equipment/": Equipment,
  "/medical-equipment/": MedicalEquipment,
  "/contact/": Contact,
  "/faq/": Faq,
};
export default function App({ path }) {
  const Page = pages[path] || Directory;
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({behavior:"instant",block:"start"});
    if (routes[path]) document.title = routes[path][0];
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("arriving");
            observer.unobserve(target);
          }
        }),
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(
        ".card,.rows article,.photo-story,.about,.contact-inner,.guide>h2,.notes article,.enquiry",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  return (
    <>
      <Header path={path} />
      <main id="main">
        {routes[path] ? (
          <Page path={path} />
        ) : (
          <section className="wrap guide">
            <h1>Page not found</h1>
            <a href="/">Return home</a>
          </section>
        )}
      </main>
      <Footer />
      <WhatsApp floating />
    </>
  );
}
