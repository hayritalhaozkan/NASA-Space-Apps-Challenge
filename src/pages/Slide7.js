import React from 'react';

const Slide7 = () => {
  return (
    <div
      className="slide"
      style={{
        display: 'flex',             // Yan yana hizalama
        flexDirection: 'column',     // Öğeleri dikeyde sırala
        alignItems: 'flex-start',    // Öğeleri sola hizala
        justifyContent: 'center',    // Ortada hizalama
        padding: '40px 60px'
      }}
    >
      <h2 style={{ fontWeight: '700', marginBottom: '25px', color: '#222' }}>
        Daha Derin Bulgular
      </h2>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',        // Dikey ortalama
          gap: '120px',                // Yazı ve resim arası boşluk (daha da artırıldı)
          width: '100%',               // Tam genişlik kullan
        }}
      >
        {/* Sol kısım (yazı) */}
        <div style={{ flex: 1, textAlign: 'left', color: '#333' }}>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Petrol sızıntısı</p>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Gelgit değişimleri</p>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Arazi deformasyonu</p>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }}>• Fay hattı hareketi</p>
        </div>

        {/* Sağ kısım (görsel) */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <img
            src="/static/petrol.png"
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

export default Slide7;