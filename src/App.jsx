import { useState } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Menu from './components/Menu/Menu';
import Contacts from './components/Contacts/Contacts';
import Footer from './components/Footer/Footer';
import BackgroundDecor from './components/BackgroundDecor/BackgroundDecor';
import BookingModal from './components/BookingModal/BookingModal';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <>
      <BackgroundDecor />
      <Header onBookingClick={openBooking} />
      <main>
        <Hero onBookingClick={openBooking} />
        <About />
        <Menu />
        <Contacts />
        <Footer />
      </main>
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
    </>
  );
}

export default App;