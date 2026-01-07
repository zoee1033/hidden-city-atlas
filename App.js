import { useState } from "react";
import "./App.css";
import places from "./data";

function App() {
  const [area, setArea] = useState("All");
  const [type, setType] = useState("All");

  const filteredPlaces = places.filter(place => {
    const areaMatch = area === "All" || place.area === area;
    const typeMatch = type === "All" || place.type === type;
    return areaMatch && typeMatch;
  });

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">
          <span className="logo-text">Hidden City Atlas</span>
        </div>
        <div className="search-wrapper">
          <input className="search-input" placeholder="Search hidden gems..." />
        </div>
        <button className="btn-primary">Add a Gem</button>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h3 className="sidebar-title">Filters</h3>

          <div className="filter-group">
            <label>Area</label>
            <select onChange={e => setArea(e.target.value)}>
              <option>All</option>
              <option>Koramangala</option>
              <option>Indiranagar</option>
              <option>Jayanagar</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Type</label>
            <select onChange={e => setType(e.target.value)}>
              <option>All</option>
              <option>Food and Cafés</option>
              <option>Nature and outdoors</option>
              <option>Culture and history</option>
              <option>Shopping and flea corners</option>
              <option>Work and study spots</option>
              <option>Art and aesthetic spots</option>
            </select>
          </div>
        </aside>

        <main className="main">
          <div className="card-grid">
            {filteredPlaces.map((place, index) => (
              <article
                className="place-card"
                key={index}
                onClick={() => alert(`You clicked on: ${place.title}`)}
              >
                <div className="card-thumb">
                  <img src={place.image} className="card-img" />
                </div>
                <h4 className="card-title">{place.title}</h4>
              </article>
            ))}
          </div>
        </main>

        <aside className="rightbar">
          <div className="map-card">
            <div className="map-header">Map</div>
            <div className="map-body">
              <div className="map-grid"></div>
              <div className="map-pin" style={{ top: "45%", left: "62%" }} title="Cafe Noir – UB City"></div>
              <div className="map-pin" style={{ top: "33%", left: "55%" }} title="Cubbon Park"></div>
            </div>
          </div>

          <div className="trail-card">
            <h3>Today’s Trail</h3>
            <ul className="trail-list">
              <li className="trail-item">☕ Cafe Noir – UB City</li>
              <li className="trail-item">🌿 Cubbon Park Walkway</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
