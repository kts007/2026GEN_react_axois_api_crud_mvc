import React from 'react';
import useUserController from './controllers/useUserController';
import UserCrudView from './views/UserCrudView';
import './styles/App.css';

const App = () => {
  const controller = useUserController();

  return <UserCrudView {...controller} />;
};

export default App;
