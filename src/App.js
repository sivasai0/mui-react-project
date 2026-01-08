import './App.css';
import { Grid } from '@mui/material';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './Components/Header';
import Footer from "./Components/Footer";
import ScrollToTop from './Components/ScrollToTop';


import Home from './Pages/Home';
import Colleges from './Pages/Colleges';
import About from './Pages/About';
import Services from './Pages/Services';
import Signup from './Pages/Signup';
import Contact from './Pages/Contact';
import Placements from "./Pages/Placement";


function App() {
  return (
    <BrowserRouter basename="/mui-react-project">
      <ScrollToTop />
      <Grid container>
        <Grid item xs={12}>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/colleges" element={<Colleges/>} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/placements" element={<Placements />} />
          </Routes>
          <Footer />

        </Grid>
      </Grid>
    </BrowserRouter>
  );
}

export default App;