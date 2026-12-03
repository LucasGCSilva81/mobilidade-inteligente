const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

});

const hiddenElements =
    document.querySelectorAll(".hidden");

hiddenElements.forEach((element) => {
    observer.observe(element);
});

const chatButton = document.getElementById("chat-button");
const chatBox = document.getElementById("chat-box");

chatButton.addEventListener("click", () => {
    if (chatBox.style.display === "block") {

        chatBox.style.display = "none";

    } else {

        chatBox.style.display = "block";

    }

});

