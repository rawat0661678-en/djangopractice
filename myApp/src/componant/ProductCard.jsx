import React from "react";
import Cards from "./Cards";
import image1 from "../image/shop1.jfif";
import image2 from "../image/shop2.jfif";
import image3 from "../image/shop3.jfif";
import image4 from "../image/shop4.jfif";
import image5 from "../image/shop5.jfif";
import image6 from "../image/shop6.jfif";
import image7 from "../image/shop7.jfif";
import image8 from "../image/shop8.jfif";
import image9 from "../image/shop9.jfif";
import image10 from "../image/shop10.jfif";
import image11 from "../image/shop11.jfif";
import image12 from "../image/shop12.jfif";


function ProductCard() {
  return (
    <div>
      <div className="container-fluid">
        <div className="row cardbody">
          <h1 className="heading">Our Products</h1>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image1} title="T-Shirt" mrpnew='600' mrpold='800'/>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image2} title="T-Shirt" mrpnew='500' mrpold='600' />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image3} title="T-Shirt" mrpnew='300' mrpold='600' />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image4} title="T-Shirt" mrpnew='500' mrpold='600'/>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image5} title="Jeans" mrpnew='600' mrpold='900' />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image6} title="Jeans" mrpnew='500' mrpold='1000'/>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image7} title="shoes" mrpnew='1200' mrpold='2000'/>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image8} title="shoes" mrpnew='900' mrpold='1000'/>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image9} title="shoes" mrpnew='1000' mrpold='2000' />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image10} title="shoes" mrpnew='3000' mrpold='5000' />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image11} title="Watch" mrpnew='5000' mrpold='6000'/>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <Cards img={image12} title="Watch" mrpnew='5500' mrpold='9000'/>
          </div>
        </div>
      </div>
    </div> 
    
  );
}

export default ProductCard;
