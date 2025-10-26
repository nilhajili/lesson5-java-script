const body = document.getElementById("body");
const darkmodeToggle = document.getElementById("darkmodeToggle");
const h1 = document.getElementById("h1");
const inputs = document.querySelectorAll("input");

darkmodeToggle.addEventListener("click", () => {
  body.classList.toggle("bg-black");
  h1.classList.toggle("text-white");
  const isDarkmodeActive = body.classList.contains("bg-black");
  inputs.forEach(input => {
    input.classList.toggle("bg-white", !isDarkmodeActive);
    input.classList.toggle("text-black", !isDarkmodeActive);
    input.classList.toggle("text-white", isDarkmodeActive);
    input.classList.toggle("border-zinc-300", !isDarkmodeActive);
    input.classList.toggle("border-zinc-600", isDarkmodeActive);
  });
  darkmodeToggle.innerText = isDarkmodeActive ? "Disable Darkmode" : "Enable Darkmode";
});
// darkmodeToggle.addEventListener("mouseover", () => {
//     darkmodeToggle.classList.add("bg-green-400")
// })

const firstnameInput = document.getElementById("firstnameInput")
const lastnameInput = document.getElementById("lastnameInput")
const emailInput = document.getElementById("emailInput")
const passwordInput = document.getElementById("passwordInput")

const registerBtn = document.getElementById("registerBtn")

registerBtn.addEventListener("click", (e) => {
    e.preventDefault()
    const userInfo = {
        firstname: firstnameInput.value,
        lastname: lastnameInput.value,
        email: emailInput.value,
        password: passwordInput.value
    }

    console.log(userInfo)
})

const showIcon = document.getElementById("showIcon");
const hideIcon = document.getElementById("hideIcon");

showIcon.addEventListener("click", () => {
    passwordInput.type = "text";
    showIcon.classList.add("hidden");
    hideIcon.classList.remove("hidden");
});

hideIcon.addEventListener("click", () => {
    passwordInput.type = "password";
    hideIcon.classList.add("hidden");
    showIcon.classList.remove("hidden");
});