const planets = [
  {name:"Mercury", img:"https://science.nasa.gov/wp-content/uploads/2023/05/mercury-1.jpg"},
  {name:"Venus", img:"https://science.nasa.gov/wp-content/uploads/2023/05/venus-1.jpg"},
  {name:"Earth", img:"https://science.nasa.gov/wp-content/uploads/2023/05/earth-1.jpg"},
  {name:"Mars", img:"https://science.nasa.gov/wp-content/uploads/2023/05/mars-1.jpg"},
  {name:"Jupiter", img:"https://science.nasa.gov/wp-content/uploads/2023/05/jupiter-1.jpg"}
];

const slider = document.getElementById("planetSlider");

planets.forEach(p=>{
  slider.innerHTML += `
    <div class="planet">
      <img src="${p.img}">
      <h6>${p.name}</h6>
    </div>
  `;
});