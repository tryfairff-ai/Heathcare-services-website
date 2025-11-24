// Toggle mobile menu (if planning for responsive)
const navLinks = document.querySelectorAll(".nav__links a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    console.log(`Navigating to ${link.textContent}`);
    // You can add scroll or smooth navigation logic here
  });
});

// Booking form validation (basic)
const bookForm = document.querySelector(".header__form form");

bookForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop form from refreshing the page

  const inputs = bookForm.querySelectorAll("input");
  let filled = true;

  inputs.forEach(input => {
    if (input.value.trim() === "") {
      filled = false;
      input.style.border = "1px solid red";
    } else {
      input.style.border = "1px solid green";
    }
  });

  if (!filled) {
    alert("Please fill out all fields before booking!");
    return;
  }

  // Simulate success
  alert("Appointment booked successfully!");
  bookForm.reset();
  inputs.forEach(input => input.style.border = "1px solid #ccc");
});

// Doctor slider buttons (basic switching simulation)
const doctorCards = document.querySelectorAll(".doctors__card");
let currentDoctor = 0;

const leftBtn = document.querySelector(".ri-arrow-left-line");
const rightBtn = document.querySelector(".ri-arrow-right-line");

function showDoctor(index) {
  doctorCards.forEach((card, i) => {
    card.style.display = i === index ? "block" : "none";
  });
}

// Initial display
if (doctorCards.length > 0) {
  showDoctor(currentDoctor);

  leftBtn.addEventListener("click", () => {
    currentDoctor = (currentDoctor - 1 + doctorCards.length) % doctorCards.length;
    showDoctor(currentDoctor);
  });

  rightBtn.addEventListener("click", () => {
    currentDoctor = (currentDoctor + 1) % doctorCards.length;
    showDoctor(currentDoctor);
  });
}
