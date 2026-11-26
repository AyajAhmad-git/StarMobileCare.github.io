
const SHOP = {
  name: "Star Mobile Care",
  ownerName: "Feraz Ahmad",         
  whatsapp: "918850838057",         
  phoneDisplay: "+91 8850838057",
  callNumber: "+918850838057"
};


const REPAIRS = [
  { label: "Display / touch replacement", price: 800-1000 },
  { label: "Battery replacement",         price: 250-500  },
  { label: "Charging port repair",        price: 100-150  },
  { label: "Keypad phone repair",         price: 250-300  },
  { label: "Software / flashing",         price: 200  },
  { label: "Water damage cleaning",       price: 500-800  },
  { label: "Board-level repair",          price: 600  }
];


document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-owner-name]").forEach(function (el) {
  el.textContent = SHOP.ownerName;
});

// Phone and WhatsApp links
document.querySelectorAll("[data-call]").forEach(function (a) {
  a.href = "tel:" + SHOP.callNumber;
  if (a.hasAttribute("data-show-number")) a.textContent = SHOP.phoneDisplay;
});
const waLink = "https://wa.me/" + SHOP.whatsapp + "?text=" +
  encodeURIComponent("Hello " + SHOP.name + ", I need help with my phone.");
document.getElementById("waFloat").href = waLink;
document.getElementById("waBar").href = waLink;

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", function () {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Price estimate
const repairSelect = document.getElementById("repairType");
const result = document.getElementById("estimateResult");

repairSelect.innerHTML = '<option value="">Choose a repair type</option>' +
  REPAIRS.map(function (r, i) {
    return '<option value="' + i + '">' + r.label + "</option>";
  }).join("");

document.getElementById("estimateBtn").addEventListener("click", function () {
  if (repairSelect.value === "") {
    result.style.color = "#b3261e";
    result.textContent = "Choose a repair type first.";
    return;
  }
  const item = REPAIRS[Number(repairSelect.value)];
  result.style.color = "#1f7a45";
  result.textContent = item.label + ": starting from \u20B9" + item.price;
});

// Booking form -> WhatsApp
document.getElementById("repairForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const model = document.getElementById("model").value.trim();
  const problem = document.getElementById("problem").value.trim();
  const error = document.getElementById("formError");

  if (!name || !phone || !model || !problem) {
    error.textContent = "Please fill in all four fields.";
    return;
  }
  error.textContent = "";

  const message =
    "Hello " + SHOP.name + ",\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Model: " + model + "\n" +
    "Problem: " + problem;

  window.open("https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent(message), "_blank");
});
