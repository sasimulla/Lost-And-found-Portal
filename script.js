// Simple Campus Local Data Array
const campusItemsDatabase = [
    {
        id: 1,
        title: "Fastrack Wrist Watch",
        status: "LOST",
        description: "Black analog watch with a rubber strap. Misplaced near the main seminar hall parking space.",
        name: "N. Pranith Kumar",
        email: "pranithkumar@gmail.com",
        date: "18-06-2026"
    },
    {
        id: 2,
        title: "Apple AirPods Case",
        status: "FOUND",
        description: "White charging case with no earphones inside. Found on the bench in CSE Lab-3.",
        name: "M. Sasi Kumar",
        email: "sasikumar@gmail.com",
        date: "15-06-2026"
    },
    {
        id: 3,
        title: "College Identity Card",
        status: "LOST",
        description: "ID Card with thread belonging to CSE Department branch. Name on card reads M. Praneeth.",
        name: "M. Praneeth",
        email: "praneeth@gmail.com",
        date: "12-06-2026"
    }
];

// Initialize Website Data on Load
document.addEventListener("DOMContentLoaded", () => {
    displayItems(campusItemsDatabase);
});

// Simple Navigation Tab Switcher
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
    // Remove active link styling
    document.querySelectorAll("nav a").forEach(link => link.classList.remove("active"));
    
    // Activate clicked section
    document.getElementById(sectionId).classList.add("active");
    document.getElementById(`nav-${sectionId}`).classList.add("active");
}

// Function to print items on the HTML page
function displayItems(dataArray) {
    const container = document.getElementById("item-display-container");
    if (!container) return;
    
    container.innerHTML = "";
    
    if (dataArray.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #777; padding: 20px;">No matching items found in directory.</p>`;
        return;
    }
    
    dataArray.forEach(item => {
        const isLost = item.status === "LOST";
        const cardClass = isLost ? "tag-lost" : "tag-found";
        const badgeClass = isLost ? "lost" : "found";
        
        const cardHtml = `
            <div class="item-card ${cardClass}">
                <span class="badge ${badgeClass}">${item.status}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="card-footer">
                    <div>
                        <i class="fas fa-user"></i> By: ${item.name}<br>
                        <i class="fas fa-calendar-alt"></i> ${item.date}
                    </div>
                    <a href="mailto:${item.email}" class="contact-link">Contact</a>
                </div>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
}

// Search and Dropdown Filter Function
function filterItems() {
    const searchText = document.getElementById("searchInput").value.toLowerCase().trim();
    const filterValue = document.getElementById("statusFilter").value;
    
    const filtered = campusItemsDatabase.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchText) || item.description.toLowerCase().includes(searchText);
        const matchesStatus = (filterValue === "ALL") || (item.status === filterValue);
        
        return matchesSearch && matchesStatus;
    });
    
    displayItems(filtered);
}

// Handle Form Submission
function submitNewItem(event) {
    event.preventDefault();
    
    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const title = document.getElementById("itemName").value.trim();
    const status = document.getElementById("itemStatus").value;
    const desc = document.getElementById("itemDesc").value.trim();
    
    // Basic Mobile Number Validation (From project criteria rules)
    if (phone.length !== 10 || isNaN(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // Add new object into our data list
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${today.getFullYear()}`;
    
    const newItem = {
        id: campusItemsDatabase.length + 1,
        title: title,
        status: status,
        description: desc,
        name: name,
        email: email,
        date: formattedDate
    };
    
    campusItemsDatabase.unshift(newItem); // Add to the front of database
    
    // Refresh UI, reset fields and notify user
    displayItems(campusItemsDatabase);
    document.getElementById("reportForm").reset();
    
    // Show quick toast banner confirmation
    const toast = document.getElementById("successToast");
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
    
    // Switch view back to display items list
    showSection("items");
}