alert ("welcome to Quamar's Portfolio! Be Blessed");

document.addEventListener("DOMContentLoaded", () => {

  const menuList = document.getElementById("menu-list");

  const button = document.getElementById("show-special");
  const display = document.getElementById("daily-special");

  if(button && display){
    button.addEventListener("click", () => {
      const highlights = [
        "Technical Experience: Geek Squad Counter Intelligence Agent", 
        "Project: Personal Portfolio Website", 
        "Athletic Leadership: Track Team Co-Captain", 
        "Education: Computer Science and Business Management", 
        "Career Goal: IT Leadership and Management"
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
        e.preventDefult();
        alert("Thank You for your message!");
    });
  }
  
});
