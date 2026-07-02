import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import About from './pages/About';
import Initiatives from './pages/Initiatives';
import GetInvolved from './pages/GetInvolved';
import Volunteer from './pages/Volunteer';
import Partner from './pages/Partner';
import Empanel from './pages/Empanel';
import Admin from './pages/Admin';

function Layout({ children }) {
  return (
    <div className="app">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <PageTransition>
        {(loc) => (
          <Routes location={loc}>
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/about" element={<Layout><About /></Layout>} />
            <Route path="/initiatives" element={<Layout><Initiatives /></Layout>} />
            <Route path="/get-involved" element={<Layout><GetInvolved /></Layout>} />
            <Route path="/volunteer" element={<Layout><Volunteer /></Layout>} />
            <Route path="/partner" element={<Layout><Partner /></Layout>} />
            <Route path="/empanel" element={<Layout><Empanel /></Layout>} />
            <Route path="/admin" element={<Layout><Admin /></Layout>} />
          </Routes>
        )}
      </PageTransition>
    </BrowserRouter>
  );
}

export default App;
