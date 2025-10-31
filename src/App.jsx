import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import BackgroundMusicPlayer from "./components/BackgroundMusicPlayer";
import AcademicAboutMePage from "./Pages/AcademicAboutMePage.jsx";
import VRDesignFeaturesPage from "./Pages/VRDesignFeaturesPage.jsx";
import AcademicHighlights from "./components/AcademicHighlights";
import AcademicWorkPage from "./Pages/AcademicWorkPage.jsx"; 
import PortfolioPresentationPage from "./Pages/PortfolioPresentationPage.jsx";

function App() {
  return (
    <Router>
      <div className="bg-white dark:bg-black transition-colors duration-300">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <BackgroundMusicPlayer />
          
              </>
            }
          />

         <Route path="/academic-about-me" element={<AcademicAboutMePage />} />
          <Route path="/vr-design" element={<VRDesignFeaturesPage />} />
          <Route path="/portfolio-presentation" element={<PortfolioPresentationPage />} />
          <Route path="/academic-work" element={<AcademicWorkPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
