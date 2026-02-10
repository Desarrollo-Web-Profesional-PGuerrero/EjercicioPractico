// src/App.js
import UserProfile from './UserProfile';
import TechList from './TechList';

function App() {
  return (
    <div className="App" style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <UserProfile />
      <TechList />
      <footer style={{ marginTop: '20px', fontSize: '0.9em', color: '#666' }}>
        Desafío 2: Renderizado de Listas con React
      </footer>
    </div>
  );
}

export default App;