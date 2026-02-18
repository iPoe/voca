import { useState } from 'react';
import LoginView from './views/LoginView';
import UsernameView from './views/UsernameView';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'username'>('login');

  const handleNavigateToUsername = () => {
    setCurrentView('username');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
  };

  const handleUsernameSubmit = (username: string) => {
    console.log('Username submitted:', username);
    // Future: Proceed to next step or store username
  };

  return (
    <>
      {currentView === 'login' && (
        <LoginView onNavigate={handleNavigateToUsername} />
      )}
      {currentView === 'username' && (
        <UsernameView onBack={handleBackToLogin} onSubmit={handleUsernameSubmit} />
      )}
    </>
  );
}

export default App;
