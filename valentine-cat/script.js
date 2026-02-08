const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

let yesSize = 1;

noBtn.addEventListener("click", () => {
    // Make YES button bigger
    yesSize += 0.2;
    yesBtn.style.transform = `scale(${yesSize})`;

    // Move NO button randomly
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

yesBtn.addEventListener("click", () => {
    message.innerHTML = "YEEEYYYY!!! 😻💖 I knew it! Happy Valentine’s Day! Karon sabado ha set na yun 💐";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
});
