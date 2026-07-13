
function addToCart() {
    if (confirm("Are you sure you want to add this item to your cart?")) {
        alert("Item added to cart!");
        // Add your cart logic here
    }
}


function showTime() {
  let now = new Date();

  let date = now.toDateString();
  let time = now.toLocaleTimeString();

  document.getElementById("time").innerHTML = date + "<br>" + time;
}

setInterval(showTime, 1000);
showTime();