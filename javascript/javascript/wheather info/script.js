/*//fetch sample json from api
fetch("https://jsonplaceholder.typicode.com/posts/")
  .then(response => response.json()) 
  .then(data => console.log("Fetched data: ",data))
  .catch(error => console.error('Error:', error));

fetch("https://jsonplaceholder.typicode.com/users/")
  .then(res => res.json())
  .then(users=>{
    let output="<h3>User List</h3><ul>";
    users.forEach(user=>{
        output+= `<li>${user.name} - ${user.email}</li>`;
    });
    output += "</ul>";
    //append result to page 
    document.body.innerHTML +=output;
  });
*/

    // Predefined city → coordinates
const cityCoords = {
  "bangalore": { lat: 12.97, lon: 77.59 },
  "delhi": { lat: 28.61, lon: 77.20 },
  "mumbai": { lat: 19.07, lon: 72.87 },
  "london": { lat: 51.51, lon: -0.13 },
  "new york": { lat: 40.71, lon: -74.01 }
};


// ...existing code...

document.getElementById("fetchBtn").addEventListener("click", () => {
  let city = document.getElementById("cityInput").value.toLowerCase();
  if (!citycoords[city]) { // Fix: check if city is NOT in list
    document.getElementById("weather").innerHTML = "city not in list!";
    return;
  }
  let coords = citycoords[city]; // Fix: use a different variable name
  let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`; // Fix: use backticks

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.current_weather) {
        document.getElementById("weather").innerHTML = `
        <h3>Weather in ${city}</h3>
        <p>Temperature: ${data.current_weather.temperature}°C</p>
        <p>Wind Speed: ${data.current_weather.windspeed} km/h</p>
        <p>time Code: ${data.current_weather.time}</p>
        `;
      } else {
        document.getElementById("weather").innerHTML = "no data available";
      }
    })
    .catch(err => {
      console.error('Error:', err); // Fix: use correct variable
      document.getElementById("weather").innerHTML = "Error fetching data";
    });
});
// ...existing code...