// Fetch API → a modern way in JavaScript to get or post data
//             between browser and server.

// Frontend  <-     fetch API    ->  Server / Backend / Database

// GET   POST
// returns Promise
// use .then() .catch or async/await
// convert response (e.g., .json())

async function fetchAPI() {
  try {
    let response = await fetch("https://fakestoreapi.com/products/20");
    let data = await response.json();
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

fetchAPI();
