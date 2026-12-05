const API_URL = "https://jsonplaceholder.typicode.com/users";
const statusEl = document.getElementById("status");
const grid = document.getElementById("userGrid");

function createCard(user) {
  const card = document.createElement("div");
  card.classList.add("user-card");

  const name = document.createElement("h3");
  name.textContent = user.name;

  const email = document.createElement("p");
  email.textContent = "Email: " + user.email;

  const company = document.createElement("p");
  company.textContent = "Perusahaan: " + user.company.name;

  const city = document.createElement("p");
  city.textContent = "Kota: " + user.address.city;

  card.appendChild(name);
  card.appendChild(email);
  card.appendChild(company);
  card.appendChild(city);

  return card;
}

async function loadUsers() {
  statusEl.textContent = "Memuat data...";
  statusEl.classList.remove("error");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Status: " + response.status);
    }

    const users = await response.json();

    statusEl.textContent = "";
    users.forEach(function (user) {
      grid.appendChild(createCard(user));
    });
  } catch (error) {
    console.error(error);
    grid.innerHTML = "";
    statusEl.textContent = "Maaf, data gagal dimuat";
    statusEl.classList.add("error");
  }
}

loadUsers();