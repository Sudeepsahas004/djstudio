const btn= document.getElementById("menu-btn")
const menu=document.getElementById("menu")

btn.addEventListener("click",navToggle)

function navToggle(){
btn.classList.toggle("open")
menu.classList.toggle("flex")
menu.classList.toggle("hidden")
}


const menuLinks = menu.querySelectorAll("a");

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    // Close the menu
    btn.classList.remove("open");
    menu.classList.add("hidden");
    menu.classList.remove("flex");
  });
});