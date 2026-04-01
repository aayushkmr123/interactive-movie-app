
const loggedinuser=JSON.parse(localStorage.getItem("loggedinuser"));

const authbtn=document.getElementById("auth-btn");
console.log(loggedinuser);
if(loggedinuser){
    authbtn.innerHTML=`
         <span class="user-name1"> Welcome ${loggedinuser.name} </h5></span>
         <button class="user-logout" onClick="logout()">logout</button>
         `;
}
function logout(){
    localStorage.removeItem("loggedinuser");
    location.reload();
}


let allmovies=[];
const moviecontainer=document.getElementById("movie-container");

async function getmoviedata(){
    try{
        const response=await fetch("http://localhost:3000/movies");
        allmovies=await response.json();
        displayMovies(allmovies);
    }catch(err){
        console.log(err)
    }
}

async function handlecart(movie){
    let response = await fetch("http://localhost:3000/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify( movie )
        });
        alert("movie added to cart");
}
async function handlecart2(movie){
    let response2 = await fetch("http://localhost:3000/favourites", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify( movie )
        });
        alert("movie added to favorite");
}


function displayMovies(movies=allmovies){
    moviecontainer.innerHTML="";
    movies.forEach(movie=>{
        const card=document.createElement("div")
        card.className="movie-card";
        card.innerHTML=`
        <div class="movie-poster">
        <img src="${movie.poster}" class="movie-poster-img"/>
        </div>
        <div class="movie-info">
        <div class="movie-title">${movie.title}</div>
        <div class="movie-year">${movie.year}</div>
        <div class="movie-genre">${movie.Category}</div>
        <div class="movie-rating">⭐${movie.rating}</div>

        <div class="movie-btn">
          <button class="btn-cart nav-btn-1"  > Cart</button>
          <button class="btn-favorite nav-btn-1">❤️favourite</button>
          </div>
        </div>
        
    
        `

     let favbtn=card.querySelector(".btn-favorite");
     favbtn.addEventListener("click",()=>{
        handlecart2(movie);
    })

    let cartbtn=card.querySelector(".btn-cart");
    cartbtn.addEventListener("click",()=>{
        handlecart(movie);
    })



    moviecontainer.appendChild(card);

    })

}





getmoviedata()


