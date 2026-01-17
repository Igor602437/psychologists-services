import AuthProvider from '../auth/AuthProvider';
import Header from '../components/Header/Header';
import AppRouter from '../router/AppRouter';
import './App.css';

const App = () => {
  return (
    <AuthProvider>
      <Header />
      <AppRouter />
    </AuthProvider>
  );
};

export default App;
