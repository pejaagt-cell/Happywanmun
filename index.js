const start = new Date("2026-07-04");

const timer = document.getElementById("time");

function update() {

    const now = new Date();

    const diff = now - start;

    const days = Math.floor(diff / 86400000);

    const hours = Math.floor(diff / 3600000) % 24;

    const mins = Math.floor(diff / 60000) % 60;

    timer.innerHTML = `${days} Days • ${hours} Hours • ${mins} Minutes`;

}

update();

setInterval(update, 1000);

const text = `Hai sayang.

ga kerasa ya...

Hari ini kita udah satu bulan bersama.

yah mungkin waktunya masih sebentar.

Tapi gatau kenapa, setiap hari dan malem sama kmu itu selalu terasa spesial.

Kaya ada sesuatu yang bikin hari hari aku tuh happy.

Makasih yah karena udah dateng di kehidupan aku ini, walau masih 1 bulan.

Terima kasih karena selalu membuat hariku lebih berwarna.

Walaupun berwarnanya karena kesel sama discord yng jelek ituu, 

salah satu dari kta ktduran, sama seneng jg karena masih ada orng yng nanya kabar aku hari ini

Semoga kita masih bisa membuat banyak cerita baru bersama.

Happy One Month.

❤️`;

document.getElementById("open").onclick = () => {

    document.querySelector(".card").style.display = "none";

    document.getElementById("letter").classList.remove("hidden");

    let i = 0;

    const typing = document.getElementById("typing");

    const interval = setInterval(() => {

        typing.innerHTML += text.charAt(i);

        i++;

        if (i >= text.length) {

            clearInterval(interval);

        }

    }, 35);

}

const particle = document.getElementById("particles");

for (let i = 0; i < 35; i++) {

    const s = document.createElement("div");

    s.className = "star";

    s.style.left = Math.random() * 100 + "vw";

    s.style.top = Math.random() * 100 + "vh";

    s.style.animationDelay = Math.random() * 7 + "s";

    particle.appendChild(s);

}