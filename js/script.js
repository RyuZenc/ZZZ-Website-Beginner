document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
    });
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest("header") && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
    }
  });

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = document.querySelector("header").offsetHeight;
        const elementPosition = targetElement.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: elementPosition,
          behavior: "smooth",
        });

        navMenu.classList.remove("active");
      }
    });
  });

  const characterGrid = document.getElementById("characterGrid");
  const characters = [
    {
      name: "Hoshimi Miyabi",
      element: "Ice",
      role: "Anomaly",
      image: "images/Miyabi.webp",
    },
    {
      name: "Ellen Joe",
      element: "Ice",
      role: "Attacker",
      image: "images/Ellen.webp",
    },
    {
      name: "Evelyn",
      element: "Fire",
      role: "Attacker",
      image: "images/Evelyn.webp",
    },
    {
      name: "Yi Xuan",
      element: "Ether",
      role: "Rupture",
      image: "images/Yixuan.webp",
    },
    {
      name: "Astra Yao",
      element: "Ether",
      role: "Support",
      image: "images/Astra.webp",
    },
  ];

  if (characterGrid) {
    for (let i = 0; i < characters.length; i++) {
      const char = characters[i];
      const characterCard = document.createElement("div");
      characterCard.className = "character-card";

      characterCard.innerHTML =
        "<div class='character-image'><img src='" +
        char.image +
        "' alt='" +
        char.name +
        "' /></div>" +
        "<div class='character-info'>" +
        "<h4>" +
        char.name +
        "</h4>" +
        "<p>Agent " +
        char.element +
        " dengan role " +
        char.role +
        "</p>" +
        "<div class='character-tags'>" +
        "<span class='character-element'>" +
        char.element +
        "</span> " +
        "<span class='character-element' style='background: rgba(107, 255, 107, 0.2); color: #6bff6b;'>" +
        char.role +
        "</span>" +
        "</div>" +
        "</div>";

      characterGrid.appendChild(characterCard);
    }
  }

  const newsList = document.getElementById("newsList");
  const newsItems = [
    {
      date: "July 16, 2025",
      title: "Update Ver 2.1 Rilis!",
      summary: "Agent baru telah tersedia!",
    },
  ];

  if (newsList) {
    for (let i = 0; i < newsItems.length; i++) {
      const news = newsItems[i];
      const newsItem = document.createElement("div");
      newsItem.className = "news-item";

      newsItem.innerHTML =
        "<div class='news-date'>" +
        news.date +
        "</div>" +
        "<div class='news-title'>" +
        news.title +
        "</div>" +
        "<div class='news-summary'>" +
        news.summary +
        "</div>";

      newsList.appendChild(newsItem);
    }
  }
});
