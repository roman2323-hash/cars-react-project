const Popular = () => {
  const destinations = [
    { id: 1, city: "London", img: "/images/city.png", price: "$ 669,00" },
    { id: 2, city: "Madrid", img: "/images/city2.jpg", price: "$ 799,00" },
    { id: 3, city: "Paris", img: "/images/city3.png", price: "$ 899,00" },
    { id: 4, city: "Dubai", img: "/images/city 4.png", price: "$ 669,00" },
    { id: 5, city: "Roma", img: "/images/city 5.png", price: "$ 799,00" },
    { id: 6, city: "Jakarta", img: "/images/city 6.png", price: "$ 899,00" }
  ]

  return (
    <section className="popular">
      <div className="container">
        <div className="popular__title">
          <h2 className="popular__text">Popular Destination for Car Rentals</h2>
        </div>

        <div className="popular__card">
          {destinations.map(destination => (
            <div className="popular__item" key={destination.id}>
              <img src={destination.img} alt={destination.city} className="popular__item-img" />
              <h3 className="popular__item-title">{destination.city}</h3>
              <p className="popular__item-text">Car hire in 75 pick-up locations</p>
              <div className="popular__price">
                <img src="/icons/Front Car.png" alt="Car icon" className="price__img" />
                <p className="price__text">From {destination.price} per day</p>
              </div>
              <a href="#!" className="popular__btn">Search rental cars in {destination.city}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Popular