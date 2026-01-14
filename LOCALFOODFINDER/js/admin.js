let categories = JSON.parse(localStorage.getItem("categories")) || [];
let stores = JSON.parse(localStorage.getItem("stores")) || [];
function addCategory() {
    const name = document.getElementById("categoryName").value;
    if (!name) return alert("Enter category name");
    categories.push(name);
    localStorage.setItem("categories", JSON.stringify(categories));
    document.getElementById("categoryName").value = "";
    loadCategories();
}
function loadCategories() {
    const select = document.getElementById("storeCategory");
    select.innerHTML = "";
    categories.forEach(cat => {
        select.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
}
function addStore() {
    const name = storeName.value;
    const address = storeAddress.value;
    const location = storeLocation.value;
    const category = storeCategory.value;
    const desc = storeDesc.value;
    const photo = storePhoto.files[0];
    if (!name || !address || !location || !photo) return alert("Complete all fields");
    const reader = new FileReader();
    reader.onload = function() {
        stores.push({
            name, address, location, category, desc,
            photo: reader.result,
            menus: [],
            reviews: []
        });
        localStorage.setItem("stores", JSON.stringify(stores));
        clearForm();
        showAdminStores();
    };
    reader.readAsDataURL(photo);
}
function clearForm() {
    storeName.value = "";
    storeAddress.value = "";
    storeLocation.value = "";
    storeDesc.value = "";
    storePhoto.value = "";
}
function showAdminStores() {
    const list = document.getElementById("adminStoreList");
    list.innerHTML = "";
    stores.forEach((store, i) => {
        list.innerHTML += `
        <div class="box">
            <h3>${store.name}</h3>
            <p>${store.address}</p>
            <button class="delete" onclick="deleteStore(${i})">Delete Store</button>
        </div>
        `;
    });
}
function deleteStore(i) {
    if (confirm("Delete store?")) {
        stores.splice(i, 1);
        localStorage.setItem("stores", JSON.stringify(stores));
        showAdminStores();
    }
}

loadCategories();
showAdminStores();
