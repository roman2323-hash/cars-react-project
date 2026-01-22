const Welcome = () => {
  return (
    <section className="welcome">
      <div className="container">
        <div className="welcome__desc">
          <h1 className="welcome__title">The World's Best Luxury Car Deals</h1>
          <p className="welcome__text">
            HKinvestor can provide rentals of the most exclusive cars <br />like Ferrari and Lamborghini.
          </p>

          <div className="welcome__btns-wrapper">
            <a href="#!" className="link">Buy Now</a>
            <a href="#!" className="link__btn">Video Introduction</a>
          </div>

          <div className="stats">
            <div className="stats__item">
              <span className="stats__num">500+</span>
              <p className="stats__text">Luxury Cars</p>
            </div>
            <div className="stats__item">
              <span className="stats__num">#1</span>
              <p className="stats__text">Best Deal Car</p>
            </div>
          </div>
        </div>

        <div className="welcome__img-wrapper">
          <img src="/images/main.png" alt="Luxury Car" className="welcome-img" />
        </div>
      </div>
    </section>
  )
}

export default Welcome