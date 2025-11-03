import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';  // Ta conversion index.html
import SignIn from './pages/SignIn';  // Page de connexion
import SignUp from './pages/SignUp';  // Page d'inscription
import UserProfile from './pages/UserProfile';
import Courses from './pages/Courses';
import Chapitres from './pages/Chapitres'; 
import Support from './pages/Support';
import Examens from './pages/Examens';
import Exercices from './pages/Exercices';
import Soutenance from './pages/Soutenance';
import CoursEnLigne from './pages/CoursEnLigne';
import Devoir from './pages/Devoir';
import Departement from './pages/Departement';
import Classe from './pages/Classe';
import Institution from './pages/Institutions';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Ajoute pour autres pages du template */}
        <Route path="/about" element={<div>About Page</div>} />
        <Route path="/course" element={<Courses/>} />
        <Route path="/instructor" element={<div>Instructor Page</div>} />
        <Route path="/blog" element={<div>Blog Page</div>} />
        <Route path="/signin" element={<SignIn/>} />
         <Route path="/signup" element={<SignUp/>} />
        <Route path="/userprofile" element={<UserProfile/>} />
        <Route path="/chapitres" element={<Chapitres/>} />
        <Route path="/support" element={<Support/>} />
        <Route path="/examens" element={<Examens/>} />
        <Route path="/exercices" element={<Exercices/>} />
        <Route path="/soutenance" element={<Soutenance/>} />
        <Route path="/coursenligne" element={<CoursEnLigne/>} />
        <Route path="/devoir" element={<Devoir/>} />
        <Route path="/departement" element={<Departement/>} />
        <Route path="/classe" element={<Classe/>} />
        <Route path="/institutions" element={<Institution/>} />  
         
      </Routes>
    </Router>
  );
}

export default App;