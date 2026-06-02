// =========================
// TOPIC DATA
// =========================

const topics = [
    {
        title: "About",
        code: "01",
        symbol: "ID",
        label: "Profile",
        summary: "IT student who learns best by turning coursework ideas into working software.",
        details: [
            ["Focus", "Mobile apps, interactive web experiences, browser games, and practical student tools."],
            ["Looking For", "An internship where I can contribute, learn from real development work, and keep improving through feedback."],
            ["Working Style", "Project-focused, curious, and comfortable learning by building features until they work properly."]
        ]
    },
    {
        title: "Education",
        code: "02",
        symbol: "ED",
        label: "Academic",
        summary: "Diploma in Information Technology student at KPTM Batu Pahat with a strong academic foundation.",
        details: [
            ["Institution", "KPTM Batu Pahat"],
            ["Program", "Diploma in Information Technology"],
            ["CGPA", "3.87"],
            ["Strengths", "Java Programming, Mobile Development, Database Systems, Web Development, and Software Engineering."]
        ]
    },
    {
        title: "Skills",
        code: "03",
        symbol: "SK",
        label: "Toolkit",
        summary: "A practical stack for building Android apps, web interfaces, and database-backed systems.",
        details: [
            ["Core Programming", "Java, Kotlin, JavaScript, HTML, and CSS."],
            ["Mobile and Backend", "Android Studio, Firebase Authentication, Firestore, and Firebase Storage."],
            ["Workflow Tools", "VS Code, GitHub, and Figma."],
            ["Currently Learning", "REST APIs, deployment, backend systems, and full-stack project structure."]
        ]
    },
    {
        title: "Journey",
        code: "04",
        symbol: "JR",
        label: "Progress",
        summary: "A path from programming fundamentals into Android development, browser games, and portfolio presentation.",
        details: [
            ["Foundation", "Started with programming fundamentals, then moved into Android development and database-backed applications."],
            ["Main Project", "StudySync helped me connect authentication, Firestore data, file storage, task tracking, and user roles inside one app."],
            ["Browser Practice", "Assignment Rush helped me practice JavaScript logic, DOM interaction, collision detection, timers, and gameplay."],
            ["Next Step", "This portfolio presents my work while I continue improving frontend design and software presentation."]
        ]
    },
    {
        title: "Contact",
        code: "05",
        symbol: "@",
        label: "Reach",
        summary: "Open to internship opportunities in software development and other IT-related roles.",
        details: [
            ["Email", "zulkarnaiem03@gmail.com"],
            ["Phone", "+60 19 252 7895"],
            ["GitHub", "github.com/ZulCodesss"],
            ["Availability", "Software development, mobile development, web development, QA testing, IT support, and other IT-related internship opportunities."],
            ["Preferred Fit", "Roles involving code, applications, databases, testing, or real user-facing systems."]
        ]
    }
];

// Default active topic index
let activeIndex = 0;

// =========================
// HTML ELEMENTS
// =========================

const topicCarousel = document.querySelector(".topic-carousel");
const topicIndicators = document.querySelector(".topic-indicators");
let topicCards = [];

const modal = document.getElementById("topicModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");
const modalCloseDelay = 260;
let openModalElement = null;

function finishArchiveLoad() {
  const loader = document.getElementById("archiveLoader");

  window.setTimeout(function () {
    if (loader) {
      loader.classList.add("is-hidden");
    }

    document.body.classList.remove("is-loading");
  }, 1050);
}

function showModal(modalElement) {
    window.clearTimeout(modalElement.closeTimer);
    modalElement.classList.remove("modal-closing");
    modalElement.classList.remove("modal-open");
    modalElement.style.display = "flex";
    modalElement.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-active");
    openModalElement = modalElement;

    window.requestAnimationFrame(function () {
        modalElement.classList.add("modal-open");
    });
}

function hideModal(modalElement) {
    if (modalElement.style.display === "none") {
        return;
    }

    modalElement.classList.remove("modal-open");
    modalElement.classList.add("modal-closing");

    window.clearTimeout(modalElement.closeTimer);
    modalElement.closeTimer = window.setTimeout(function () {
        modalElement.style.display = "none";
        modalElement.classList.remove("modal-closing");
        modalElement.setAttribute("aria-hidden", "true");

        if (!document.querySelector(".modal[aria-hidden='false']")) {
          document.body.classList.remove("modal-active");
          openModalElement = null;
        }
    }, modalCloseDelay);
}

// =========================
// HELPER FUNCTION
// =========================

function getCircularIndex(index) {
  if (index < 0) {
    return topics.length - 1;
  }

  if (index >= topics.length) {
    return 0;
  }

  return index;
}

// =========================
// UPDATE CAROUSEL
// =========================

