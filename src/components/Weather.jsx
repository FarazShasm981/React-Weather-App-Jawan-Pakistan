import axios from "axios";
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import humidity from "./images/humidity.png";
import wind from "./images/wind2.png";
import "./Weather.css";
import Loader from "./Loader";
import "bootstrap/dist/css/bootstrap.min.css";

const Weather = () => {
  let [city, setCity] = useState("");
  let [wDetails, setWDetails] = useState();
  let [isLoading, setIsLoading] = useState(false);
  console.log(city);

  let getData = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      await axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d0dfa8f4567692f12c98df1d2722fe69&units=metric`,
        )
        .then((data) => {
          console.log(data);
          if (data.data.cod == "404") {
            setWDetails(undefined);
          } else {
            setWDetails(data);
          }
        });
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
    setCity("");
  };

  return (
    <>
      <div className="card-container">
        {isLoading && (
                <div className="loader">
                  <Loader />
                </div>
              )}
        <form onSubmit={getData} className="search">
          <input
            value={city}
            type="text"
            placeholder="Enter City Name"
            id="inputField"
            spellCheck="false"
            onChange={(e) => setCity(e.target.value)}
          />
          <button style={{ fontSize: "20px", color: "#006efe" }}>
            <FaSearch />
          </button>
        </form>
        {wDetails !== undefined ? (
          <>
            <div className="weather" id="details">
              
              <img
                src={`https://openweathermap.org/img/wn/${wDetails.data.weather[0].icon}@4x.png`}
                alt=""
                className="weather-icon"
                id="Icon"
              />
              <h1 className="temp">{Math.round(wDetails.data.main.temp)}°c</h1>
              <h2 className="city">{wDetails.data.name}</h2>
              <h3 className="city">{wDetails.data.weather[0].description}</h3>
              <div className="details">
                <div className="col1">
                  <img src={humidity} alt="" />
                  <div>
                    <p className="humidity">{wDetails.data.main.humidity}%</p>
                    <p>Humidity</p>
                  </div>
                </div>
                <div className="col1">
                  <img src={wind} alt="" />
                  <div>
                    <p className="wind">{wDetails.data.wind.speed} km/h</p>
                    <p>Wind Speed</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <h1 className="temp">No Data Found</h1>
        )}
      </div>
    </>
  );
};

export default Weather;
