const Services = () => {
  const services = [
    {
      id: 1,
      img: "/images/ser.png",
      title: "Private Charter",
      text: "Pinjam Mobil Rent also offers you discreet and <br />speedy, transfers via helicopter or private <br />planes."
    },
    {
      id: 2,
      img: "/images/ser 2.png",
      title: "Chauffer Driven Car Rentals",
      text: "Our chauffers are professional drivers who <br />provide a discreet, reliable punctual and <br />professional service."
    },
    {
      id: 3,
      img: "/images/ser 3.png",
      title: "Wedding Car Rentals",
      text: "If you want to celebrate your wedding in style <br />and elegance, choose one car from our luxury <br />collection."
    }
  ]

  return (
    <section className="services">
      <div className="container">
        <div className="services__title">
          <h2 className="services__text">Our Other Services</h2>
        </div>

        <div className="services__card">
          {services.map(service => (
            <div className="services__item" key={service.id}>
              <img src={service.img} alt={service.title} className="services__card-img" />
              <h3 className="services__item-title">{service.title}</h3>
              <p className="services__item-text" dangerouslySetInnerHTML={{ __html: service.text }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services