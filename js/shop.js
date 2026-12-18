// The mystery item is always in the cart.
function updateCart() {
    const toaster = document.getElementById("toaster");
    const count = document.getElementById("cartCount");
    const total = document.getElementById("total");

    if (sessionStorage.getItem("toaster") == "yes") {
        count.innerText = 2;
        if (toaster) {
            toaster.style.display = "flex";
            total.innerText = "14.99";
        }
    } else {
        count.innerText = 1;
        if (toaster) {
            toaster.style.display = "none";
            total.innerText = "0.00";
        }
    }
}

function addToCart() {
    sessionStorage.setItem("toaster", "yes");
    window.location.href = "cart.html";
}

function removeToaster() {
    sessionStorage.removeItem("toaster");
    updateCart();
}

updateCart();

// Also update the count when the browser goes back.
window.onpageshow = updateCart;
