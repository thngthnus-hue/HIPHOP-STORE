/***********************
 *  CART SYSTEM
 ***********************/
let cart = [];

/* ===== Storage Helper ===== */
function getCartKey() {
    const user = localStorage.getItem("currentUser");
    return user ? `cart_${user}` : "cart_guest";
}

function saveCart() {
    localStorage.setItem(getCartKey(), JSON.stringify(cart));
}

function loadCart() {
    const stored = localStorage.getItem(getCartKey());
    cart = stored ? JSON.parse(stored) : [];
    renderCart();
}

/* ===== เพิ่มสินค้า (มีไซส์ + จำนวน) ===== */
function addToCart(btn, name, price) {
    const product = btn.closest(".product");
    const size = product.querySelector(".size").value;
    const qty = parseInt(product.querySelector(".qty").value);

    // ถ้าสินค้าซ้ำ + ไซส์เดียวกัน → บวกจำนวน
    const existing = cart.find(
        item => item.name === name && item.size === size
    );

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ name, price, size, qty });
    }

    saveCart(); // Save changes
    renderCart();
}

/* ===== ลบสินค้า ===== */
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart(); // Save changes
    renderCart();
}

/* ===== แสดงตะกร้า ===== */
function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>ยังไม่มีสินค้าในตะกร้า</p>";
        totalPrice.innerText = "รวมทั้งหมด: 0 บาท";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const sum = item.price * item.qty;
        total += sum;

        cartItems.innerHTML += `
            <div>
                <strong>${item.name}</strong><br>
                ไซส์: ${item.size} | จำนวน: ${item.qty}<br>
                ราคา: ${sum} บาท
                <button type="button" onclick="removeFromCart(${index})">
                    ลบ
                </button>
            </div>
        `;
    });

    totalPrice.innerText = `รวมทั้งหมด: ${total} บาท`;
    totalPrice.innerText = `รวมทั้งหมด: ${total} บาท`;
}

/* ===== PRODUCT SYSTEM (DYNAMIC) ===== */
let products = [];

function loadProducts() {
    // 1. ลองดึงจาก LocalStorage
    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
        products = JSON.parse(storedProducts);

        // --- AUTO MIGRATION & SYNC ---
        if (typeof DEFAULT_PRODUCTS !== "undefined") {
            let hasChanges = false;

            // A. Fix missing categories for existing items
            products = products.map(p => {
                if (!p.category) {
                    const def = DEFAULT_PRODUCTS.find(d => d.id === p.id);
                    hasChanges = true;
                    return def ? { ...p, category: def.category } : { ...p, category: 'shirt' };
                }
                return p;
            });

            // B. Add NEW items from DEFAULT_PRODUCTS that are missing in localStorage (e.g. Hats)
            DEFAULT_PRODUCTS.forEach(def => {
                const exists = products.some(p => p.id === def.id);
                if (!exists) {
                    products.push(def);
                    hasChanges = true;
                }
            });

            if (hasChanges) {
                localStorage.setItem("products", JSON.stringify(products));
                console.log("✅ Data synced: New items added / Categories fixed.");
            }
        }

    } else {
        // 2. ถ้าไม่มี ให้ใช้จาก DEFAULT_PRODUCTS
        if (typeof DEFAULT_PRODUCTS !== "undefined") {
            products = DEFAULT_PRODUCTS;
            localStorage.setItem("products", JSON.stringify(products));
        }
    }

    renderProducts();
}

