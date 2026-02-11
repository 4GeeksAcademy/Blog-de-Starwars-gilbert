import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export const Single = () => {
  const { type, id } = useParams();
  const [detalles, setDetalles] = useState(null);

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/${type}/${id}`)
      .then(res => res.json())
      .then(data => setDetalles(data.result.properties));
  }, [type, id]);

  if (!detalles) return <div className="container mt-5"><h1>Loading...</h1></div>;

  const imagenUrl = `https://starwars-visualguide.com/assets/img/${type === "people" ? "characters" : type}/${id}.jpg`;

  return (
    <div className="container mt-5">
      <div className="row d-flex align-items-center mb-5">
        <div className="col-md-6">
          <img 
            src={imagenUrl} 
            className="img-fluid rounded shadow" 
            onError={(e) => e.target.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg"}
          />
        </div>
        <div className="col-md-6 text-center">
          <h1 className="display-4">{detalles.name}</h1>
          <p className="lead">
            A long time ago in a galaxy far, far away... This is the story of {detalles.name}, a key part of the Star Wars universe.
          </p>
        </div>
      </div>

      <hr className="text-danger border-2" />

      <div className="row text-danger text-center mt-4">
        <div className="col">
          <strong>Name</strong>
          <p>{detalles.name}</p>
        </div>
        <div className="col">
          <strong>{type === "planets" ? "Climate" : "Birth Year"}</strong>
          <p>{detalles.climate || detalles.birth_year || "n/a"}</p>
        </div>
        <div className="col">
          <strong>{type === "planets" ? "Terrain" : "Gender"}</strong>
          <p>{detalles.terrain || detalles.gender || "n/a"}</p>
        </div>
        <div className="col">
          <strong>Height/Size</strong>
          <p>{detalles.height || detalles.diameter || "n/a"}</p>
        </div>
        <div className="col">
          <strong>Skin/Gravity</strong>
          <p>{detalles.skin_color || detalles.gravity || "n/a"}</p>
        </div>
        <div className="col">
          <strong>Eyes/Pop.</strong>
          <p>{detalles.eye_color || detalles.population || "n/a"}</p>
        </div>
      </div>
    </div>
  );
};