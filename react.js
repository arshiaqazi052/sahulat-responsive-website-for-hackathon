
// GET HTML ELEMENTS
const providerGrid = document.getElementById("providerGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const emptyMessage = document.getElementById("emptyMessage");

const bookingModal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");
const bookingForm = document.getElementById("bookingForm");
const selectedProvider = document.getElementById("selectedProvider");
const bookingMessage = document.getElementById("bookingMessage");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let providers = [];
let selectedProviderData = null;
let activeCategory = "All";

// LOAD PROVIDERS FROM JSON
async function loadProviders() {
    try {
        const response = await fetch("providers.json");

        if (!response.ok) {
            throw new Error("Could not load providers.");
        }

        providers = await response.json();

        displayProviders(providers);

    } catch (error) {
        providerGrid.innerHTML =
            "<p class='loading'>Unable to load providers. Please run the project using Live Server.</p>";

        console.error(error);
    }
}

// DISPLAY PROVIDERS
function displayProviders(data) {
    providerGrid.innerHTML = "";

    emptyMessage.hidden = data.length !== 0;

    data.forEach(provider => {

        const card = document.createElement("article");
        card.className = "provider-card";

        const top = document.createElement("div");
        top.className = "provider-top";

        const avatar = document.createElement("div");
        avatar.className = "provider-avatar";
        avatar.textContent = "👨‍🔧";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = provider.name;

        const category = document.createElement("p");
        category.className = "category";
        category.textContent = provider.category;

        details.append(name, category);
        top.append(avatar, details);

        const info = document.createElement("div");
        info.className = "provider-info";

        const rating = document.createElement("p");
        rating.textContent = "⭐ " + provider.rating + " Rating";

        const location = document.createElement("p");
        location.textContent = "📍 " + provider.location;

        const experience = document.createElement("p");
        experience.textContent = "💼 " + provider.experience + " experience";

        info.append(rating, location, experience);

        const bottom = document.createElement("div");
        bottom.className = "provider-bottom";

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = "Rs. " + provider.price;

        const priceUnit = document.createElement("small");
        priceUnit.textContent = " / visit";
        price.append(priceUnit);

        const bookButton = document.createElement("button");
        bookButton.className = "book-btn";
        bookButton.textContent = "Book Now";

        bookButton.addEventListener("click", () => {
            openBooking(provider);
        });

        bottom.append(price, bookButton);
        card.append(top, info, bottom);

        providerGrid.appendChild(card);
    });
}

// FILTER AND SORT PROVIDERS
function filterProviders() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const sortValue = sortFilter.value;

    let filtered = providers.filter(provider => {

        const matchesSearch =
            provider.name.toLowerCase().includes(searchValue) ||
            provider.category.toLowerCase().includes(searchValue) ||
            provider.location.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            provider.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (sortValue === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (sortValue === "price") {
        filtered.sort((a, b) => a.price - b.price);
    }

    displayProviders(filtered);
}

// SEARCH EVENTS
searchBtn.addEventListener("click", filterProviders);

searchInput.addEventListener("input", filterProviders);

categoryFilter.addEventListener("change", () => {
    activeCategory = categoryFilter.value;
    filterProviders();
});

sortFilter.addEventListener("change", filterProviders);

// SERVICE CATEGORY BUTTONS
document.querySelectorAll(".service-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        categoryFilter.value = category;
        activeCategory = category;

        document.querySelectorAll(".service-card")
            .forEach(item => item.classList.remove("active"));

        card.classList.add("active");

        filterProviders();

        document.getElementById("providers")
            .scrollIntoView({ behavior: "smooth" });
    });
});

// OPEN BOOKING FORM
function openBooking(provider) {

    selectedProviderData = provider;

    selectedProvider.textContent =
        "Selected Provider: " + provider.name +
        " | " + provider.category;

    bookingMessage.textContent = "";

    bookingForm.reset();

    bookingModal.classList.add("show");
    bookingModal.setAttribute("aria-hidden", "false");
    document.getElementById("customerName").focus();
}

// CLOSE BOOKING FORM
function hideBooking() {

    bookingModal.classList.remove("show");
    bookingModal.setAttribute("aria-hidden", "true");
}

closeModal.addEventListener("click", hideBooking);

bookingModal.addEventListener("click", event => {
    if (event.target === bookingModal) {
        hideBooking();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideBooking();
    }
});

// DEMO BOOKING CONFIRMATION
bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!selectedProviderData) return;

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const date = document.getElementById("bookingDate").value;
    const address = document.getElementById("customerAddress").value;

    if (!name || !phone || !date || !address) {
        bookingMessage.textContent = "Please complete all fields.";
        return;
    }

    bookingMessage.textContent =
        "Thank you, " + name +
        "! Your demo booking request for " +
        selectedProviderData.name +
        " has been recorded on this page.";

    bookingForm.reset();
});

// MOBILE NAVIGATION
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// SET MINIMUM BOOKING DATE
document.getElementById("bookingDate").min =
    new Date().toISOString().split("T")[0];

// START WEBSITE
loadProviders();
