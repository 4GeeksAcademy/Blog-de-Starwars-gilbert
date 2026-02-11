import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Context } from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
  const { store, dispatch } = useContext(Context);

  return (
    <nav className="navbar navbar-light bg-light px-5 mb-4 sticky-top border-bottom shadow-sm">
      <Link to="/">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg" width="80" alt="Star Wars Logo" />
      </Link>
      <div className="dropdown">
        <button className="btn btn-primary dropdown-toggle" type="button" data-bs-toggle="dropdown">
          Favorites <span className="badge bg-secondary ms-1">{store.favorites.length}</span>
        </button>
        <ul className="dropdown-menu dropdown-menu-end shadow">
          {store.favorites.length === 0 ? (
            <li className="px-3 py-2 text-muted">Empty</li>
          ) : (
            store.favorites.map((f, i) => (
              <li key={i} className="dropdown-item d-flex justify-content-between align-items-center">
                <span>{f.name}</span>
                <i 
                  className="fas fa-trash text-danger ms-3" 
                  style={{cursor: "pointer"}} 
                  onClick={() => dispatch({ type: "toggle_fav", payload: f })}
                ></i>
              </li>
            ))
          )}
        </ul>
      </div>
    </nav>
  );
};