import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer';
import Cover from './components/Cover';
import Service from './components/Service';
import Packages from './components/Packages';
import SignIn from './components/SignIn';

// NEW IMPORT
import ExplorePage from './components/ExplorePage';

function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        {/* Homepage */}
        <Route 
          path="/" 
          element={
            <>
              <Cover />
              <Service />
              <Packages />
            </>
          } 
        />

        {/* NEW ROUTE */}
        <Route path="/explore" element={<ExplorePage />} />

        {/* Login Page */}
        <Route path="/login" element={<SignIn />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
