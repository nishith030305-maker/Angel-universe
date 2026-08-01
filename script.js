const loadingMessages = [

    "Searching billions of galaxies... 🌌",
    
    "Looking for the brightest star... ✨",
    
    "Finding the one who makes my universe complete... ❤️",
    
    "Angel Found. 💖"
    
    ];
    
    let i = 0;
    
    const text = document.getElementById("loadingText");
    
    const loading = document.getElementById("loadingScreen");
    
    function typeMessage(){
    
    if(i < loadingMessages.length){
    
    text.innerHTML = loadingMessages[i];
    
    i++;
    
    setTimeout(typeMessage,1500);
    
    }else{
    
    setTimeout(()=>{
    
    loading.style.display="none";
    
    },1200);
    
    }
    
    }
    
    typeMessage();
    
    document.getElementById("journeyBtn")
    
    .addEventListener("click",()=>{
    
    window.scrollTo({
    
    top:window.innerHeight,
    
    behavior:"smooth"
    
    });
    
    });
    function checkAnswer(correct){

const result=document.getElementById("quizResult");

if(correct){

result.innerHTML="🥹 Correct... You know our story perfectly ❤️";

}else{

result.innerHTML="😂 Wrong!! You owe Drashya a hug.";

}

}
const openLetterBtn = document.getElementById("openLetterBtn");
const letterContainer = document.getElementById("letterContainer");
openLetterBtn.addEventListener("click", () => {

    letterContainer.style.display = "flex";
    letterContainer.style.animation = "none";
    letterContainer.offsetHeight;
    letterContainer.style.animation = "letterOpen 0.8s ease forwards";

    // 💖 Floating Hearts
    for (let i = 0; i < 20; i++) {

        let heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";
        heart.style.left = (45 + Math.random() * 10) + "vw";
        heart.style.top = "60vh";
        heart.style.fontSize = "30px";
        heart.style.transition = "2s";
        heart.style.zIndex = "9999";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translate(${Math.random()*400-200}px,-500px)`;
            heart.style.opacity = "0";
        }, 100);

        setTimeout(() => heart.remove(), 2000);
    }

});

// Fade in sections

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

});
const petals=document.querySelector(".petals");

for(let i=0;i<25;i++){

let petal=document.createElement("div");

petal.classList.add("petal");

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=(5+Math.random()*6)+"s";

petal.style.fontSize=(15+Math.random()*15)+"px";

petal.style.animationDelay=Math.random()*5+"s";

petals.appendChild(petal);

}
const stars=document.querySelector(".stars");

for(let i=0;i<70;i++){

let star=document.createElement("div");

star.className="star";

star.innerHTML="✨";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.fontSize=(6+Math.random()*12)+"px";

star.style.animationDelay=Math.random()*2+"s";

stars.appendChild(star);

}