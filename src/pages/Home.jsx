import React, { useEffect, useContext } from "react";
import { Context } from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";

export const Home = () => {
  const { store, dispatch } = useContext(Context);

  useEffect(() => {
    const tipos = ["people", "planets", "vehicles"];
    tipos.forEach(tipo => {
      fetch(`https://www.swapi.tech/api/${tipo}`)
        .then(res => res.json())
        .then(data => dispatch({ 
          type: "set_data", 
          payload: { type: tipo, data: data.results } 
        }));
    });
  }, []);

  const Seccion = ({ titulo, lista, tipo }) => (
    <div className="my-4">
      <h2 className="text-danger">{titulo}</h2>
      <div className="d-flex overflow-auto py-2">
        {lista.map(item => (
          <div key={item.uid} className="card m-2" style={{ minWidth: "18rem" }}>
            <img 
              src={`https://starwars-visualguide.com/assets/img/${tipo === "people" ? "characters" : tipo}/${item.uid}.jpg`} 
              className="card-img-top"
              onError={(e) => e.target.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg"}
            />
            <div className="card-body">
              <h5 className="card-title">{item.name}</h5>
              <div className="d-flex justify-content-between mt-3">
                <Link to={`/single/${tipo}/${item.uid}`} className="btn btn-outline-primary">Learn more!</Link>
                <button className="btn btn-outline-warning" onClick={() => dispatch({ type: "toggle_fav", payload: item })}>
                  <i className={store.favorites.find(f => f.name === item.name) ? "fas fa-heart" : "far fa-heart"}></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="container">
      <Seccion titulo="Characters" lista={store.people} tipo="people" />
      <Seccion titulo="Planets" lista={store.planets} tipo="planets" />
      <Seccion titulo="Vehicles" lista={store.vehicles} tipo="vehicles" />
    </div>
  );
};