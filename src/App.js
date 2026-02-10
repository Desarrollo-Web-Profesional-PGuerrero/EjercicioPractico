// src/App.js
import UserProfile from './UserProfile';
import TechList from './TechList';
import ToggleButton from './ToggleButton';

function App() {
  return (
    <div className="App" style={{
      padding: '30px',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <UserProfile />
      <TechList />
      <ToggleButton />
      
      <footer style={{
        marginTop: '30px',
        paddingTop: '15px',
        borderTop: '1px solid #ddd',
        fontSize: '0.9em',
        color: '#666',
        textAlign: 'center'
      }}>
        Unidad 1 - Desarrollo Web Profesional | Desafíos React
      </footer>
    </div>
  );
}

export default App;