// const searchBtn = document.querySelector("#searchBtn");

// searchBtn.addEventListener("click", async () => {
//   const searchInput = document.querySelector("#movieInput").value;
//   const response = await fetch(
//     `https://www.omdbapi.com/?i=tt3896198&apikey=db7adcd3&s=${searchInput}`,
//   );
//   const data = await response.json();

//   if (!data.Search) return;

//   const { Title, Year, Rated, Released, Runtime, Genre } = data.Search[0];
//   const movieName = document.createElement("h1");
//   const movieYear = document.createElement("p");
//   const movieRated = document.createElement("p");
//   const movieReleased = document.createElement("p");
//   const movieRuntime = document.createElement("p");
//   const movieGenre = document.createElement("p");

//   movieName.textContent = `${Title} ,${Year} ,${Rated} ,${Released} ,${Runtime} ,${Genre}`;

//   document.querySelector("#movieContainer").appendChild(movieName);
//   document.querySelector("#movieContainer").appendChild(movieYear);
//   document.querySelector("#movieContainer").appendChild(movieRated);
//   document.querySelector("#movieContainer").appendChild(movieReleased);
//   document.querySelector("#movieContainer").appendChild(movieRuntime);
//   document.querySelector("#movieContainer").appendChild(movieGenre);
// });

const searchBtn = document.querySelector("#searchBtn");

searchBtn.addEventListener("click", async () => {

  const searchInput = document.querySelector("#movieInput").value;

  const response = await fetch(
    `https://www.omdbapi.com/?apikey=db7adcd3&s=${searchInput}`
  );

  const data = await response.json();

  if (!data.Search) return;

  const imdbID = data.Search[0].imdbID;

  const response2 = await fetch(
    `https://www.omdbapi.com/?apikey=db7adcd3&i=${imdbID}`
  );

  const movieData = await response2.json();

  const { Title, Year, Rated, Released, Runtime, Genre, Poster } = movieData;

  const container = document.querySelector("#movieContainer");

  container.innerHTML = `
  <div class="movieCard">

    <img src="${Poster}" class="moviePoster">

    <div class="movieInfo">

      <h2 class="movieTitle">${Title}</h2>

      <p><b>Year:</b> ${Year}</p>
      <p><b>Rated:</b> ${Rated}</p>
      <p><b>Released:</b> ${Released}</p>
      <p><b>Runtime:</b> ${Runtime}</p>
      <p><b>Genre:</b> ${Genre}</p>

    </div>

  </div>
  `;

});