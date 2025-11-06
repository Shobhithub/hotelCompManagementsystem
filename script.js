const categorySelect = document.getElementById("category");
const subcategorySelect = document.getElementById("subcategory");
const complaintForm = document.getElementById("complaintForm");
const complaintList = document.getElementById("complaintList");

// Subcategories data
const subcategories = {
  Room: ["Toilet", "AC", "Lights", "Fan", "Cleanliness"],
  Food: ["Breakfast", "Lunch", "Dinner", "Quality", "Delay"],
  Housekeeping: ["Towel", "Bed Sheet", "Cleaning Staff"],
  Electricity: ["Power Cut", "Switch Issue", "Low Voltage"],
  Appliances: ["AC","Refrigerator","Wifi","TV","Phone"],

  Other: ["Noise", "Wi-Fi", "TV", "Other Issues"],
};

// Load existing complaints
document.addEventListener("DOMContentLoaded", loadComplaints);

// Update subcategories dynamically
categorySelect.addEventListener("change", () => {
  const selected = categorySelect.value;
  subcategorySelect.innerHTML = '<option value="">--Select Subcategory--</option>';
  if (subcategories[selected]) {
    subcategories[selected].forEach((sub) => {
      const option = document.createElement("option");
      option.value = sub;
      option.textContent = sub;
      subcategorySelect.appendChild(option);
    });
  }
});

complaintForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const complaint = {
    id: Date.now(), // unique ID
    name: document.getElementById("name").value,
    room: document.getElementById("room").value,
    contact: document.getElementById("contact").value,
    category: categorySelect.value,
    subcategory: subcategorySelect.value,
    details: document.getElementById("details").value,
    time: new Date().toLocaleString(),
  };

  saveComplaint(complaint);
  displayComplaint(complaint);

  complaintForm.reset();
  subcategorySelect.innerHTML = '<option value="">--Select Subcategory--</option>';
});

function saveComplaint(complaint) {
  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  complaints.push(complaint);
  localStorage.setItem("complaints", JSON.stringify(complaints));
}

function loadComplaints() {
  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  complaintList.innerHTML = "";
  complaints.forEach(displayComplaint);
}

function displayComplaint(c) {
  const li = document.createElement("li");
  li.classList.add("complaint-item");
  li.innerHTML = `
    <button class="delete-btn" onclick="deleteComplaint(${c.id})">❌</button>
    <strong>${c.name}</strong> (Room ${c.room}) <br>
    📞 ${c.contact} <br>
    🏷️ ${c.category} → ${c.subcategory} <br>
    📝 ${c.details} <br>
    ⏰ <em>${c.time}</em>
  `;
  complaintList.appendChild(li);
}

function deleteComplaint(id) {
  let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  complaints = complaints.filter((c) => c.id !== id);
  localStorage.setItem("complaints", JSON.stringify(complaints));
  loadComplaints(); // refresh list
}
