import { useNavigate } from 'react-router-dom';
import BookingForm from './BookingForm';

function BookingPage() {
  const navigate = useNavigate();

  const handleBookingSuccess = () => {
    // Optional: could redirect to home after booking
  };

  return (
    <div className="App">
      <BookingForm onBookingSuccess={handleBookingSuccess} />
    </div>
  );
}

export default BookingPage;