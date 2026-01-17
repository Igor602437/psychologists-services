import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home/Home';
import Psychologists from '../pages/Psychologists/Psychologists';
import Favorites from '../pages/Favorites/Favorites';
import PrivateRoute from './PrivateRoute';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/psychologists" element={<Psychologists />} />
      <Route
        path="/favorites"
        element={
          <PrivateRoute>
            <Favorites />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRouter;
