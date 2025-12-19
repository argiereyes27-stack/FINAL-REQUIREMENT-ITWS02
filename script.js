if (localStorage.getItem("isLoggedIn") === "yes") {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("mainPage").style.display = "block";
}

function login() {
  var u = document.getElementById("username").value;
  var p = document.getElementById("password").value;

  if (u === "admin" && p === "1234") {
    localStorage.setItem("isLoggedIn", "yes");
    localStorage.setItem("user", u);

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
  } else {
    document.getElementById("loginMsg").innerText = "Invalid login";
  }
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");

  document.getElementById("mainPage").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("click", function(e) {
  if (e.target.classList.contains("more")) {
    e.target.parentElement.classList.toggle("show");
    e.target.innerText =
      e.target.innerText === " See more" ? " See less" : " See more";
  }
});