function filterProducts(category) {
    const container = document.getElementById("products");
    if (!container) return;

    container.innerHTML = "";

    // Update Active Button
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(btn => {
        btn.classList.remove("active");

        // Check text content safely
        const text = btn.innerText || btn.textContent;
        if (category === 'all' && text.includes("ทั้งหมด")) btn.classList.add("active");
        else if (category === 'shirt' && text.includes("เสื้อ")) btn.classList.add("active");
        else if (category === 'pants' && text.includes("กางเกง")) btn.classList.add("active");
        else if (category === 'hat' && text.includes("หมวก")) btn.classList.add("active");
    });

    // Filter Logic
    const filtered = (category === 'all')
        ? products
        : products.filter(p => p.category === category);

    if (filtered.length === 0) {
        container.innerHTML = "<p style='text-align:center; width:100%; color:#666; margin-top: 50px;'>ไม่พบสินค้าในหมวดหมู่นี้</p>";
        return;
    }

    filtered.forEach(p => {
        const productHTML = `
            <div class="product">
                <img src="${p.image}">
                <div class="product-content">
                    <h3>${p.name}</h3>
                    <p>฿${p.price.toLocaleString()}</p>
                    
                    <label>ไซส์</label>
                    <select class="size">
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                    </select>

                    <label>จำนวน</label>
                    <input type="number" class="qty" value="1" min="1">

                    <button type="button" onclick="addToCart(this, '${p.name}', ${p.price})">
                        เพิ่มลงตะกร้า
                    </button>
                </div>
            </div>
        `;
        container.innerHTML += productHTML;
    });
}

function renderProducts() {
    filterProducts('all');
}


/***********************
 *  SEND ORDER TO LINE
 ***********************/

/* 🔗 URL จาก Google Apps Script */
const WEB_APP_URL =
    "https://script.google.com/macros/s/AKfycbzMi9fuGodEBnrN8ftB14qBuJy1t9xZIlELQBT0RKRMfSqSgXmTkQyHSkzpO9XBuhaG/exec";

const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        // ตัดหัว data:image ออก ให้เหลือแต่เนื้อรหัส
        let encoded = reader.result.toString().replace(/^data:(.*,)?/, '');
        if ((encoded.length % 4) > 0) {
            encoded += '='.repeat(4 - (encoded.length % 4));
        }
        resolve(encoded);
    };
    reader.onerror = error => reject(error);
});

async function submitOrder() {
    // 1. เช็คสินค้า
    if (cart.length === 0) return alert("❌ กรุณาเลือกสินค้าก่อน");

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const slipFile = document.getElementById("slip").files[0];

    // 2. เช็คข้อมูล
    if (!name || !phone || !address) return alert("❌ กรุณากรอกข้อมูลให้ครบ");
    if (!slipFile) return alert("❌ กรุณาแนบสลิปโอนเงิน");

    // ปุ่มโหลด
    const btn = document.querySelector("#order button");
    btn.innerText = "⏳ กำลังส่งข้อมูล...";
    btn.disabled = true;

    try {
        let total = 0;
        let productList = cart.map(item => {
            total += item.price * item.qty;
            return `- ${item.name} (${item.size}) x${item.qty} = ${item.price * item.qty}`;
        }).join("\n");

        // แปลงไฟล์รูป
        const base64Slip = await toBase64(slipFile);

        const orderData = {
            customer_name: name,
            phone: phone,
            address: address,
            products: productList,
            total: total,
            slip_image: base64Slip
        };

        // ส่งไป Google Apps Script
        await fetch(WEB_APP_URL, {
            method: "POST",
            body: JSON.stringify(orderData)
        });

        alert("✅ สั่งซื้อสำเร็จ! (ระบบใหม่)");
        alert("✅ สั่งซื้อสำเร็จ! (ระบบใหม่)");
        cart = [];
        saveCart(); // Clear saved cart
        renderCart();
        document.querySelector("form").reset();

    } catch (err) {
        console.error(err);
        alert("❌ เกิดข้อผิดพลาด: " + err);
    } finally {
        btn.innerText = "สั่งซื้อ";
        btn.disabled = false;
    }
}
/* ===== AUTH SYSTEM ===== */

