import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ResumeTailor from "./pages/ResumeTailor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* AI Resume Tailor */}
        <Route path="/resume-tailor" element={<ResumeTailor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
