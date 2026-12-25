// Data ek jagah: client ke liye sirf yahan badlo
const courses = [
  { name: "Maths", level: "school", fee: 800 },
  { name: "Science", level: "school", fee: 900 },
  { name: "Physics", level: "senior", fee: 1200 },
  { name: "Computer Science", level: "senior", fee: 1000 }
];

const list = document.querySelector("#courseList");
const subjects = document.querySelector("#subjects");
const months = document.querySelector("#months");

function showCourses(filter) {
  list.innerHTML = courses
    .filter(c => filter === "all" || c.level === filter)
    .map(c => `<li><strong>${c.name}</strong><br>₹${c.fee} per mahina</li>`)
    .join("");
}

document.querySelectorAll("[data-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b === btn));
    showCourses(btn.dataset.filter);
  });
});

subjects.innerHTML = courses
  .map(c => `<label><input type="checkbox" value="${c.fee}"> ${c.name} (₹${c.fee})</label>`)
  .join("");

function updateTotal() {
  const monthly = [...subjects.querySelectorAll("input:checked")]
    .reduce((sum, box) => sum + Number(box.value), 0);
  const m = Math.min(12, Math.max(1, Math.floor(Number(months.value)) || 1));
  document.querySelector("#total").textContent = "₹" + (monthly * m).toLocaleString("en-IN");
}
subjects.addEventListener("change", updateTotal);
months.addEventListener("input", updateTotal);

const form = document.querySelector("#form");
form.addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const msg = document.querySelector("#msg");

  if (data.name.trim().length < 2) { msg.textContent = "Apna poora naam likhein."; return; }
  if (!/^[6-9]\d{9}$/.test(data.phone)) { msg.textContent = "Sahi 10 digit mobile number likhein."; return; }

  try {
    const saved = JSON.parse(localStorage.getItem("enquiries") || "[]");
    saved.push(data);
    localStorage.setItem("enquiries", JSON.stringify(saved));
    msg.textContent = "Enquiry save ho gayi (demo).";
    form.reset();
  } catch {
    msg.textContent = "Browser mein save nahi ho paya.";
  }
});

showCourses("all");
