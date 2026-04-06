// ===== DATA MOVIES =====
const movies = [
{
title:"Avengers",
year:2019,
genre:["Hành động","Viễn tưởng"],
poster:"images/movie1.jpg"
},

{
title:"Batman",
year:2022,
genre:["Hành động","Tội phạm"],
poster:"images/movie2.jpg"
},

{
title:"Spiderman",
year:2021,
genre:["Hành động","Viễn tưởng"],
poster:"images/movie3.jpg"
},

{
title:"Joker",
year:2020,
genre:["Tội phạm","Tâm lý"],
poster:"images/movie4.jpg"
},

{
title:"Titanic",
year:1997,
genre:["Tình cảm"],
poster:"images/movie1.jpg"
}

];

const movieList = document.querySelector(".movie-list");
const genreFilter = document.getElementById("genreFilter");
const searchInput = document.getElementById("searchInput");

let selectedGenres = [];
let searchText = "";

/* =============================
HIỂN THỊ MOVIES
============================= */
const movies = [
{
title:"Avengers",
year:2019,
genre:["Hành động"],
poster:"images/movie1.jpg",
desc:"Biệt đội siêu anh hùng cứu thế giới",
director:"Marvel",
actor:"Iron Man, Thor"
},
{
title:"Batman",
year:2022,
genre:["Hành động"],
poster:"images/movie2.jpg",
desc:"Hiệp sĩ bóng đêm Gotham",
director:"Matt Reeves",
actor:"Robert Pattinson"
},
{
title:"Joker",
year:2020,
genre:["Tâm lý"],
poster:"images/movie3.jpg",
desc:"Câu chuyện phản diện Joker",
director:"Todd Phillips",
actor:"Joaquin Phoenix"
}
];
/* =============================
TẠO CHECKBOX GENRE
============================= */
function renderGenres(){

const genres = [...new Set(
movies.flatMap(movie=>movie.genre)
)];

genres.forEach(g=>{

const label = document.createElement("label");

label.innerHTML=`
<input type="checkbox" value="${g}">
${g}
`;

genreFilter.appendChild(label);

});

}

/* =============================
FILTER LOGIC
============================= */
function filterMovies(){

let filtered = movies;

// filter genre
if(selectedGenres.length > 0){
filtered = filtered.filter(movie =>
movie.genre.some(g=>selectedGenres.includes(g))
);
}

// search
if(searchText){
filtered = filtered.filter(movie =>
movie.title.toLowerCase()
.includes(searchText.toLowerCase())
);
}

renderMovies(filtered);

}

/* =============================
GENRE EVENT
============================= */
genreFilter.addEventListener("change", e=>{

const value = e.target.value;

if(e.target.checked){
selectedGenres.push(value);
}else{
selectedGenres =
selectedGenres.filter(g=>g !== value);
}

filterMovies();

});


/* =============================
DEBOUNCE SEARCH
============================= */
function debounce(func, delay){
let timeout;

return function(){
clearTimeout(timeout);
timeout = setTimeout(func, delay);
}
}

searchInput.addEventListener("input",
debounce(function(){

searchText = searchInput.value;
filterMovies();

},400)
);

/* =============================
DARK MODE (BÀI 1)
============================= */
const toggle = document.getElementById("darkMode");

/* load khi refresh */
if(localStorage.getItem("darkMode") === "on"){
document.body.classList.add("dark");
toggle.checked = true;
}

toggle.addEventListener("change",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("darkMode","on");
}else{
localStorage.setItem("darkMode","off");
}

});

/* =============================
INIT
============================= */
// ================= MODAL =================
const modal = document.getElementById("movieModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalDesc = document.getElementById("modalDesc");
const modalDirector = document.getElementById("modalDirector");
const modalActor = document.getElementById("modalActor");

const closeBtn = document.querySelector(".close");

function openModal(movie){

modal.style.display = "flex";

modalImg.src = movie.poster;
modalTitle.textContent = movie.title;
modalYear.textContent = "Năm: " + movie.year;
modalDesc.textContent = movie.desc;
modalDirector.textContent = "Đạo diễn: " + movie.director;
modalActor.textContent = "Diễn viên: " + movie.actor;

}

closeBtn.onclick = function(){
modal.style.display = "none";
};
renderGenres();
function renderMovies(list){

movieList.innerHTML="";

list.forEach(movie=>{

const card = document.createElement("div");
card.className="card";

card.innerHTML=`
<img src="${movie.poster}">
<div class="card-body">
<h4>${movie.title}</h4>
<p>${movie.year}</p>
</div>
`;

card.addEventListener("click",()=>{
openModal(movie);
});
card.addEventListener("click", function(){
openModal(movie);
});
movieList.appendChild(card);

});
}