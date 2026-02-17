import React from 'react';

export default function BotForm() {
  return (
    <form style={formStyle}>
      <div style={inputGroupStyle}>
        <label htmlFor="botName" style={labelStyle}>Bot Name: </label>
        <input type="text" id="botName" name="botName" placeholder="Enter bot name" style={inputStyle} />
      </div>
      <div style={inputGroupStyle}>
        <label htmlFor="botColor" style={labelStyle}>Bot Color: </label>
        <input type="text" id="botColor" name="botColor" placeholder="Enter bot color" style={inputStyle} />
      </div>
      <div style={inputGroupStyle}>
        <label htmlFor="botLogo" style={labelStyle}>Bot Logo URL: </label>
        <input type="text" id="botLogo" name="botLogo" placeholder="Enter bot logo URL" style={inputStyle} />
      </div>
      <button type="submit" style={buttonStyle}>Submit</button>
    </form>
  );
}

// Type-safe styles using React.CSSProperties
const formStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  maxWidth: '400px',
  margin: '0 auto',
  padding: '20px',
  backgroundColor: '#f9f9f9',
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
};

const inputGroupStyle: React.CSSProperties = {
  marginBottom: '15px',
  display: 'flex',
  flexDirection: 'column',
};

const labelStyle: React.CSSProperties = {
  marginBottom: '5px',
  fontWeight: 'bold',
  fontSize: '14px',
};

const inputStyle: React.CSSProperties = {
  padding: '10px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  fontSize: '14px',
};

const buttonStyle: React.CSSProperties = {
  padding: '10px 15px',
  backgroundColor: '#DC2626', 
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '14px',
};
