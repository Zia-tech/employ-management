import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar1 from "./components/Navbar1";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import TeamList from "./pages/TeamList";
import TeamDetail from "./pages/TeamDetail";
import ContactUs from "./pages/ContactUs";
import Help from "./pages/Help";


function App() {
  return (
    <Router>
      
      <Navbar1 />

      <Routes>
      
        <Route path="/home" element={<Home />} />
        <Route path="/teamlist" element={<TeamList />} />
        <Route path="/teamdetail/:id" element={<TeamDetail />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/help" element={<Help />} />
        
      </Routes>
       <Footer />
    </Router>
  );
}

export default App;
