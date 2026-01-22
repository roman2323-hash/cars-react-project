const Header = () => {
  return (
    <header className="header">
      <div className="container header__container">
        <div className="header__logo">
          <img src="/icons/logo.png" alt="Logo" />
        </div>

        <nav className="nav">
          <a href="#!" className="header__link">Home</a>
          <a href="#!" className="header__link">Cars</a>
          <a href="#!" className="header__link">Book now</a>
          <a href="#!" className="header__link">Terms and Conditions</a>
        </nav>

        <div className="header__btn">
          <a href="#!" className="btn">Manage Booking</a>
        </div>
      </div>
    </header>
  )
}

export default Header