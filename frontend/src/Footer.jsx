function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>BookIt</h4>
          <p>Simple appointment booking for modern businesses.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Book an Appointment</li>
            <li>My Appointments</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>support@bookit.com</p>
          <p>+1 (555) 123-4567</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} BookIt. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;