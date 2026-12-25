const starLayer = document.getElementById("stars");
for (let i = 0; i < 110; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.opacity = Math.random();
  starLayer.appendChild(star);
}

const memories = [
  "A moment to remember", "The happiest little memory", "One for the storybook",
  "A day full of laughter", "Our kind of chaos", "A favourite moment",
  "A memory I will keep", "Good times, always", "A little piece of happiness",
  "The smiles say it all", "One more beautiful memory", "Forever grateful",
  "The moments that matter", "A friendship snapshot", "Here's to many more"
];

const gallery = document.getElementById("gallery");
memories.forEach((caption, index) => {
  const card = document.createElement("article");
  card.className = "photo-card";
  card.style.setProperty("--tilt", `${(index % 2 ? 1 : -1) * (index % 3 + 1)}deg`);
  const img = document.createElement("img");
  img.src = `photos/photo${index + 1}.jpg`;
  img.alt = caption;
  img.onerror = () => card.remove();
  const label = document.createElement("p");
  label.textContent = caption;
  card.append(img, label);
  gallery.appendChild(card);
});

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("mainContent").classList.remove("hidden");
  document.getElementById("mainContent").scrollIntoView({ behavior: "smooth" });
});

const letterContent = `I don't know if I say this often enough, but I am genuinely grateful to have you in my life.

Thank you for the laughs, the random conversations, the memories and all those little moments that became special just because you were part of them. Friendship is not always about big promises. Sometimes it is simply about having someone who makes an ordinary day better.

As 2027 begins, I hope you get every opportunity you have been wishing for. I hope you find courage on difficult days, peace when things feel confusing, and a hundred reasons to smile. Never stop believing in yourself or the dreams you carry.

No matter how busy life gets or how much things change, I will always be thankful for this friendship. Here's to more memories, more laughter and another year of being there for each other.

Happy New Year, Prince. May 2027 be kind to you. ♡`;

const modal = document.getElementById("letterModal");
function openLetter() {
  document.getElementById("letterText").textContent = letterContent;
  modal.classList.remove("hidden");
}
function closeLetter() { modal.classList.add("hidden"); }
document.getElementById("letterBtn").addEventListener("click", openLetter);
document.getElementById("envelope").addEventListener("click", openLetter);
document.getElementById("envelope").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") openLetter();
});
document.getElementById("closeModal").addEventListener("click", closeLetter);
modal.addEventListener("click", e => { if (e.target === modal) closeLetter(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLetter(); });

document.getElementById("celebrateBtn").addEventListener("click", () => {
  document.getElementById("finalMessage").textContent =
    "May all your wishes find their way to you. Happy 2027, Prince! ✨";
  for (let i = 0; i < 45; i++) {
    const spark = document.createElement("span");
    spark.textContent = ["✦", "✧", "•", "★"][i % 4];
    spark.style.cssText = `position:fixed;z-index:20;left:${Math.random()*100}vw;top:${Math.random()*75}vh;color:#e8c77b;font-size:${12+Math.random()*22}px;pointer-events:none;animation:fall ${1+Math.random()*2}s ease-out forwards`;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 3000);
  }
});
const style = document.createElement("style");
style.textContent = "@keyframes fall{to{transform:translateY(120px) rotate(240deg);opacity:0}}";
document.head.appendChild(style);
