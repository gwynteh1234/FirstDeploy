import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopNavbar from './components/TopNavbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import { Container } from 'react-bootstrap';

function App() {
  return (
    <Router>
      <TopNavbar />
      <Container className="my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
