let QA = document.querySelectorAll(".quesAndAns");

QA.forEach(item => {
    let btn = item.querySelector(".plus");

    btn.addEventListener("click", () => {
        item.classList.toggle("active");
        btn.textContent = btn.textContent === "+" ? "×" : "+";
    })
})