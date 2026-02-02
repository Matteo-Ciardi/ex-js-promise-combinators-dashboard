async function getDashboardData(query) {

    const promises = [
        fetch(`http://localhost:3333/destinations?search=${query}`),
        fetch(`http://localhost:3333/weathers?search=${query}`),
        fetch(`http://localhost:3333/airports?search=${query}`)
    ];

    const [cityRes, weatherRes, airportRes] = await Promise.all(promises);

    const cityInfo = await cityRes.json();
    const city = cityInfo[0];

    const cityWeather = await weatherRes.json();
    const weather = cityWeather[0];

    const cityAirport = await airportRes.json();
    const airport = cityAirport[0];

    const data = {
        city: city.name,
        country: city.country,
        temperature: weather.temperature,
        weather: weather.weather_description,
        airport: airport.name
    }

    console.log(
        `${data.city} is in ${data.country}.
        Today there are ${data.temperature} degrees and the weather is ${data.weather}.
        The main airport is ${data.airport}`
    );

    return data;
}


(async () => {
    const cityInfo = await getDashboardData('london');
    console.log(cityInfo);
})();
