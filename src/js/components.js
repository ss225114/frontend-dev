export function initSlider(selector) {
  const slider = document.querySelector(selector);
  const slides = slider.querySelectorAll(".slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (!slides.length) return;

  let current = 0;
  let auto;

  function showSlide(index) {
    slides.forEach((s) => s.classList.remove("active"));

    slides[index].classList.add("active");

    current = index;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((current - 1 + slides.length) % slides.length);
  }

  nextBtn.onclick = nextSlide;
  prevBtn.onclick = prevSlide;

  function startAuto() {
    auto = setInterval(nextSlide, 4000);
  }

  function stopAuto() {
    clearInterval(auto);
  }

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  startAuto();
}

export function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {

      /* Remove active from all buttons */
      buttons.forEach(b => b.classList.remove("active-tab"));

      /* Add active to clicked button */
      btn.classList.add("active-tab");

      /* Hide all content */
      contents.forEach(c => c.classList.add("hidden"));

      /* Show selected content */
      document
        .getElementById(btn.dataset.tab)
        .classList.remove("hidden");
    });
  });
}

export function initAccordion() {
  document.querySelectorAll(".accordion-header").forEach((h) => {
    h.onclick = () => h.parentElement.classList.toggle("active");
  });
}

export function initSearchTabs() {
  const tabs = document.querySelectorAll(".search-tab");
  const body = document.getElementById("searchFields");

  if (!tabs.length || !body) return;

  const templates = {
    Tours: `
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3 bg-white border border-gray-200 rounded-2xl p-3">
        <div class="field">
          <p class="label">Destination</p>
          <select class="input"><option>New York, USA</option><option>Bali</option></select>
        </div>

        <div class="field">
          <p class="label">Check In</p>
          <input type="date" class="input">
        </div>

        <div class="field">
          <p class="label">Check Out</p>
          <input type="date" class="input">
        </div>

        <div class="field">
          <p class="label">Guests</p>
          <select class="input"><option>2 Adults</option></select>
        </div>

        <div class="flex items-center justify-center">
          <button type="submit"
              class="w-full md:w-auto px-8 h-14 rounded-full bg-black text-white text-sm font-semibold hover:scale-105 transition">Search</button>
        </div>
      </div>
    `,

    Hotels: `
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3 bg-white border border-gray-200 rounded-2xl p-3">
        <div class="field">
          <p class="label">City / Hotel</p>
          <input type="text" placeholder="Search hotel" class="input">
        </div>

        <div class="field">
          <p class="label">Check In</p>
          <input type="date" class="input">
        </div>

        <div class="field">
          <p class="label">Check Out</p>
          <input type="date" class="input">
        </div>

        <div class="field">
          <p class="label">Rooms</p>
          <select class="input"><option>1 Room</option><option>2 Rooms</option></select>
        </div>

        <div class="flex items-center justify-center">
          <button type="submit"
              class="w-full md:w-auto px-8 h-14 rounded-full bg-black text-white text-sm font-semibold hover:scale-105 transition">Find Hotel</button>
        </div>
      </div>
    `,

    Tickets: `
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3 bg-white border border-gray-200 rounded-2xl p-3">
        <div class="field">
          <p class="label">From</p>
          <input type="text" placeholder="Kolkata" class="input">
        </div>

        <div class="field">
          <p class="label">To</p>
          <input type="text" placeholder="Delhi" class="input">
        </div>

        <div class="field">
          <p class="label">Date</p>
          <input type="date" class="input">
        </div>

        <div class="field">
          <p class="label">Class</p>
          <select class="input"><option>Economy</option><option>Business</option></select>
        </div>

        <div class="flex items-center justify-center">
          <button type="submit"
              class="w-full md:w-auto px-8 h-14 rounded-full bg-black text-white text-sm font-semibold hover:scale-105 transition">Book Ticket</button>
        </div>
      </div>
    `,

    Activities: `
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3 bg-white border border-gray-200 rounded-2xl p-3">
        <div class="field">
          <p class="label">Location</p>
          <input type="text" class="input" placeholder="Dubai">
        </div>

        <div class="field">
          <p class="label">Date</p>
          <input type="date" class="input">
        </div>

        <div class="field">
          <p class="label">Category</p>
          <select class="input"><option>Adventure</option><option>Relax</option></select>
        </div>

        <div class="field">
          <p class="label">People</p>
          <select class="input"><option>2 People</option></select>
        </div>

        <div class="flex items-center justify-center">
          <button type="submit"
              class="w-full md:w-auto px-8 h-14 rounded-full bg-black text-white text-sm font-semibold hover:scale-105 transition">Explore</button>
        </div>
      </div>
    `,
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("bg-black", "text-white");
        t.classList.add("text-gray-500");
      });

      tab.classList.add("bg-black", "text-white");
      tab.classList.remove("text-gray-500");

      body.innerHTML = templates[tab.dataset.type];
    });
  });
}
