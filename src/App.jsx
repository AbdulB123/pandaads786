import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import Solution from "./pages/Solution"
import Insights from "./pages/resources/Insights"
import CaseStudies from "./pages/resources/CaseStudies"
import Newsroom from "./pages/resources/Newsroom"
import MediaKit from "./pages/tools/MediaKit"
import Quiz from "./pages/tools/Quiz"
import Contact from "./pages/Contact"

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solution" element={<Solution />} />

        <Route path="/resources/insights" element={<Insights />} />
        <Route path="/resources/case-studies" element={<CaseStudies />} />
        <Route path="/resources/newsroom" element={<Newsroom />} />

        <Route path="/tools/media-kit" element={<MediaKit />} />
        <Route path="/tools/quiz" element={<Quiz />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
