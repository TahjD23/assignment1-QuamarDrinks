alert ("welcome to Quamar's Portfolio! Be Blessed");

document.addEventListener("DOMContentLoaded", () => {

  const menuList = document.getElementById("menu-list");

  const button = document.getElementById("show-special");
  const display = document.getElementById("daily-special");

  if(button && display){
    button.addEventListener("click", () => {
      const highlights = [
        "Captain of the Men's Jumps at Mount St. Joseph University", 
        "Double Major in Computer Science: Social Computing and Business: Management & Leadership",
        "Geek Squad Counter Intelligence Agent",
        "TQL IT Intern", 
        "Built this portfolio using HTML, CSS, and JavaScript (it was really hard)",
        "Favorite Game Series: Batman Arkham",
        "Interested in IT Leadership and Management", 
        "Based in Cincinnati, Ohio"
      ];

      const randomHighlight = highlights[Math.floor(Math.random() * highlights.length)];

      display.textContent = randomHighlight;
      
    });
    
  }

  if(menuList){
    const items = [
      "Meet Mar", 
      "Technical Experience", 
      "Projects", 
      "Athletic Leadership", 
      "Education and Beyond"
    ];

    items.forEach(item => {
      const li = document.createElement("li");
      li.className = "menu-item";
      li.textContent = item;
      menuList.appendChild(li);
      
    });
  }

  const toggleBtn = document.getElementById("toggle-mode");

  if(toggleBtn){
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("night-mode");

      toggleBtn.textContent = document.body.classList.contains("night-mode")
      ? "Switch to Day Mode" : "Switch to Night Mode";
      
    });
  }

  const form = document.getElementById("contactForm");

  if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Thank You for your message!");
    });
  }
  
});
