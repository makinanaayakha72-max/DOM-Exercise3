"use strict";
const SELECTORS = {
  form: ["#login-form", "#loginForm", "form.login-form", "form"],
  username: ["username", "#email", "input[name='password']", "input[type='password']"],
   password: ["#password", "input[name='password']", "input[type='password']"],
  modal: ["#modal", "#error-modal", "#errorModal", ".modal"],
  modalClose: ["#close-modal", "#closeModal", ".close", ".modal .close-btn", ".modal button"],
  sidebar: ["#sidebar", ".sidebar", "nav"],
  toggleBtn: ["#toggle-btn", "#toggleBtn", ".toggle-btn", ".toggle", ".sidebar-toggle"],
  links: ["#sidebar a", ".sidebar a", "nav a"],
};

const VALID_USER = {
  username: "admin",
  password: "password123",
};

const SUCCESS_REDIRECT = "index.html";

const SIDEBAR_CLOSED_WIDTH = 50;
const SIDEBAR_OPEN_WIDTH = 272;

const TOGGLE_ROTATION_DEG = 90;

function findElement(selectorList) {
  for (const sel of selectorList) {
    const el = document.querySelector(sel);
    if (el) return el;
  }
  return null;
}


function findElements(selectorList) {
  for (const sel of selectorList) {
    const els = document.querySelectorAll(sel);
    if (els.length) return Array.from(els);
  }
  return[];

}

function showModal(modal) {
  if (!modal) return;
  modal.style.display = "block";
  modal.setAttribute("aria-hidden", "false");

}

function hideModal(modal){
  if (!modal) return;
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true")

}

function initModal(modal){
  if (!modal) return;


hideModal(modal);

const closeBtn = findElement(SELECTORS.modalClose);
if (closeBtn) {
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    hideModal(modal);
  });
}

window.addEventListener("click", (e) => {
  if (e.key === modal) hideModal(modal);
});


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideModal(modal);

});

}

function authenticate(username, password) {
  return (
    username.trim() === VALID_USER.username &&
    password === VALID_USER.password
  );
}


function initLoginForm(form,modal) {
  if (!form) return;
  
  const usernameInput = findElement(SELECTORS.username);
  const passwordInput = findElement(SELECTORS.password);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = usernameInput ? usernameInput.value : "";
    const password = passwordInput ? passwordInput.value : "";

    if (!username.trim() || !password) {
      showModal(modal);
      return;
    }


    if (authenticate(username, password)) {
      hideModal(modal);
      window.location.href = SUCCESS_REDIRECT;
    } else {
      showModal(modal);
      if (passwordInput){
        passwordInput.value = "";
        passwordInput.focus();
      }
    }
  });

  
}


function initSidebar (){
  const sidebar = findElement(SELECTORS.sidebar);
  const toggleBtn = findElement(SELECTORS.toggleBtn);
  const links = findElements(SELECTORS.links);

  if (!sidebar  || !toggleBtn) return;

  let isOpen = false;

  if (!sidebar.style.transition) sidebar.style.transition = "width 0.3s ease";
  if (!tooggleBtn.style.transition) toggleBtn.style.transition = "transform 0.3s ease";

  links.forEach((link) => {
    if (!link.style.transition) link.style.transition = "opacity 0.3s ease";
  });

  function render() {
    sidebar.style.width = (isOpen ? SIDEBAR_OPEN_WIDTH : SIDEBAR_CLOSED_WIDTH) + "px";
     links.forEach((link) => {
      link.style.opacity = isOpen ? "1" : "0";
      
      link.style.pointerEvents = isOpen ? "auto" : "none";
    });

    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  toggleBtn.addEventListener("click", () => {
    isOpen = !isOpen;
    render();
  });

  render(); 
}



document.addEventListener("DOMContentLoaded", () => {
  const modal = findElement(SELECTORS.modal);
  const form = findElement(SELECTORS.form);

  initModal(modal);
  initLoginForm(form, modal);
  initSidebar();
});
    
  

