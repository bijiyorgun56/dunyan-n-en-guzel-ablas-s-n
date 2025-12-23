let started = false;

function surpriz() {
    document.getElementById("surprise").style.display = "block";

    if (!started) {
        document.getElementById("music").play();
        started = true;
    }

    efektYagmur("💖");
    efektYagmur("🌸");
    efektYagmur("✨");
    efektYagmur("🎉");
}

function efektYagmur(icon) {
    for (let i = 0; i < 20; i++) {
        const el = document.createElement("div");
        el.className = "star";
        el.innerText = icon;
        el.style.left = Math.random() * 100 + "vw";
        el.style.top = "-20px";
        el.style.fontSize = Math.random() * 15 + 20 + "px";
        document.body.appendChild(el);

        setTimeout(() => el.remove(), 4000);
    }
}

/* 📱 TELEFON SALLAMA */
let lastX, lastY, lastZ;
window.addEventListener("devicemotion", function (e) {
    let acc = e.accelerationIncludingGravity;
    if (!acc) return;

    if (lastX !== undefined) {
        let diff =
            Math.abs(acc.x - lastX) +
            Math.abs(acc.y - lastY) +
            Math.abs(acc.z - lastZ);

        if (diff > 25) {
            surpriz();
        }
    }

    lastX = acc.x;
    lastY = acc.y;
    lastZ = acc.z;
});
