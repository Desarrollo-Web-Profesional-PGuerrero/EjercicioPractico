// src/ToggleButton.js
import React, { useState } from 'react';

function ToggleButton() {
  // 1. Declarar variable de estado con useState
  const [isOn, setIsOn] = useState(false);

  // 2. Función controladora de eventos
  const handleClick = () => {
    setIsOn(!isOn); // Cambia al valor contrario
  };

  // Texto dinámico según el estado
  const buttonText = isOn ? 'APAGAR' : 'ENCENDER';
  const statusText = isOn ? 'Estado: ACTIVADO' : 'Estado: DESACTIVADO';
  const buttonColor = isOn ? '#4CAF50' : '#f44336';

  return (
    <div style={{
      margin: '20px 0',
      padding: '20px',
      border: '2px solid #ddd',
      borderRadius: '10px',
      textAlign: 'center',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>Desafío 3: Botón Interactivo</h3>
      
      <p style={{ fontSize: '1.1em', margin: '10px 0' }}>
        {statusText}
      </p>
      
      {/* 3. Botón con onClick (sin paréntesis) */}
      <button
        onClick={handleClick}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          backgroundColor: buttonColor,
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: 'background-color 0.3s'
        }}
      >
        {buttonText}
      </button>
      
      <p style={{ marginTop: '15px', color: '#666', fontSize: '0.9em' }}>
        Haz clic para cambiar el estado. El botón "recuerda" su estado.
      </p>
    </div>
  );
}

export default ToggleButton;