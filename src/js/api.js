const tours = [
  {
    title: "California Sunset/Twilight Boat Cruise",
    image:
      "./src/assets/tourcard1.jpg",
    price: "$48.25"
  },
  {
    title: "NYC: Food Tastings and Culture Tour",
    image:
      "./src/assets/tourcard2.jpg",
    price: "$17.32"
  },
  {
    title: "Grand Canyon Horseshoe Bend 2 Days",
    image:
      "./src/assets/tourcard3.jpg",
    price: "$15.63"
  }
];

const hotels = [
  {
    title: "Luxury Beach Resort",
    image:
      "./src/assets/hotel1.jpg",
    price: "$120"
  },
  {
    title: "Mountain Escape Hotel",
    image:
      "./src/assets/hotel2.jpg",
    price: "$95"
  }
];

const categories = [
  {
    "title": "Mountain",
    "image": "./src/assets/cat1.jpg",
    "tours": 356,
    "activities": 248
  },
  {
    "title": "Safari",
    "image": "./src/assets/cat2.jpg",
    "tours": 356,
    "activities": 248
  },
  {
    "title": "Desert",
    "image": "./src/assets/cat3.jpg",
    "tours": 356,
    "activities": 248
  },
  {
    "title": "Flower",
    "image": "./src/assets/cat4.jpg",
    "tours": 356,
    "activities": 248
  },
  {
    "title": "Beach",
    "image": "./src/assets/cat5.jpg",
    "tours": 356,
    "activities": 248
  },
  {
    "title": "Temples",
    "image": "./src/assets/cat6.jpg",
    "tours": 356,
    "activities": 248
  },
  {
    "title": "Yacht",
    "image": "./src/assets/cat7.jpg",
    "tours": 356,
    "activities": 248
  },
  {
    "title": "Valley",
    "image": "./src/assets/cat8.jpg",
    "tours": 356,
    "activities": 248
  }
]

function render(data, id, type = "default") {
  const el = document.getElementById(id);
  if (!el) return;

  if (type === "tour" || type === "hotel") {
    el.innerHTML = data
      .map(
        (d) => `
      <article class="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition group">

        <div class="relative h-52 overflow-visible">
          <img
            src="${d.image}"
            class="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />

          <div class="absolute -bottom-4 left-6 bg-white rounded-full px-4 py-2 text-sm shadow">
            &#11088; 4.9
          </div>
        </div>

        <div class="p-6 pt-8">
          <h3 class="font-bold text-lg leading-snug">
            ${d.title}
          </h3>

          <div class="mt-4 flex items-center justify-between">
            <p class="text-2xl font-bold">
              ${d.price}
              <span class="text-sm text-gray-400 font-normal">/night</span>
            </p>

            <button class="px-4 h-10 rounded-full bg-black text-white text-sm">
              Book
            </button>
          </div>
        </div>

      </article>
    `
      )
      .join("");
  }

  else if (type === "categories") {
    el.innerHTML = data
      .map(
        (d) => `
      <article
            class="tourCard"
          >
            <div class="h-40 rounded-2xl overflow-hidden">
              <img
                src=${d.image}
                class="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <div class="pt-4 px-1 flex items-end justify-between">
              <div>
                <h3 class="font-bold text-lg">${d.title}</h3>
                <p class="text-sm text-gray-400 mt-1">
                  ${d.tours} tours, ${d.activities} activities
                </p>
              </div>

              <button
                class="w-8 h-8 rounded-full bg-gray-100 hover:bg-black hover:text-white transition"
              >
                →
              </button>
            </div>
          </article>
    `
      )
      .join("");
  }
}

export function loadData() {

  render(tours, "toursTab", "tour");
  render(hotels, "hotelsTab", "hotel");
  render(categories, "category", "categories");
}