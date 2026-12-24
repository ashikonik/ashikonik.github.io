import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Layout from "./components/Layout";
import Loading from "./components/Loading";
import NekoCat from "./components/NekoCat";

const Home = lazy(() => import("./pages/Home"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Publications = lazy(() => import("./pages/Publications"));
const Resume = lazy(() => import("./pages/Resume"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

function isSafeRedirectPath(path) {
  return (
    typeof path === "string" &&
    path.startsWith("/") &&
    !path.startsWith("//") &&
    !path.startsWith("/\\")
  );
}

export default function App() {
  const navigate = useNavigate();
  const [easterToast, setEasterToast] = useState(false);

  useEffect(() => {
    const redirect = sessionStorage.getItem("redirect");
    if (redirect) {
      sessionStorage.removeItem("redirect");
      if (redirect !== "/" && isSafeRedirectPath(redirect)) {
        navigate(redirect, { replace: true });
      }
    }
  }, [navigate]);

  useEffect(() => {
    console.info(
      "%c$ ping ashikonik.github.io\n%cReply from dhaka (DHMAINetRG): time=1-packet · cat=sleeping\nTip: try the Konami code (↑ ↑ ↓ ↓ ← → ← → b a).",
      "font-family:monospace;color:#2a9d8f;font-weight:600;",
      "font-family:monospace;color:#4a5568;"
    );
  }, []);

  useEffect(() => {
    let idx = 0;
    let timer = null;
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[idx]) {
        idx += 1;
        if (idx === KONAMI.length) {
          idx = 0;
          setEasterToast(true);
          window.dispatchEvent(new CustomEvent("neko:celebrate"));
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(() => setEasterToast(false), 3200);
        }
      } else {
        idx = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <Suspense fallback={<Loading />}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Suspense>
      <Footer />
      <NekoCat />
      {easterToast && (
        <div className="easter-toast" role="status" aria-live="polite">
          <span className="term-sigil">$</span> packet delivered · 0% loss
        </div>
      )}
    </>
  );
}
