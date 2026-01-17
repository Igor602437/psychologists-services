// import { useAuth } from '../auth/useAuth';

import { useAuth } from '../../auth/useAuth';

const Header = () => {
  const { user, loading } = useAuth();

  if (loading) return null;
  return (
    <div>
      <h1>Header</h1>
      {user ? 'Logged in' : 'Not logged in'}
    </div>
  );
};

export default Header;
