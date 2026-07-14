// Navbar

const nav=document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

nav.classList.add("active");

}else{

nav.classList.remove("active");

}

});

// Yukarı Çık

const btn=document.createElement("div");

btn.className="top-btn";

btn.innerHTML="↑";

document.body.appendChild(btn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

btn.classList.add("show");

}else{

btn.classList.remove("show");

}

});

btn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Hero Zoom

const hero=document.querySelector(".hero-bg");

window.addEventListener("scroll",()=>{

hero.style.transform=`scale(1.1) translateY(${window.scrollY*.12}px)`;

});

// Kart Animasyonu

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1;

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".card").forEach(card=>{

card.style.opacity=0;

card.style.transform="translateY(60px)";

card.style.transition=".8s";

observer.observe(card);

});