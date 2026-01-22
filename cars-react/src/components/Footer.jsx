const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__desc">
            <div className="footer__logo">
              <img src="/icons/logo.png" alt="Logo" />
              <h3>HKinvision</h3>
            </div>
            <p className="footer__logo-title">
              The World's Best Luxury <br />Car’s Dealing Platform
            </p>
          </div>

          <div className="footer__nav">
            <div className="footer__nav-desc">
              <h3 className="footer__nav-title">Company</h3>
              <a href="#!" className="footer__nav-link">About Us</a>
              <a href="#!" className="footer__nav-link">Product</a>
              <a href="#!" className="footer__nav-link">Testimonial</a>
            </div>

            <div className="footer__nav-desc">
              <h3 className="footer__nav-title">Support</h3>
              <a href="#!" className="footer__nav-link">FAQ</a>
              <a href="#!" className="footer__nav-link">Privacy Policy</a>
              <a href="#!" className="footer__nav-link">Terms of Services</a>
            </div>

            <div className="footer__nav-desc">
              <h3 className="footer__nav-title">Category</h3>
              <a href="#!" className="footer__nav-link">Super Cars</a>
              <a href="#!" className="footer__nav-link">Sport Cars</a>
              <a href="#!" className="footer__nav-link">More Cars</a>
            </div>
          </div>

          <div className="footer__social">
            <img src="/icons/Mask group (11).png" alt="Social icons" />
          </div>
        </div>

        <div className="footer__bottom">
          ©2022 HKInvestor. All right reserved
        </div>
      </div>
    </footer>
  )
}

export default Footer