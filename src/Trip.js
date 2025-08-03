import React, { useState } from 'react'
import './Trip.css'

export default function Trip() {
  const [countries] = useState({
    iran: ["tehran", "shiraz", "esfahan"],
    america: ["california", "los angeles", "san francisco"],
    europe: ["london", "paris", "rome"]
  });

  const [selectedCountry, setSelectedCountry] = useState("");
  const countryList = Object.keys(countries);

  return (
    <div className="trip-page">
      <form className="trip-form">
        <h2>انتخاب مقصد سفر</h2>
        
        <select 
          value={selectedCountry} 
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          <option value="">انتخاب کشور</option>
          {countryList.map(country => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        <select disabled={!selectedCountry}>
          <option value="">انتخاب شهر</option>
          {selectedCountry && countries[selectedCountry].map(city => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </form>
    </div>
  );
}