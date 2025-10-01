const loadNames = () => {
  fetch("https://openapi.programming-hero.com/api/plants")
    .then(res => res.json())
    .then(data => displayData(data.plants));
};

const displayData = (plants) => {
  const nameContainer = document.getElementById("name-container");
  nameContainer.innerHTML = "";

  const categories = ["All Trees"]; 
  plants.forEach(plant => {
    if (!categories.includes(plant.category)) {
      categories.push(plant.category);
    }
  });

  categories.forEach(category => {
    const btn = document.createElement("button");
    btn.innerText = category;
    btn.className =
      "text-left px-3 py-2 rounded hover:bg-green-200 transition font-medium";

    btn.addEventListener("click", () => {
      showCategoryPlants(plants, category === "All Trees" ? "All" : category);

      
      Array.from(nameContainer.children).forEach(c => c.classList.remove("bg-green-700", "text-white"));
      btn.classList.add("bg-green-700", "text-white");
    });

    if (category === "All Trees") {
      btn.classList.add("bg-green-700", "text-white"); 
    }

    nameContainer.appendChild(btn);
  });

  showCategoryPlants(plants, "All");
};

const showCategoryPlants = (plants, category) => {
  const productContainer = document.getElementById("product-container");
  productContainer.innerHTML = "";

  plants.forEach(plant => {
    if (category === "All" || plant.category === category) {
      const div = document.createElement("div");
      div.className = "card bg-white p-4 rounded-lg shadow flex flex-col";
      div.innerHTML = `
        <img src="${plant.image}" alt="${plant.name}" class="rounded-md h-40 w-full object-cover mb-3">
        <h1 class="text-[20px] font-bold cursor-pointer plant-title" data-id="${plant.id}">
  ${plant.name}
</h1>

        <p class="text-sm text-gray-600 line-clamp-3">${plant.description}</p>
        <div class="flex justify-between items-center mt-3">
          <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">${plant.category}</span>
          <span class="font-semibold">৳${plant.price}</span>
        </div>
        <button class="add-to-cart mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-800">
          Add to Cart
        </button>
      `;

      div.querySelector(".add-to-cart").addEventListener("click", () => {
        addToCart(plant);
      });
       div.querySelector(".plant-title").addEventListener("click", () => {
        openPlantModal(plant);
      });

      productContainer.appendChild(div);
    }
  });
};

let cart = [];

const addToCart = (plant) => {
  const existing = cart.find(item => item.id === plant.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...plant, quantity: 1 });
  }
  updateCart();
};

const updateCart = () => {
  const cartContainer = document.getElementById("cart-container");
  const totalPriceElement = document.getElementById("total-price");
  cartContainer.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const itemDiv = document.createElement("div");
    itemDiv.className = "bg-green-50 p-2 rounded-md mb-2 flex justify-between items-start";

    itemDiv.innerHTML = `
      <div>
        <h3 class="font-bold">${item.name}</h3>
        <p>৳${item.price} x ${item.quantity}</p>
      </div>
      <button class="remove-btn text-red-600 font-bold hover:text-red-800">✕</button>
    `;

    itemDiv.querySelector(".remove-btn").addEventListener("click", () => {
      cart = cart.filter(p => p.id !== item.id);
      updateCart();
    });

    cartContainer.appendChild(itemDiv);
  });

  totalPriceElement.innerText = `৳${total}`;
};
const openPlantModal = (plant) => {
  
  document.getElementById("modal-title").innerText = plant.name;
  document.getElementById("modal-image").src = plant.image;
  document.getElementById("modal-category").innerText = "Category: " + plant.category;
  document.getElementById("modal-price").innerText = "৳" + plant.price;
  document.getElementById("modal-description").innerText = plant.description;

  
  document.getElementById("plant-modal").checked = true;
};


loadNames();
