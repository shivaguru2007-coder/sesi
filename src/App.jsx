import React from 'react';
import CardNav from './components/CardNav';
import CircularGallery from './components/CircularGallery';
import { galleryItems, navData } from './data/info';
import './App.css';

// SESI-VIT Color Palette
const SESI_BLACK = '#111111';
const SESI_YELLOW = '#F0E68C'; // A strong pale yellow

function App() {
  return (
    <div className="App">
      <CardNav
        logo={navData.logo}
        logoAlt="SESI-VIT Logo"
        items={navData.items}
        baseColor={SESI_BLACK}
        menuColor={SESI_YELLOW}
        buttonBgColor={SESI_YELLOW}
        buttonTextColor={SESI_BLACK}
      />
      
      <main className="gallery-container">
        <CircularGallery
          items={galleryItems}
          textColor={SESI_YELLOW}
          bend={3}
          borderRadius={0.05}
          font={`bold 30px 'Arial', sans-serif`} // Using a safe font
        />
      </main>
    </div>
  );
}

export default App;