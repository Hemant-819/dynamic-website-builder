let button = document.querySelector(".btn");
let cardcontainer = document.querySelector(".cards");

button.addEventListener("click", () => {
  let image = prompt("enter the link of thumbnail");
  let title = prompt("enter title");
  let cname = prompt("enter channel name");
  let views = prompt("enter views count");
  let date = prompt("enter date");
  let duration = prompt("enter duration");

  let newcard = document.createElement("div");
  newcard.classList.add("card");

  newcard.innerHTML = 

        `<div class="thumb-wrap">
          <img src="${image}" alt="" class="thumb">
          <div class="duration">${duration}</div>
        </div>
        <div class="text">
          <h3 class="title">${title}</h3>
          <div class="info">${cname} • ${views} views • ${date}</div>
          
        </div>
   </div>`;

   cardcontainer.appendChild(newcard)
});
