import React from 'react'

function Carousel() {
  return (
    <div className="carouselhead">
        <div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active" data-bs-interval="1000 ">
      <img src="https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/370050293/original/5eed8f62eea492160f056cc086dd625c7a54f072/design-a-professional-banner-for-your-shopify-store-website.png" className="d-block w-100 h-50" alt="..."/>
    </div>
    <div className="carousel-item" data-bs-interval="2000">
      <img src="https://thumbs.dreamstime.com/b/e-commerce-banner-design-shopping-bags-boxes-online-retail-modern-features-floating-perfect-advertising-delivery-394998903.jpg" className="d-block w-100 h-50" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="https://img.magnific.com/free-vector/gradient-shopping-discount-horizontal-sale-banner_23-2150321996.jpg?semt=ais_hybrid&w=740&q=80" className="d-block w-100 h-50" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>
  )
}

export default Carousel