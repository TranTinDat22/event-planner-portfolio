import { Route, Routes } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/register';
import WelcomeBanner from './components/layout/Banner_Welcome';
import { Provider } from 'react-redux';
import { store } from './store';
import MockDiscussion from './pages/discussions/mockDiscussion';
import Discussion from './pages/discussions/discussion';

function App() {
  return (
    <Provider store={store}>
      <Routes>
        <Route path='/' element={<><WelcomeBanner /></>} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/mockdiscussion' element={<MockDiscussion />} />
        <Route path='/discussions' element={<Discussion />} />
      </Routes>
    </Provider>
  );
}

export default App;
