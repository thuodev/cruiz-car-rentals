/* ==========================================
   1. UI Element Selecting & Responsive Menu Toggle
   ========================================== */
let menu = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  menu.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

window.onscroll = () => {
  menu.classList.remove("bx-x");
  navbar.classList.remove("active");
};

/* ==========================================
   2. Data Array Storage Models (Simulation Fleet)
   ========================================== */
const carsData = [
  {
    year: 2018,
    title: "2018 Honda Civic Type R Touring",
    price: "$38,500",
    monthly: "$410",
    image: "assets/images/car1.jpg",
  },
  {
    year: 2021,
    title: "2021 Honda Civic EX/RS",
    price: "$24,500",
    monthly: "$285",
    image: "assets/images/car2.jpg",
  },
  {
    year: 2019,
    title: "2019 Honda Civic Sport Hatchback",
    price: "$22,800",
    monthly: "$260",
    image: "assets/images/car3.jpg",
  },
  {
    year: 2024,
    title: "2024 Honda Civic Type R",
    price: "$46,900",
    monthly: "$520",
    image: "assets/images/car4.jpg",
  },
  {
    year: 2021,
    title: "2021 Honda Civic Type R Limited Edition",
    price: "$51,200",
    monthly: "$615",
    image: "assets/images/car5.jpg",
  },
  {
    year: 2020,
    title: "Porsche 718 Cayman",
    price: "$115,000",
    monthly: "$1,250",
    image: "assets/images/car6.jpg",
  },
];

const reviewsData = [
  {
    name: "John Doe",
    image: "assets/images/rev1.jpg",
    stars: 4.5,
    text: "The booking process was simple and fast. The car was clean, well-maintained, and ready on time. Highly recommended!",
  },
  {
    name: "James Doe",
    image: "assets/images/rev2.jpg",
    stars: 4.5,
    text: "Great prices and excellent customer service. I'll definitely rent from them again for my next trip.",
  },
  {
    name: "Jane Doe",
    image: "assets/images/rev3.jpg",
    stars: 5,
    text: "Reliable vehicles and smooth pickup process. Everything was clear, with no hidden charges.",
  },
];

/* ==========================================
   3. Document Core Render Management Functions
   ========================================== */
function displayCars(cars) {
  const servicesContainer = document.getElementById("services-container");
  if (!servicesContainer) return;

  if (cars.length === 0) {
    servicesContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-style: italic; color: var(--text-color);">No matching vehicles found. Try searching another model!</p>`;
    return;
  }

  servicesContainer.innerHTML = cars
    .map(
      (car) => `
        <div class="box">
            <div class="box-img">
                <img src="${car.image}" alt="${car.title}">
            </div>
            <p>${car.year}</p>
            <h3>${car.title}</h3>
            <h2>${car.price} | ${car.monthly} <span>/month</span></h2>
            <a href="#" class="btn">Rent Now</a>
        </div>
    `,
    )
    .join("");
}
function displayReviews(reviews) {
  const reviewsContainer = document.getElementById("reviews-container");
  if (!reviewsContainer) return;

  reviewsContainer.innerHTML = reviews
    .map((rev) => {
      let starIcons = "";
      const fullStars = Math.floor(rev.stars);
      const hasHalf = rev.stars % 1 !== 0;

      for (let i = 0; i < fullStars; i++)
        starIcons += '<i class="bx bxs-star"></i>';
      if (hasHalf) starIcons += '<i class="bx bxs-star-half"></i>';

      return `
            <div class="box">
                <div class="rev-img">
                    <img src="${rev.image}" alt="${rev.name}">
                </div>
                <h2>${rev.name}</h2>
                <div class="stars">
                    ${starIcons}
                </div>
                <p>${rev.text}</p>
            </div>
        `;
    })
    .join("");
}
// Immediately render datasets into the DOM tree
displayCars(carsData);
displayReviews(reviewsData);

/* ==========================================
   4. Live Fleet Input Keyword Searching
   ========================================== */
const searchInput = document.getElementById("car-search");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = carsData.filter((car) =>
      car.title.toLowerCase().includes(query),
    );
    displayCars(filtered);
  });
}

/* ==========================================
   5. Form Interception & Date Constraint Validation
   ========================================== */
const bookingForm = document.querySelector(".form-container form");
const pickupDateInput = document.getElementById("pickup-date");
const returnDateInput = document.getElementById("return-date");

if (pickupDateInput && returnDateInput) {
  // Set baseline: cannot back-date pick-ups prior to current date
  const todayStr = new Date().toISOString().split("T")[0];
  pickupDateInput.min = todayStr;

  // Constrain return bounds strictly relative to chosen pick-up limits
  pickupDateInput.addEventListener("change", () => {
    returnDateInput.min = pickupDateInput.value;
    if (
      returnDateInput.value &&
      returnDateInput.value < pickupDateInput.value
    ) {
      returnDateInput.value = pickupDateInput.value;
    }
  });
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const locationVal = document.getElementById("search-location").value.trim();
    const pickupVal = pickupDateInput.value;
    const returnVal = returnDateInput.value;

    if (!locationVal || !pickupVal || !returnVal) {
      alert(
        "Please specify an valid location, pick-up baseline, and termination timestamp.",
      );
      return;
    }

    alert(
      `Success! Looking for active rentals across "${locationVal}" matching parameters: ${pickupVal} to ${returnVal}.`,
    );
    bookingForm.reset();
    // Reset minimum bounds safely back to today
    const freshToday = new Date().toISOString().split("T")[0];
    pickupDateInput.min = freshToday;
  });
}

/* ==========================================
   6. ScrollReveal Engine Initialization
   ========================================== */
const sr = ScrollReveal({
  distance: "60px",
  duration: 2500,
  delay: 400,
  reset: true,
});

sr.reveal(".text", { delay: 200, origin: "top" });
sr.reveal(".form-container form", { delay: 800, origin: "left" });
sr.reveal(".heading", { delay: 600, origin: "top" });
sr.reveal(".ride-container .box", { delay: 800, origin: "top" });
sr.reveal(".services-container .box", { delay: 800, origin: "top" });
sr.reveal(".about-container .box", { delay: 800, origin: "top" });
sr.reveal(".reviews-container", { delay: 800, origin: "top" });
sr.reveal(".newsletter .box", { delay: 800, origin: "bottom" });
