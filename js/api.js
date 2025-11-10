// RestCountries API Fetch Function
async function getCountryData(name) {
  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`);
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}
