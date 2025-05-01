import { Route, Routes } from 'react-router-dom';
import Login from './pages/auth/login';
import Register from './pages/auth/register';
import WelcomeBanner from './components/layout/Banner_Welcome';
import { Provider } from 'react-redux';
import { store } from './store';
import MockDiscussion from './pages/discussions/mockDiscussion';
import Discussion from './pages/discussions/discussion';
import Layout from './pages/layout';

function App() {
  return (
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<WelcomeBanner />} />
          <Route path="/mockdiscussion" element={<MockDiscussion />} />
          <Route path="/discussions" element={<Discussion />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Provider>
  );
}

export default App;
