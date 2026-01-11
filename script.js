/* =========================
   GO TO REGISTER PAGE
========================= */
function goToRegister() {
  window.location.href = "Register.html";
}

/* =========================
   LOGIN USER
========================= */
function loginUser() {
  // Save login status
  localStorage.setItem("isLoggedIn", "true");

  // Show success message
  const msg = document.getElementById("successMsg");
  if (msg) {
    msg.style.display = "block";
  }

  // Redirect to home page
  setTimeout(() => {
    window.location.href = "Index.html";
  }, 1500);
}

/* =========================
   CHECK LOGIN STATUS ON HOME PAGE
========================= */
window.onload = function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const registerBtn = document.getElementById("registerBtn");
  const userIcons = document.getElementById("userIcons");

  if (isLoggedIn === "true") {
    // Logged in
    if (registerBtn) registerBtn.style.display = "none";
    if (userIcons) userIcons.style.display = "flex";
  } else {
    // Not logged in (FIRST LOAD)
    if (registerBtn) registerBtn.style.display = "block";
    if (userIcons) userIcons.style.display = "none";
  }
};

/* =========================
   LOGOUT FUNCTION
========================= */
function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "Index.html";
}


function goToEnquiry() {
  window.location.href = "Enquiry.html";
}




const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  item.querySelector(".faq-question").addEventListener("click", () => {

    // Close other items
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // Toggle current item
    item.classList.toggle("active");
  });
});




// Filter Section

function toggleFilter() {
  const filterImage = document.getElementById("filterImage");
  const filterDropdown = document.getElementById("filterDropdown");

  if (filterDropdown.style.display === "block") {
    filterDropdown.style.display = "none";
    filterImage.style.display = "block";
  } else {
    filterDropdown.style.display = "block";
    filterImage.style.display = "none";
  }
}

