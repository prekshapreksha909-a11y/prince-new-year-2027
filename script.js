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
  "A moment to remember my prince", "The happiest little memory", "The moments that matter your princess..!!",
  "A day full of laughter with you..!!", "Our kind of chaos", "Forever grateful for ur love..!!",
  "A memory I will keep in my heart", "Thank you for tolerating me.. ", "A little piece of happiness",
  "The smiles say it all", "One more beautiful memory", "Forever grateful for ur love..!!",
  "The moments that matter your princess..!!", "A friendship snapshot", "Here's to many more"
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

const letterContent = `💌 Dear Prince,

As we step into another year, I just want to tell you something that maybe I don't express properly every time. 🥹❤️

You are not just a person in my life. You are my happiness, my comfort, my strength and my favourite part of every day. Honestly, you mean more to me than words could ever explain. Your smile, your care, the way you talk to me, the way you make me feel safe and even your little things mean so much to me. 🫶🏻✨

Sometimes, I wonder how one person can become so important that their happiness starts feeling like your own. That's exactly what you are to me. You are my everything. ❤️

And listen, one small warning! 😂 You are stuck with me now. No return, no exchange, no refund policy! 🤭 Even if you get irritated with me, you'll still have to tolerate my nonsense, my endless talks and my silly questions. Because unfortunately for you, your princess comes with a lifetime subscription! 😂👑💗

Sometimes I'll annoy you, sometimes I'll act childish, sometimes I'll fight with you for silly reasons, but remember, behind all that drama is a heart that loves you more than you know. 🥺❤️

I don't know what the future has planned for us. There may be beautiful days, difficult days, misunderstandings and unexpected situations. But I want you to remember one thing: Whatever happens, I will be with you. I won't leave your hand just because life becomes difficult. I want to stand beside you, support you, understand you and choose you, even on the days when things aren't easy. 🤝❤️

I don't promise that every day will be perfect, but I promise that my care and love for you will always be genuine. I want to celebrate your happiness, support your dreams and be someone you can always come back to. 🫂💕

As 2027 begins, my biggest wish is to see you happy, successful and peaceful. I hope all your dreams come true. And I hope we get to create countless more memories together. 🌙✨

One last thing, Prince: Thank you for being you. Thank you for being such a beautiful part of my life. ❤️

New year, new memories, new dreams, but the same person I want beside me — YOU. 🥹💗

Happy New Year My Moonlight, my favourite person. I love you. ♾️

Forever yours,
From your Princess 👑❤️ ♡`;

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
    "May all your wishes find their way to you. This Sunshine will always be with uh. I promise whatever the situation comes I wont let uh go away from me, Let us begain this year with full of love and laughter. Happy 2027, Prince! ✨"
                                                    LOVE YOU JASTII...!!!;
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
