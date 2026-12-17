"use strict";

const VALID_USER = {
  username: "admin",
  password: "password123"
};

function initLogin() {
  const form = document.querySelector("#login-form");
  const usernameInput = document.querySelector("#uname");
  const passwordInput = document.querySelector("#pwd");
  const modal = document.querySelector(".modal");
  const closeBtn = document.querySelector(".modal button");

  
  if (!form || !usernameInput || !passwordInput || !modal || !closeBtn) return;

  modal.style.display = "none";

  form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    const correct =
      usernameInput.value.trim() === VALID_USER.username &&
      passwordInput.value === VALID_USER.password;

    if (correct) {
      window.location.href = "index.html";
    } else {
      modal.style.display = "block";
      passwordInput.value = "";
    }
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    passwordInput.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") modal.style.display = "none";
  });
}

function initSidebar() {
  const sidebar = document.querySelector(".nav-sidebar");
  const toggleBtn = document.querySelector(".btn-toggle-nav");

  
  if (!sidebar || !toggleBtn) return;

  const links = sidebar.querySelectorAll("a, span");
  let isOpen = false;

  function render() {
    toggleBtn.style.transform = isOpen ? "rotate(90deg)" : "rotate(0deg)";
    sidebar.style.width = isOpen ? "272px" : "50px";
    links.forEach((link) => {
      link.style.opacity = isOpen ? "1" : "0";
      link.style.pointerEvents = isOpen ? "auto" : "none";
    });
  }

  toggleBtn.addEventListener("click", () => {
    isOpen = !isOpen;
    render();
  });

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initLogin();
  initSidebar();
});