// 1. ลงทะเบียน
function registerUser() {
    const usernameInput = document.getElementById("reg-username");
    const passwordInput = document.getElementById("reg-password");
    const confirmInput = document.getElementById("reg-confirm-password");

    if (!usernameInput || !passwordInput || !confirmInput) return;

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmInput.value.trim();

    if (!username || !password) {
        return alert("❌ กรุณากรอกชื่อผู้ใช้และรหัสผ่าน");
    }

    if (password !== confirmPassword) {
        return alert("❌ รหัสผ่านไม่ตรงกัน");
    }

    // เช็คว่ามี user นี้หรือยัง
    const key = "user_" + username;
    if (localStorage.getItem(key)) {
        return alert("❌ ชื่อผู้ใช้นี้ถูกใช้ไปแล้ว");
    }

    // บันทึกข้อมูล
    localStorage.setItem(key, JSON.stringify({ username, password }));
    alert("✅ สมัครสมาชิกเรียบร้อย! กรุณาเข้าสู่ระบบ");
    window.location.href = "login.html";
}

// 2. เข้าสู่ระบบ
function loginUser() {
    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");

    if (!usernameInput || !passwordInput) return;

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // ERROR TRAP: ถ้าลูกค้าพยายามเข้าสู่ระบบด้วย admin ในหน้านี้
    if (username.toLowerCase() === "admin") {
        alert("⚠️ Admin กรุณาเข้าสู่ระบบที่หน้า Admin Panel\n(กำลังพาท่านไป...)");
        window.location.href = "admin_login.html";
        return;
    }

    const key = "user_" + username;
    const userData = localStorage.getItem(key);

    if (!userData) {
        return alert("❌ ไม่พบชื่อผู้ใช้นี้");
    }

    const user = JSON.parse(userData);
    if (user.password !== password) {
        return alert("❌ รหัสผ่านไม่ถูกต้อง");
    }

    // ล็อกอินสำเร็จ
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", username);
    alert("✅ ยินดีต้อนรับ, " + username);
    window.location.href = "index.html";
}

// 3. อัปเดตเมนู (เรียกใช้ในหน้า index.html)
function updateNav() {
    const nav = document.querySelector("nav");
    const isLogged = localStorage.getItem("isLoggedIn") === "true";
    const isAdmin = localStorage.getItem("isAdmin") === "true";
    const currentUser = localStorage.getItem("currentUser") || "Guest";

    // ... (rest of code)

    const permanentLinks = `
        <a href="index.html#products">สินค้า</a>
        <a href="cart.html">🛒 ตะกร้าสินค้า</a>
        <a href="about.html">👥 ผู้จัดทำ</a>
    `;

    if (isAdmin) {
        nav.innerHTML = permanentLinks + `
            <a href="admin.html" style="color: #ffca28; margin-right: 15px; text-decoration: none;">👑Admin</a>
            <a href="#" onclick="logout()" style="color: #ff4444;">ออกจากระบบ</a>
        `;
    } else if (isLogged) {
        nav.innerHTML = permanentLinks + `
            <span style="color: #fff; margin-right: 15px;">👤 ${currentUser}</span>
            <a href="#" onclick="logout()" style="color: #ff4444;">ออกจากระบบ</a>
        `;
    } else {
        nav.innerHTML = permanentLinks + `
            <a href="login.html" style="color: #0f0;">เข้าสู่ระบบ</a>
            <a href="register.html" style="color: #e91e63;">สมัครสมาชิก</a>
        `;
    }
}

// 4. ออกจากระบบ
function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isAdmin"); // Also logout admin
    alert("ออกจากระบบแล้ว");

    // ถ้าอยู่ที่หน้า index ให้รีโหลดเพื่ออัปเดตปุ่ม
    if (window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")) {
        location.reload();
    } else {
        window.location.href = "login.html";
    }
}

// เรียก updateNav ถ้าอยู่ที่หน้า index (เช็คจาก element)
if (document.querySelector("header nav")) {
    updateNav();
}

// โหลดสินค้า
if (document.getElementById("products")) {
    loadProducts();
}

// โหลดตะกร้าสินค้า (ต้องทำหลังจากโหลดหน้า)
loadCart();


/* เอา checkAuth ออกเพราะเรายอมให้ Guest เข้าดูได้ */
// function checkAuth() { ... }
// checkAuth();


// ... (ตามด้วยโค้ดตะกร้าสินค้าเดิมของคุณ) ...