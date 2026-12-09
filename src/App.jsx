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
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    if (routes[path]) document.title = routes[path][0];
    if (!("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const targets = [
      ".service-photo-grid > a",
      ".impact-grid > a",
      ".hub-card",
      ".topic-card",
      ".home-equipment > a",
      ".listing",
      ".reason-grid > article",
      ".testimonial-grid > figure",
      ".notes > article",
      ".guide > details",
      ".topic-layout",
      ".topic-detail > .related",
      ".enquiry fieldset",
      ".about-story > div",
      ".family-guide .wrap",
      ".contact-inner",
      ".location-grid",
      ".site-index h2",
      ".related-hubs > .actions",
      ".home-section-head",
      ".section-heading",
      ".catalog-tools",
      ".about.ruled",
    ].join(",");
    const observer = new IntersectionObserver(
      (entries) => {
        const batches = new Map();
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          const parent = target.parentElement;
          const index = batches.get(parent) || 0;
          target.style.setProperty(
            "--reveal-delay",
            Math.min(index, 3) * 55 + "ms",
          );
          target.classList.add("in-view");
          batches.set(parent, index + 1);
          observer.unobserve(target);
        }
      },
      { threshold: 0.04 },
    );

    function register(node) {
      if (!(node instanceof Element)) return;
      if (node.matches(targets)) observer.observe(node);
      node.querySelectorAll(targets).forEach((el) => observer.observe(el));
    }
    const main = document.getElementById("main");
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach(register);
        record.removedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          observer.unobserve(node);
          node
            .querySelectorAll(targets)
            .forEach((el) => observer.unobserve(el));
        });
      }
    });
    function syncMotion() {
      observer.disconnect();
      changes.disconnect();
      if (motion.matches) return;
      register(main);
      register(document.querySelector(".full-footer"));
      changes.observe(main, { childList: true, subtree: true });
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      changes.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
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
