import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home/Home";
import AvosSchool from "./projects/AvosSchool/Main";
import AlikhanyanStudio from "./projects/AlikhanyanStudio/Main";
import RoomDetails from "./projects/AlikhanyanStudio/rooms/RoomDetails";
import AlikhanyansProject from "./projects/AlikhanyansProject/Main";
import TeacherDetails from "./projects/AvosSchool/Teachers/TeacherDetails";
import ThreeDTour from "./projects/AlikhanyanStudio/3D_Tour/ThreeDTour";
import SchoolThreeDTour from "./projects/AvosSchool/3D_Tour/SchoolThreeDTour";
import AboutDetails from "./projects/AlikhanyansProject/About/AboutDetails";
import AstgheriGorcaran from "./projects/AstgheriGorcaran/Main";
import Seo from "./seo/Seo";

function App() {
  return (
    <>
      <BrowserRouter>
        <Seo />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/avosschool" element={<AvosSchool />} />
          <Route path="/alikhanyan-studio" element={<AlikhanyanStudio />} />
          <Route path="/studio/room/:roomId" element={<RoomDetails />} />
          <Route path="/alikhanyans-project" element={<AlikhanyansProject />} />
          <Route path="/alikhanyan-studio/3d-tour" element={<ThreeDTour />} />
          <Route path="/avosschool/3d-tour" element={<SchoolThreeDTour />} />
          <Route path="/avoschool/teacher/:teacherId" element={<TeacherDetails />} />
          <Route path="/about-details" element={<AboutDetails />} />
          <Route path="/astgheri-gorcaran" element={<AstgheriGorcaran />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
