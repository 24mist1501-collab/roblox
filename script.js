document.querySelectorAll(".send-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("메시지 전송 기능은 추후 구현됩니다.");
    });
});

document.querySelectorAll("nav a").forEach(item => {
    item.addEventListener("click", () => {
        document.querySelectorAll("nav a")
            .forEach(el => el.classList.remove("active"));

        item.classList.add("active");
    });
});