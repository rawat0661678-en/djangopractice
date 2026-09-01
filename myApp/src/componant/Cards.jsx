import React from "react";
import "./Card.css";

function Cards(props) {
  return (
    <div >
      <div className="card" >
        <img src={props.img} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title"> {props.title}</h5>
          <p>Rs :- M.R.P.: {props.mrpnew} <del>₹ {props.mrpold}</del> {props.prise}</p>
          <a href="/" className="btn btn-primary">
            Add To Cart
          </a>
        </div>
      </div>
    </div>
  );
}

export default Cards;
