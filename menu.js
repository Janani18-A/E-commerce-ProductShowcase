
let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
  
  
  const orderButtons = document.querySelectorAll(".buttonorder");




orderButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        cartCount++;
       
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
const menuContainers = document.querySelectorAll('.menu-flex');

menuContainers.forEach(container => {
  const menu = container.querySelector('.menu-main');
  const leftBtn = container.querySelector('.left-arrow ');
  const rightBtn = container.querySelector('.right-arrow');

  leftBtn.addEventListener('click', () => {
    menu.scrollBy({ left: -300, behavior: 'smooth' });
  });

  rightBtn.addEventListener('click', () => {
    menu.scrollBy({ left: 300, behavior: 'smooth' });
  });
});

const randompara=document.getElementsByClassName("randompara");
for (let i=0;i<randompara.length;i++){
let numbers=Math.floor(Math.random()*400+90);
randompara[i].textContent="Rs."+numbers;
}

document.querySelectorAll('.menuveg').forEach(card => {
    const nameP = card.querySelector('p');
    if(nameP) nameP.classList.add('food-name');

    const priceP = card.querySelector('.randompara'); 
    if(priceP) priceP.classList.add('food-price');
});
document.addEventListener("DOMContentLoaded", () => {
    const orderButtons = document.querySelectorAll(".buttonorder");
    const modal = document.getElementById("order-modal");
    const closeBtn = document.querySelector(".close");
    const orderItemsContainer = document.getElementById("order-items");
    const confirmBtn = document.getElementById("confirm-order");

    let orders = [];

    orderButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".menuveg");
            const name = card.querySelectorAll("p")[0].innerText; 
            const priceText = card.querySelector(".randompara").innerText; 
            const img = card.querySelector("img").src;

              const numeric = priceText.replace(/[^0-9]/g, '');
            const price = numeric ? parseInt(numeric, 10) : 0;
          
     

            // Add to orders
            const foodItem = { name, price, img };
            orders.push(foodItem);
            localStorage.setItem("orders", JSON.stringify(orders));
            

            
            // Show modal
            showOrderModal();
        });
    });

    function showOrderModal() {
        orderItemsContainer.innerHTML = "";

        orders.forEach(item => {
            const div = document.createElement("div");
            div.className = "order-item";
            div.innerHTML = `
                <img src="${item.img}" alt="${item.name}" width="50">
                <p>${item.name}</p>
                <p>${item.price}</p>
            `;

            orderItemsContainer.appendChild(div);
        });

        modal.style.display = "block";
    }

    // Close modal
    closeBtn.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", e => { 
        if (e.target === modal) modal.style.display = "none"; 
    });

    // Confirm order
    confirmBtn.addEventListener("click", () => {
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
            const totalPrice = orders.reduce((sum, item) => sum + item.price, 0);

        alert(`Order confirmed! Payment method: ${paymentMethod} \nTotal Price: ₹${totalPrice}`);
        modal.style.display = "none";
        orders = [];
        localStorage.removeItem("orders");
    });
});




