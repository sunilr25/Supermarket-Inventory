
const STORAGE_KEY = "supermarketProducts";

const form = document.getElementById("productForm");
const rows = document.getElementById("productRows");
const search = document.getElementById("search");
const message = document.getElementById("message");

let products = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

let editId = null;


// Save products in localStorage
function saveProducts() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(products)
    );

    renderProducts();
}


// Display products
function renderProducts() {

    const term = search.value.trim().toLowerCase();

    const limit = Number(
        document.getElementById("stockLimit").value
    );

    const visible = products.filter(product =>
        product.id.toLowerCase().includes(term) ||
        product.name.toLowerCase().includes(term)
    );

    rows.replaceChildren();

    visible.forEach(product => {

        const tr = document.createElement("tr");

        if (product.quantity < limit) {
            tr.classList.add("low-stock");
        }

        const values = [
            product.id,
            product.name,
            product.category,
            "₹" + Number(product.price).toFixed(2),
            product.quantity
        ];

        values.forEach(value => {

            const td = document.createElement("td");

            td.textContent = value;

            tr.appendChild(td);

        });


        // Stock status
        const status = document.createElement("td");

        if (product.quantity < limit) {

            status.textContent = "Low Stock";

            status.className = "status-low";

        } else {

            status.textContent = "Available";

            status.className = "status-good";

        }

        tr.appendChild(status);


        // Action buttons
        const action = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit";

        editButton.addEventListener("click", () => {

            editProduct(product.id);

        });


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete";

        deleteButton.addEventListener("click", () => {

            deleteProduct(product.id);

        });


        action.appendChild(editButton);

        action.appendChild(deleteButton);

        tr.appendChild(action);

        rows.appendChild(tr);

    });


    // Update dashboard counts
    document.getElementById("totalProducts").textContent =
        products.length;

    document.getElementById("totalStock").textContent =
        products.reduce((sum, p) => sum + p.quantity, 0);

    document.getElementById("lowStock").textContent =
        products.filter(p => p.quantity < limit).length;


    document.getElementById("emptyMessage").hidden =
        visible.length > 0;

}


// Add or Update Product
form.addEventListener("submit", event => {

    event.preventDefault();

    const product = {

        id: document.getElementById("productId").value.trim(),

        name: document.getElementById("productName").value.trim(),

        category: document.getElementById("category").value,

        price: Number(document.getElementById("price").value),

        quantity: Number(document.getElementById("quantity").value)

    };


    // Check duplicate product ID
    const duplicate = products.some(p =>
        p.id.toLowerCase() === product.id.toLowerCase() &&
        p.id !== editId
    );

    if (duplicate) {

        message.textContent = "Product ID already exists.";

        return;

    }


    if (editId === null) {

        // Add new product
        products.push(product);

        message.textContent = "Product added successfully.";

    } else {

        // Update existing product
        const index = products.findIndex(p => p.id === editId);

        if (index !== -1) {

            products[index] = product;

        }

        message.textContent = "Product updated successfully.";

    }


    saveProducts();

    form.reset();

    editId = null;

    document.getElementById("formTitle").textContent =
        "Add Product";

    document.getElementById("submitBtn").textContent =
        "Add Product";

    document.getElementById("cancelBtn").hidden = true;

});


// Edit Product
function editProduct(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    editId = id;

    document.getElementById("productId").value = product.id;

    document.getElementById("productName").value = product.name;

    document.getElementById("category").value = product.category;

    document.getElementById("price").value = product.price;

    document.getElementById("quantity").value = product.quantity;

    document.getElementById("formTitle").textContent =
        "Update Product";

    document.getElementById("submitBtn").textContent =
        "Update Product";

    document.getElementById("cancelBtn").hidden = false;

    message.textContent = "Edit the product details.";

    window.scrollTo(0, 0);

}


// Delete Product
function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    products = products.filter(p => p.id !== id);

    if (editId === id) {
        resetForm();
    }

    saveProducts();

    message.textContent = "Product deleted successfully.";

}


// Reset form
function resetForm() {

    form.reset();

    editId = null;

    document.getElementById("formTitle").textContent =
        "Add Product";

    document.getElementById("submitBtn").textContent =
        "Add Product";

    document.getElementById("cancelBtn").hidden = true;

}


// Cancel update
document.getElementById("cancelBtn").addEventListener(
    "click", resetForm
);


// Search products
search.addEventListener("input", renderProducts);


// Change low stock limit
document.getElementById("stockLimit").addEventListener(
    "input", renderProducts
);


// Initial display
renderProducts();
