const myImage = document.getElementById("image-toggler");
const myButton = document.getElementById("ganti-pengguna-btn");
const myHeading = document.getElementById("my-heading");

myImage.onclick = function () {
  const mySrc = myImage.getAttribute("src");

  if (mySrc === "images/firefox.png") {
    myImage.setAttribute("src", "images/firefox1.png");
  } else {
    myImage.setAttribute("src", "images/firefox.png");
  }
};

function setUserName() {
  const myName = prompt("Silakan masukkan nama Anda.");

  if (!myName) {
    alert("Nama tidak boleh kosong. Silakan coba lagi.");
    setUserName();
    return;
  }

  localStorage.setItem("name", myName);
  myHeading.textContent = `Mozilla is cool, ${myName}!`;
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mozilla is cool, ${storedName}!`;
}

myButton.onclick = function () {
  setUserName();
};
