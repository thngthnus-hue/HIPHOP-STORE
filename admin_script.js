/* ===== ADMIN AUTH & CRUD LOGIC ===== */

// 1. Admin Login
function adminLogin() {
    const user = document.getElementById("admin-user").value;
    const pass = document.getElementById("admin-pass").value;

    if (user === "admin" && pass === "1234") {
        alert("✅ ยินดีต้อนรับ Admin");
        localStorage.setItem("isAdmin", "true");
        window.location.href = "admin.html";
    } else {
        alert("❌ รหัสผ่านผิดพลาด");
    }
}

// 2. Auth Check (ใส่ไว้หัวไฟล์ admin.html)
function checkAdminAuth() {
    // ถ้าอยู่ที่หน้า login ไม่ต้องเช็ค
    if (window.location.pathname.endsWith("admin_login.html")) return;

    const isAdmin = localStorage.getItem("isAdmin");
    if (isAdmin !== "true") {
        alert("⛔ กรุณาเข้าสู่ระบบก่อน");
        window.location.href = "admin_login.html";
    }
}

// 3. Admin Logout
function adminLogout() {
    localStorage.removeItem("isAdmin");
    window.location.href = "admin_login.html";
}

/* ===== CRUD logic สำหรับหน้า admin.html ===== */
let products = [];

// โหลดสินค้า
function loadAdminProducts() {
    const stored = localStorage.getItem("products");
    if (stored) {
        products = JSON.parse(stored);
    } else if (typeof DEFAULT_PRODUCTS !== "undefined") {
        products = DEFAULT_PRODUCTS;
    }

    renderAdminTable();
}

function renderAdminTable() {
    const table = document.getElementById("product-table");
    if (!table) return;

    table.innerHTML = "";
    products.forEach((p, index) => {
        table.innerHTML += `
            <tr>
                <td><img src="${p.image}" class="product-img"></td>
                <td>${p.name}</td>
                <td><span style="background: #333; padding: 2px 6px; border-radius: 4px;">${p.category || 'shirt'}</span></td>
                <td>${p.price.toLocaleString()}</td>
                <td>
                    <button class="btn-edit" onclick="editProduct(${index})">แก้ไข</button>
                    <button class="btn-delete" onclick="deleteProduct(${index})">ลบ</button>
                </td>
            </tr>
        `;
    });
}

// เพิ่ม / แก้ไข สินค้า
function saveProduct() {
    const idField = document.getElementById("p-id").value;
    const name = document.getElementById("p-name").value;
    const price = parseFloat(document.getElementById("p-price").value);
    const category = document.getElementById("p-category").value;
    const image = document.getElementById("p-image").value;

    if (!name || isNaN(price) || !image) {
        return alert("❌ กรุณากรอกข้อมูลให้ครบ");
    }

    if (idField) {
        // --- แก้ไข ---
        const index = parseInt(idField);
        products[index].name = name;
        products[index].price = price;
        products[index].category = category;
        products[index].image = image;
        alert("✅ แก้ไขสำเร็จ");
    } else {
        // --- เพิ่มใหม่ ---
        products.push({
            id: Date.now(), // Random ID
            name,
            price,
            category,
            image
        });
        alert("✅ เพิ่มสินค้าสำเร็จ");
    }

    // บันทึกและรีโหลด
    localStorage.setItem("products", JSON.stringify(products));
    resetForm();
    renderAdminTable();
}

function editProduct(index) {
    const p = products[index];
    document.getElementById("p-id").value = index; // ใช้ Index อ้างอิงง่ายๆ
    document.getElementById("p-name").value = p.name;
    document.getElementById("p-price").value = p.price;
    document.getElementById("p-category").value = p.category || "shirt";
    document.getElementById("p-image").value = p.image;

    document.getElementById("btn-save").innerText = "บันทึกการแก้ไข";
    window.scrollTo(0, 0);
}

function deleteProduct(index) {
    if (confirm("⚠️ ต้องการลบสินค้านี้ใช่หรือไม่?")) {
        products.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(products));
        renderAdminTable();
    }
}

function resetForm() {
    document.getElementById("p-id").value = "";
    document.getElementById("p-name").value = "";
    document.getElementById("p-price").value = "";
    document.getElementById("p-category").value = "shirt";
    document.getElementById("p-image").value = "";
    document.getElementById("btn-save").innerText = "บันทึกสินค้า";
}

// เริ่มทำงาน
if (!window.location.pathname.endsWith("admin_login.html")) {
    checkAdminAuth();
    loadAdminProducts();
}
