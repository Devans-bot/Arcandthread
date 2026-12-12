import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import DesignLoader from "./components/DesignLoader";
import { initMobileVideoAutoplay } from "./utils/mobileVideoAutoplay";
import Design1 from "../UI_design_1/src/App.jsx";
import Design2 from "../UI_design_2/src/App.jsx";
import Design3 from "../UI_design_3/src/App.jsx";
import Design4 from "../UI_design_4/src/App.jsx";
import Design5 from "../UI_design_5/src/App.jsx";
import Design6 from "../UI_design_6/src/App.jsx";

const DESIGNS = [
  {
    id: "UI_design_1",
    num: "01",
    label: "Design 1",
    title: "Luxury Noir & Gold",
    theme: "Dark",
    preview: "/previews/s1.jpg",
    cardBg: "#14120F",
    cardText: "#EFE8DA",
    cardMuted: "#9E9587",
    cardAccent: "#D4B478",
    cardBorder: "rgba(212, 180, 120, 0.35)",
    Component: Design1,
  },
  {
    id: "UI_design_2",
    num: "02",
    label: "Design 2",
    title: "Warm Ivory Editorial",
    theme: "Light",
    preview: "/previews/s2.jpg",
    cardBg: "#F5F0E6",
    cardText: "#14120F",
    cardMuted: "#5C564E",
    cardAccent: "#A67C3D",
    cardBorder: "rgba(20, 18, 15, 0.2)",
    Component: Design2,
  },
  {
    id: "UI_design_3",
    num: "03",
    label: "Design 3",
    title: "Midnight 3D Runway",
    theme: "Dark",
    preview: "/previews/s3.jpg",
    cardBg: "#070709",
    cardText: "#F2EFE9",
    cardMuted: "#9A968E",
    cardAccent: "#D4B478",
    cardBorder: "rgba(242, 239, 233, 0.18)",
    Component: Design3,
  },
  {
    id: "UI_design_4",
    num: "04",
    label: "Design 4",
    title: "Modern Street Retail",
    theme: "Light",
    preview: "/previews/s4.jpg",
    cardBg: "#FFFFFF",
    cardText: "#111111",
    cardMuted: "#6B7280",
    cardAccent: "#D94E34",
    cardBorder: "#E5E7EB",
    Component: Design4,
  },
  {
    id: "UI_design_5",
    num: "05",
    label: "Design 5",
    title: "Streetwear Catalog",
    theme: "Light",
    preview: "/Images/Sweatshirt images /Burgundy_sweathsirt.png",
    cardBg: "#FFFFFF",
    cardText: "#111111",
    cardMuted: "#6B7280",
    cardAccent: "#C93B2B",
    cardBorder: "#E5E7EB",
    Component: Design5,
  },
  {
    id: "UI_design_6",
    num: "06",
    label: "Design 6",
    title: "Arc Gallery & Scroll",
    theme: "Light",
    preview: "/previews/s5.jpg",
    cardBg: "#F7F6F3",
    cardText: "#14120F",
    cardMuted: "#6E6C66",
    cardAccent: "#A67C3D",
    cardBorder: "rgba(20, 18, 15, 0.15)",
    Component: Design6,
  },
];

export default function App() {
  const getInitialDesign = () => {
    const hash = window.location.hash.replace("#", "").split("/")[0];
    return DESIGNS.some((d) => d.id === hash) ? hash : null;
  };

  const [activeDesignId, setActiveDesignId] = useState(getInitialDesign);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    const cleanupAutoplay = initMobileVideoAutoplay();
    const onPopState = () => {
      const hash = window.location.hash.replace("#", "").split("/")[0];
      setActiveDesignId(DESIGNS.some((d) => d.id === hash) ? hash : null);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      cleanupAutoplay();
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const openDesign = (id) => {
    window.history.pushState({ designId: id }, "", `#${id}`);
    setActiveDesignId(id);
    window.scrollTo({ top: 0 });
  };

  const closeDesign = () => {
    window.history.pushState({}, "", "#");
    setActiveDesignId(null);
    window.scrollTo({ top: 0 });
  };

  const activeDesign = DESIGNS.find((d) => d.id === activeDesignId);

  if (activeDesign) {
    const ActiveComponent = activeDesign.Component;
    return (
      <div className="relative min-h-screen">
        <DesignLoader design={activeDesign}>
          <ActiveComponent />
        </DesignLoader>
        <div className="fixed bottom-4 left-4 z-[9998]">
          <button
            onClick={closeDesign}
            className="flex items-center gap-1.5 rounded-full border border-neutral-300 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white shadow-lg backdrop-blur hover:bg-neutral-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Designs
          </button>
        </div>
      </div>
    );
  }

  const visible =
    activeTab === "All"
      ? DESIGNS
      : DESIGNS.filter((d) => d.theme === activeTab);

  return (
    <div
      className="min-h-screen bg-neutral-50 text-neutral-900"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Simple Minimal Header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/Brand/arch_and_thread_logo.png"
              alt="Arch & Thread"
              className="h-9 w-auto rounded object-contain"
            />
            <h1 className="text-base font-medium tracking-tight text-neutral-900 sm:text-lg">
              Arc &amp; Threads UI Designs
            </h1>
          </div>
          <span className="text-xs text-neutral-500">
            {DESIGNS.length} Versions
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Simple Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-2">
            {["All", "Dark", "Light"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                  activeTab === tab
                    ? "bg-neutral-900 text-white"
                    : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {DESIGNS.map((d) => (
              <button
                key={d.id}
                onClick={() => openDesign(d.id)}
                className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 hover:border-neutral-400"
              >
                {d.label}
                <ArrowUpRight className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>

        {/* Numbered List View of All Designs with Proper Spacing */}
        <div className="mt-8 flex flex-col gap-5">
          {visible.map((design) => (
            <button
              key={design.id}
              onClick={() => openDesign(design.id)}
              style={{
                backgroundColor: design.cardBg,
                color: design.cardText,
                borderColor: design.cardBorder,
              }}
              className="group flex flex-col gap-4 rounded-xl border p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5"
            >
              <div className="flex items-center gap-5 sm:gap-6">
                {/* Numbering */}
                <span
                  className="w-8 shrink-0 font-mono text-lg font-semibold"
                  style={{ color: design.cardAccent }}
                >
                  {design.num}
                </span>

                {/* Preview Thumbnail */}
                <div className="aspect-[16/9] w-32 shrink-0 overflow-hidden rounded-lg sm:w-44">
                  <img
                    src={design.preview}
                    alt={design.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Design Label & Title */}
                <div>
                  <span
                    className="block text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: design.cardAccent }}
                  >
                    {design.label} · {design.theme}
                  </span>
                  <h2 className="mt-1 text-base font-semibold sm:text-lg">
                    {design.title}
                  </h2>
                </div>
              </div>

              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center self-end rounded-full border sm:self-center"
                style={{
                  borderColor: design.cardBorder,
                  color: design.cardAccent,
                }}
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
