// ==============================
// KARMIC CANTEEN FRONTEND LOGIC
// ==============================

// ---------- Registration ----------
function registerEmployee() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const empId = document.getElementById("empId").value.trim();
  const name = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();

  if (!email.endsWith("@karmic.co.in")) {
    alert("Please use your official Karmic email ID!");
    return;
  }
  if (!email || !password || !empId || !name || !mobile) {
    alert("All fields are required!");
    return;
  }

  const employees = JSON.parse(localStorage.getItem("employees")) || [];
  employees.push({ email, password, empId, name, mobile });
  localStorage.setItem("employees", JSON.stringify(employees));
  alert("Registration successful!");
  window.location.href = "login.html";
}

// ---------- Login ----------
function employeeLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPass").value.trim();
  const employees = JSON.parse(localStorage.getItem("employees")) || [];

  const emp = employees.find(e => e.email === email && e.password === pass);
  if (!emp) {
    alert("Invalid credentials!");
    return;
  }

  localStorage.setItem("currentEmployee", JSON.stringify(emp));
  window.location.href = "employee.html";
}

// ---------- Submit Meals ----------
function submitMeal() {
  const loc = document.getElementById("location").value;
  if (loc === "wfh" || loc === "other") {
    alert("No meal order required for WFH or Other location.");
    return;
  }

  const plan = document.getElementById("planType").value;
  const breakfast = document.getElementById("breakfast").value;
  const lunch = document.getElementById("lunch").value;
  const snacks = document.getElementById("snacks").value;
  const dinner = document.getElementById("dinner").value;

  const emp = JSON.parse(localStorage.getItem("currentEmployee"));
  const orders = JSON.parse(localStorage.getItem("canteenOrders")) || [];

  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();

  if (hour > 12 || (hour === 12 && minute > 30)) {
    alert("Orders for today are closed. Please register before 12:30 PM.");
    return;
  }

  const newOrder = {
    name: emp.name,
    email: emp.email,
    location: loc,
    plan,
    breakfast,
    lunch,
    snacks,
    dinner
  };

  orders.push(newOrder);
  localStorage.setItem("canteenOrders", JSON.stringify(orders));
  alert("Order saved successfully!");
  window.location.href = "index.html";
}

// ---------- Admin ----------
const ADMIN_USER = "karmic";
const ADMIN_PASS = "admin123";

function adminLogin(event) {
  event.preventDefault();
  const u = document.getElementById("adminUser").value.trim();
  const p = document.getElementById("adminPass").value.trim();

  if (u === ADMIN_USER && p === ADMIN_PASS) {
    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("reportSection").classList.remove("hidden");
    loadOrders();
  } else alert("Invalid admin credentials!");
}

function loadOrders() {
  const orders = JSON.parse(localStorage.getItem("canteenOrders")) || [];
  let b=0,l=0,s=0,d=0;
  orders.forEach(o=>{
    if(o.breakfast==="yes")b++;
    if(o.lunch==="yes")l++;
    if(o.snacks==="yes")s++;
    if(o.dinner==="yes")d++;
  });
  document.getElementById("breakfastCount").textContent=b;
  document.getElementById("lunchCount").textContent=l;
  document.getElementById("snacksCount").textContent=s;
  document.getElementById("dinnerCount").textContent=d;
}

function clearOrders() {
  localStorage.removeItem("canteenOrders");
  loadOrders();
}

function logout() {
  localStorage.removeItem("currentEmployee");
  window.location.href = "index.html";
}

function adminLogout() {
  document.getElementById("reportSection").classList.add("hidden");
  document.getElementById("loginSection").classList.remove("hidden");
  document.getElementById("adminUser").value = "";
  document.getElementById("adminPass").value = "";
}