function updateCarousel() {
  topicCards.forEach(function (card, index) {
    const topic = topics[index];
    const offset = getShortestOffset(index, activeIndex);

    renderTopicCard(card, topic);
    card.className = "topic-card " + getOrbitSlot(offset);
    card.setAttribute("aria-current", index === activeIndex ? "true" : "false");
  });

  updateTopicIndicators();
}

function renderTopicCard(card, topic) {
  card.innerHTML = `
    <span class="topic-code">${topic.code}</span>
    <span class="topic-name">${topic.title}</span>
    <span class="topic-label">${topic.label}</span>
  `;
  card.setAttribute("aria-label", topic.title + " topic");
}

function createTopicCards() {
  topics.forEach(function (topic, index) {
    const card = document.createElement("button");
    card.className = "topic-card";
    card.type = "button";

    card.addEventListener("click", function () {
      if (index === activeIndex) {
        openModal(topics[activeIndex]);
        return;
      }

      activeIndex = index;
      updateCarousel();
    });

    topicCarousel.appendChild(card);
    topicCards.push(card);
  });
}

function getShortestOffset(index, currentIndex) {
  let offset = index - currentIndex;
  const half = Math.floor(topics.length / 2);

  if (offset > half) {
    offset -= topics.length;
  }

  if (offset < -half) {
    offset += topics.length;
  }

  return offset;
}

function getOrbitSlot(offset) {
  if (offset === 0) {
    return "orbit-active";
  }

  if (offset === -1) {
    return "orbit-left";
  }

  if (offset === 1) {
    return "orbit-right";
  }

  if (offset === -2) {
    return "orbit-bottom-left";
  }

  return "orbit-bottom-right";
}

function createTopicIndicators() {
  topics.forEach(function (topic, index) {
    const indicator = document.createElement("button");
    indicator.className = "topic-dot";
    indicator.type = "button";
    indicator.setAttribute("aria-label", topic.title);

    indicator.addEventListener("click", function () {
      if (carouselAnimating || index === activeIndex) {
        return;
      }

      activeIndex = index;
      updateCarousel();
    });

    topicIndicators.appendChild(indicator);
  });
}

function updateTopicIndicators() {
  const indicators = topicIndicators.querySelectorAll(".topic-dot");

  indicators.forEach(function (indicator, index) {
    const isActive = index === activeIndex;
    indicator.classList.toggle("active-dot", isActive);
    indicator.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

// =========================
// OPEN MODAL
// =========================

function openModal(topic) {
    modalTitle.textContent = topic.title;
    modalText.innerHTML = `
      <p class="topic-summary">${topic.summary}</p>
      <div class="topic-detail-grid">
        ${topic.details.map(function (detail) {
          return `
            <article class="topic-detail">
              <span>${detail[0]}</span>
              <p>${detail[1]}</p>
            </article>
          `;
        }).join("")}
      </div>
    `;

    modalTitle.classList.add("report-title");
    showModal(modal);
}

// =========================
// CARD EVENTS
// =========================

let carouselAnimating = false;

function rotateCarousel(direction) {
  if (carouselAnimating) {
    return;
  }

  carouselAnimating = true;
  topicCarousel.classList.add("is-rotating");

  window.setTimeout(function () {
    activeIndex = getCircularIndex(activeIndex + (direction === "next" ? 1 : -1));
    updateCarousel();

    window.setTimeout(function () {
      topicCarousel.classList.remove("is-rotating");
      carouselAnimating = false;
    }, 520);
  }, 0);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && openModalElement) {
    hideModal(openModalElement);
    return;
  }

  if (openModalElement) {
    return;
  }

  if (event.key === "ArrowLeft") {
    rotateCarousel("previous");
  }

  if (event.key === "ArrowRight") {
    rotateCarousel("next");
  }
});

function wirePointerGlow() {
  document.querySelectorAll(".project-entry, .topic-card").forEach(function (element) {
    element.addEventListener("pointermove", function (event) {
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--mx", event.clientX - rect.left + "px");
      element.style.setProperty("--my", event.clientY - rect.top + "px");
    });
  });
}

// =========================
// CLOSE MODAL
// =========================

closeModal.addEventListener("click", function () {
  hideModal(modal);
});

document.querySelectorAll(".modal").forEach(function (modalElement) {
    modalElement.addEventListener("click", function (event) {
        if (event.target === modalElement) {
            hideModal(modalElement);
        }
    });
});

// Run once when page loads
finishArchiveLoad();
createTopicCards();
createTopicIndicators();
updateCarousel();
wirePointerGlow();

function openStudySync(){

    showModal(document.getElementById("studySyncModal"));
}

function closeStudySync(){

    hideModal(document.getElementById("studySyncModal"));
}

function openAssignmentRush(){

    showModal(document.getElementById("assignmentRushModal"));
}

function closeAssignmentRush(){

    hideModal(document.getElementById("assignmentRushModal"));
}

function openFutureGame(){

    showModal(document.getElementById("futureGameModal"));
}

function closeFutureGame(){

    hideModal(document.getElementById("futureGameModal"));
}
