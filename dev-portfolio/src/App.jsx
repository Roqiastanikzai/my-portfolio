import {useState} from 'react';
import Navbar from './components/Navbar';
import Header from'./components/Header';
import Profile from'./components/Profile';
import About from'./components/About';
import Projects from'./components/Project';
import Footer from'./components/Footer';
import Contact from './components/Contact';
function App() {
  //State for optional Stretch Feature:Theme Toggle
  const [isDarkMode, setIsDarkMode] =useState(false);
  const globalStyle = {
    background: isDarkMode ? '#121212':'#ffffff',
    color: isDarkMode ? '#ffffff':'#333333',
    minHeight: '100vh',
    transition: 'background 0.3s, color 0.3s ease',
    fontFamily:'sans-serif'
  };
  return(
    <div style={globalStyle}>
  <Navbar />
  {/* Your header is now placed correctly inside the return block */}
  <Header WelcomeMessage=" Welcome to my personal portfolio built with React! Excited to share my journey."/>
        <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'1rem 2rem',background:isDarkMode ? '#333':'#eee',color:isDarkMode ? '#fff':'#333'}}>
        <h2 style={{margin:0}}>DevPortfolio</h2>
        <div style={{display:'flex',gap:'1.5rem',alignItems:'center'}}>
          <a href="#about" style={{color:'#fff',textDecoration:'none',fontWeight:'bold'}}>About</a>
          <a href="#projects" style={{color:'#fff',textDecoration:'none',fontWeight:'bold'}}>Projects</a>
          <button 
          onClick={()=>setIsDarkMode(!isDarkMode)}
          style={{padding:'0.4rem',cursor:'pointer',borderRadius:'4px',border:'none', background:isDarkMode ? '#fff':'#555',color:isDarkMode ? '#000':'#fff'}}
          >
            {isDarkMode ? 'Light ':'Dark '}
          </button>
    </div>
</nav>
{/* 2. Header Section (Capital"W"in WelcomeMessage) */}
      <Header welcomeMessage="Welcome to my  personal portfolio built with React! Excited to share my journey."/>
      {/* 3. Profile Section */}
       
      <Profile photo="https://placeholder.com" title="Web Developer" />
  
      bio="Passionate web developer with experience in building responsive and user-friendly websites using React, Node.js, and other modern technologies. Always eager to learn and take on new challenges."
      <About />
      <Projects isDarkMode={isDarkMode}/>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;