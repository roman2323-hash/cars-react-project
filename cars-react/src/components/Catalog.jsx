const Catalog = () => {
  const catalogItems = [
    { id: 1, img: "/images/Mask.png", title: "Supercars" },
    { id: 2, img: "/images/Mask (1).png", title: "Sportcars" },
    { id: 3, img: "/images/Mask (2).png", title: "SUV" },
    { id: 4, img: "/images/Mask (3).png", title: "Supersuv" }
  ]

  return (
    <section className="catalog">
      <div className="container">
        <div className="catalog__title">
          <h2 className="catalog__text">Rent a Luxury Car</h2>
        </div>

        <div className="card">
          {catalogItems.map(item => (
            <div className="card__item" key={item.id}>
              <div className="card__img">
                <img src={item.img} alt={item.title} className="card__item-img" />
              </div>
              <div className="card__title">
                <h3 className="card__text">{item.title}</h3>
              </div>
              <div className="card__discover">
                <a href="#!" className="card__discover-text">Discover</a>
                <img src="/icons/Frame 22.png" alt="Arrow" className="card__discover-img" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Catalog