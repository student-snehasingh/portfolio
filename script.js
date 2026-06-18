const roles = [
  "Python Developer 💻",
  "MERN Stack Developer 🚀",
  "Data Analytics Enthusiast 📊",
  "BCA (Data Science) Student 🎓"
];

let roleIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeEffect() {

  if(charIndex < roles[roleIndex].length){

    typingElement.textContent += roles[roleIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect,100);

  }

  else{

    setTimeout(eraseEffect,1500);

  }

}

function eraseEffect(){

  if(charIndex > 0){

    typingElement.textContent =
    roles[roleIndex].substring(0,charIndex-1);

    charIndex--;

    setTimeout(eraseEffect,50);

  }

  else{

    roleIndex++;

    if(roleIndex >= roles.length){
      roleIndex = 0;
    }

    setTimeout(typeEffect,300);

  }

}

document.addEventListener("DOMContentLoaded",function(){

  if(roles.length){
    setTimeout(typeEffect,500);
  }

});


const cards = document.querySelectorAll(
".card,.project-card,.skill-card"
);

window.addEventListener("scroll",()=>{

  cards.forEach(card=>{

    const cardTop =
    card.getBoundingClientRect().top;

    const windowHeight =
    window.innerHeight;

    if(cardTop < windowHeight - 100){

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";

    }

  });

});

cards.forEach(card=>{

  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "all 0.8s ease";

});