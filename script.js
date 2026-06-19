const btn = document.getElementById("sorryBtn");
const envelope = document.getElementById("envelope");

btn.addEventListener("click", () => {

envelope.classList.remove("hidden");

btn.innerHTML = "❤️ I Love You ❤️";

window.scrollTo({
top:document.body.scrollHeight,
behavior:"smooth"
});

});