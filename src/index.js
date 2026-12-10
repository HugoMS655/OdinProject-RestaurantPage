import { drawHomePage } from "./modules/home.js";
import { drawAboutUs } from "./modules/aboutus.js";
import { drawMenuPage } from "./modules/menu.js";

const mainContent = document.querySelector("#content");

const headerNav = document.querySelector("#nav-menu");

headerNav.addEventListener("click", (event) => {
  if (event.target.classList.contains("header-btn")) {
    drawTabs(event.target.id);
  }
});

function drawTabs(id) {
  mainContent.innerHTML = ""; //to clean the content already present
  switch (id) {
    case "home-btn":
      drawHomePage(mainContent);
      break;
    case "menu-btn":
      drawMenuPage(mainContent);
      break;
    case "about-btn":
      drawAboutUs(mainContent);
      break;
    case "crew-btn":
      break;
    case "gallery-btn":
      break;
    case "contact-btn":
      break;
    case "redacted-btn":
      break;
  }
}

drawTabs("home-btn");
