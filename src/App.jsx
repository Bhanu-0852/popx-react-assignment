import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MobileCanvas from './components/MobileCanvas';
import Landing from './views/Landing';
import Login from './views/Login';
import Signup from './views/Signup';
import Profile from './views/Profile';
import './App.css'

export default function App() {
  return (
    <Router>
      <MobileCanvas>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </MobileCanvas>
    </Router>
  );
}