import { Route, Routes } from 'react-router-dom';
import Login from './pages/auth/login';
import Register from './pages/auth/register';
import WelcomeBanner from './components/common/Banner_Welcome';
import { Provider } from 'react-redux';
import { store } from './store';
import InvitationTestPage from "./components/invitation/testInvitationPage"

function App() {
  return (
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<><WelcomeBanner /></>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/invitations" element={<InvitationTestPage />} />
      </Routes>
    </Provider>
  );
}

export default App;
