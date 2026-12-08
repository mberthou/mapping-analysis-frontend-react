import { useEffect, useState, FC } from "react";
import { Route, Routes, useLocation } from "react-router";
import Play from "./pages/Play";
import Play2 from "./pages/Play2";
import MappingDashboard from "./pages/MappingDashboard.tsx";
import MultiParameterMapDashboard from "./pages/MultiParameterMapDashboard.tsx";

import Sidebar from "./partials/Sidebar.tsx";
import Header from "./partials/Header";
import { SampleProvider } from "./utils/SampleContext";

import "./css/style.css";
import TestSelectedIds from "./pages/test_selected_Ids.tsx";

const App: FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const htmlElement = document.querySelector("html");
    if (htmlElement) {
      htmlElement.style.scrollBehavior = "auto";
      window.scroll({ top: 0 });
      htmlElement.style.scrollBehavior = "";
    }
  }, [location.pathname]); // triggered on route change

  return (
    <SampleProvider>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        {/* Content area */}
        <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
          {/*  Site header */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

          <main className="grow">
            <Routes>
              <Route path="/dashboard" element={<MappingDashboard />} />
              <Route path="/play" element={<Play />} />
              <Route path="/play2" element={<Play2 />} />
              <Route path="/test-selected-ids" element={<TestSelectedIds />} />
              <Route path="/multi-parameter-map" element={<MultiParameterMapDashboard />} />
            </Routes>
          </main>

          {/* <Banner /> */}
        </div>
      </div>
    </SampleProvider>
  );
};

export default App;
