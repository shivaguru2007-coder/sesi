import React, { useState, useEffect } from 'react';
import CardNav from './components/CardNav';
import CircularGallery from './components/CircularGallery';
import { navData } from './data/info'; 
import './App.css';

const SESI_BLACK = '#111111';
const SESI_YELLOW = '#F0E68C';

function App() {
  const [items, setItems] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchGalleryData = async () => {
      try {
        const API_BASE = 'http://localhost:5000';

  
        const foldersRes = await fetch(`${API_BASE}/api/folders`);
        const folders = await foldersRes.json();
        const promises = folders.map(async (folderName) => {
          const imgRes = await fetch(`${API_BASE}/api/images/${folderName}`);
          const imagesData = await imgRes.json();
          
          const imageUrls = imagesData.map(img => img.url);
const originalString = folderName;
const transformedString = originalString.replace('_', ' ')
          return {
            text: transformedString, 
            image: imageUrls[0] || 'https://via.placeholder.com/800x600?text=No+Image',
            images: imageUrls 
          };
        });

        const galleryData = await Promise.all(promises);
        setItems(galleryData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching gallery data:", error);
        setLoading(false);
      }
    };

    fetchGalleryData();
  }, []);

  const handleItemClick = (index) => {

    if (!items.length) return;
    const realIndex = index % items.length;
    setSelectedEvent(items[realIndex]);
  };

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
        {loading ? (

          <div style={{
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100%', 
            color: SESI_YELLOW, 
            fontSize: '2rem'
          }}>
            Loading Gallery...
          </div>
        ) : (
          <CircularGallery
            items={items}
            textColor={SESI_YELLOW}
            bend={3}
            borderRadius={0.05}
            font={`bold 60px Arial, sans-serif`} 
            onItemClick={handleItemClick}
          />
        )}
      </main>

      {/* MODAL OVERLAY */}
      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedEvent(null)}>×</button>
            
            <div className="modal-header">
              <h2>{selectedEvent.text}</h2>
            </div>

            <div className="modal-grid">
              {selectedEvent.images && selectedEvent.images.length > 0 ? (
                selectedEvent.images.map((img, i) => (
                  <div key={i} className="modal-image-wrapper">
                    <img src={img} alt={`${selectedEvent.text} ${i}`} loading="lazy" />
                  </div>
                ))
              ) : (
                <p style={{color: 'white', gridColumn: '1/-1'}}>No additional images available.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;