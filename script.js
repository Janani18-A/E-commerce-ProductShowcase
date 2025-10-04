let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
  
  const cartIcon = document.querySelector("#cart-icon");
  const orderButtons = document.querySelectorAll("#buttonorder");




orderButtons.forEach(btn => {

   

    btn.addEventListener("click", () => {
        cartCount++;
        cartIcon.textContent = cartCount;
      localStorage.setItem("cartCount", cartCount);
        // Show toast notification
        showToast("Item added to cart!");
 
        
    });
   
});

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = "toast show";

    setTimeout(() => {
        toast.className = "toast";
    }, 2000);
}

document.getElementById("menu-link").addEventListener("click", () => {
    window.open("menu.html", "_blank");
});

/*
function Signin(){
     window.open("signin.html", "_blank");
}

function Contact(){
 window.location.href="#contacts"; 
}*/
const maincont=document.getElementById("scrollcontainer");


document.querySelector(".left-arrow").addEventListener("click",()=>{
    scrollcontainer.scrollBy({
        left:-300,behavior:"smooth"
    });
});




document.querySelector(".right-arrow").addEventListener("click",()=>{
    scrollcontainer.scrollBy({
        left:300,behavior:"smooth"
    });
});


//GEOLOCATION API

const places = document.querySelectorAll(".imageplace");

places.forEach(place => {
  place.addEventListener("click", () => {
    
    const locationPara = Array.from(place.querySelectorAll("p"))
                              .find(p => p.textContent.includes("Location:"));
    if (locationPara) {
      
      const query = locationPara.textContent.replace("Location:", "").trim();

      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      window.open(url, "_blank"); 
    }
  });
});

//offer timer
function updateClock(){


    const now=new Date();

    let hours=now.getHours();
   
    hours=hours%12 ||12;
    hours=hours.toString().padStart(2,0);
    const minutes=now.getMinutes().toString().padStart(2,0);
    const seconds=now.getSeconds().toString().padStart(2,0);
    const timeString=`${hours}:${minutes}:${seconds}`;
    document.getElementById("timer").textContent= timeString;
}
updateClock();
setInterval(updateClock,1000);