// Mobile Menu Toggle
function toggleMenu(){
    document.getElementById("menu").classList.toggle("active");
}

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields!");
        e.preventDefault();
    } else {
        alert("Form submitted successfully!");
    }
});