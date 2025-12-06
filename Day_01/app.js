document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.images');

    // the exact order they appear visually in the circle:
    const targetIndex = {
        green: 0,   // item[2] = GREEN bin
        blue: 1,    // item[3] = BLUE bin
        red: 2,     // item[0] = RED bin
        yellow: 3   // item[1] = YELLOW bin
    };

    let currentIndex = 0;
    const total = 4;
    const step = 360 / total;
    let isAnimating = false;

    function rotateTo(index) {
        if (isAnimating) return;
        isAnimating = true;

        currentIndex = index;
        const angle = -index * step;

        container.style.transition = 'transform 0.9s cubic-bezier(.34,1.56,.64,1)';
        container.style.transform = `translate(-50%,50%) rotate(${angle}deg)`;

        // recoil wiggle
        setTimeout(() => {
            container.classList.remove('wiggle');
            void container.offsetWidth;
            container.classList.add('wiggle');
            setTimeout(() => isAnimating = false, 400);
        }, 200);
    }

    function rotateTo(index) {
    if (isAnimating) return;
    isAnimating = true;

    currentIndex = index;
    const angle = -index * step;
    container.style.setProperty("--angle", `${angle}deg`);

    // main rotation
    container.style.transition = "transform 0.9s cubic-bezier(.34,1.56,.64,1)";
    container.style.transform = `translate(-50%,50%) rotate(${angle}deg)`;

    // apply bounce AFTER main rotation ends
    setTimeout(() => {
        container.classList.remove("bounce");
        void container.offsetWidth; // restart animation
        container.classList.add("bounce");

        // allow next animation after bounce is done
        setTimeout(() => isAnimating = false, 900);
    }, 900);
}


    // buttons in the order they appear in HTML:
    const btns = document.querySelectorAll('.button-dust .dust img');

    btns[0].onclick = () => rotateTo(targetIndex.green);   // green button → green bin
    btns[1].onclick = () => rotateTo(targetIndex.blue);    // blue button → blue bin
    btns[2].onclick = () => rotateTo(targetIndex.red);     // red button → red bin
    btns[3].onclick = () => rotateTo(targetIndex.yellow);  // yellow button → yellow bin


    // auto rotate
    // setInterval(() => rotateTo((currentIndex + 1) % total), 3000);

document.addEventListener("DOMContentLoaded", () => {

    const btn = document.querySelector(".my-button");
    const page2 = document.getElementById("page-2");

    // Only lock scroll if user has not left page 1 before
    if (!sessionStorage.getItem("leftPage1")) {
        document.body.classList.add("scroll-lock");
    }

    // Button click → unlock + move
    btn.addEventListener("click", () => {
        document.body.classList.remove("scroll-lock");
        sessionStorage.setItem("leftPage1", "true");
        page2.scrollIntoView({ behavior: "smooth" });
    });

});

});
