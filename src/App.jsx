import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import BookingLayout from './components/layouts/BookingLayout';
import Landing from './pages/Landing';
import Booking from './pages/Booking';

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Landing />
            </MainLayout>
          }
        />
        <Route
          path="/reservar"
          element={
            <BookingLayout>
              <Booking />
            </BookingLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
