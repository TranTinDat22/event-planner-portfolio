import { Route, Routes } from 'react-router-dom';
import Login from './pages/auth/login';
import Register from './pages/auth/register';
import WelcomeBanner from './components/common/Banner_Welcome';
import { Provider } from 'react-redux';
import { store } from './store';
import Discussion from './pages/discussions/discussion';

function App() {
  return (
    <Provider store={store}>
      <Routes>
        <Route path='/' element={<><WelcomeBanner /></>} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/discussionBoard' element={<Discussion />} />
      </Routes>
    </Provider>
  );
}

export default App;
