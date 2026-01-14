let stores = JSON.parse(localStorage.getItem("stores")) || [];
function displayStores() {
    const list = document.getElementById("storeList");
    list.innerHTML = "";
    stores.forEach(store => {
        list.innerHTML += `
        <div class="store">
            <h2>${store.name}</h2>
            <img src="${store.photo}">
            <p><b>Category:</b> ${store.category}</p>
            <p><b>Address:</b> ${store.address}</p>
            <p><b>Location:</b> <a href="${store.location}" target="_blank">${store.location}</a></p>
            <p>${store.desc}</p>
    
        </div>
        `;
    });
}
displayStores();



