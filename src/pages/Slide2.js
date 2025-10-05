import React from 'react';

const Slide2 = () => {
  return (
    <div
      className="slide"
      style={{
        display: 'flex',             // Ana kapsayıcıyı flex yap
        flexDirection: 'column',     // Öğeleri dikeyde sırala (başlık üste, içerik alta)
        alignItems: 'flex-start',    // Öğeleri sola hizala
        justifyContent: 'center',    // Dikeyde ortala (eğer boş alan varsa)
        padding: '40px 60px'
      }}
    >
      <h2 style={{ fontWeight: '700', marginBottom: '25px', color: '#222' }}>
        Verileri Ön İşleme Adımları
      </h2>

      {/* Maddeler ve görsel için yeni bir flex kapsayıcı */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',        // Maddeleri ve görseli dikeyde ortala
          gap: '120px',                // Maddeler ve görsel arasına daha fazla boşluk
          width: '100%',               // Tam genişlik kullan
        }}
      >
        {/* Sol kısım (maddeler) */}
        <div style={{ flex: 1, textAlign: 'left', color: '#333' }}>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Odaklama (Focusing)</p>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Koregistrasyon (Coregistration)</p>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Spekle (Speckle)</p>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Radyometrik Kalibrasyon (Radiometric Calibration)</p>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Arazi Etkilerinin Düzeltilmesi (Terrain Correction)</p>
        </div>

        {/* Sağ kısım (görsel) */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <img
            src="/static/snap.png"
            alt="Açıklama"
            style={{
              maxWidth: '90%',         // Resmi büyütmek için max-width artırıldı
              maxHeight: '40vh',       // Resmi büyütmek için max-height artırıldı
              objectFit: 'contain',
              borderRadius: '20px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)'
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Slide2;