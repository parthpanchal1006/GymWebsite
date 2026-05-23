import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Header from "./common/Header"
import Footer from "./common/Footer"
import About from "./pages/About"
import Services from "./pages/Services"
import Team from "./pages/Team"
import Contact from "./pages/Contact"
import Classes from "./common/Classes"
import Timetable from "./pages/Timetable"
import Bml from "./pages/Bml"
import Gallery from "./pages/Gallery"
import Blog from "./pages/Blog"
import Api from "./pages/Api"
import TargetExercises from "./pages/TargetExercises"
import BodyPartExercises from "./pages/Gallery"
import SearchExercises from "./pages/SearchExercises"




function App() {


  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/equipment" element={<Classes />} />
<Route path="/equipment/:equipment" element={<Classes />} />
          <Route path="/serch" element={<SearchExercises />} />
           <Route path="/exercises/target/:target" element={<TargetExercises />} />
           <Route path="/body-parts" element={<BodyPartExercises />} />
<Route path="/body-parts/:bodyPart" element={<BodyPartExercises />} />
         <Route path="/api" element={<Api />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/team" element={<Team />} />
          <Route path="/classes" element={<Classes />} />
           <Route path="/timetable" element={<Timetable />} />
           <Route path="/bmi" element={<Bml />} />
           <Route path="/gallery" element={<Gallery />} />
           <Route path="/blog" element={<Blog />} />

        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
