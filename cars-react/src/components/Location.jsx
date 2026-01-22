const Location = () => {
  return (
    <section className="location">
      <div className="container">
        <div className="location__title">
          <h2 className="location__text">Location</h2>
        </div>

        <div className="location__loco">
          <iframe 
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A31f961eb5ee50a3b54022e799a208a62b99273ab8ceef5e1060d679dbb2db026&amp;source=constructor" 
            width="1200" 
            height="524" 
            frameBorder="0"
            title="Location Map"
          ></iframe>
        </div>
      </div>
    </section>
  )
}

export default Location