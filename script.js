// JSON Data
fetch("data.json")
.then(response => response.json())
.then(data => {
    document.getElementById("bioText").innerText =
        data.name + " is a Turkish rapper. His real name is " +
        data.realname + ". He started his music career in " +
        data.career + ". His music style is " + data.style + ".";
});

// Scroll Animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".hidden").forEach(section => {
    observer.observe(section);
});

// Counter Animation
function animateValue(id, end) {
    let start = 0;
    let duration = 2000;
    let increment = end / (duration / 10);
    let obj = document.getElementById(id);

    let counter = setInterval(() => {
        start += increment;
        obj.innerText = Math.floor(start);
        if (start >= end) {
            obj.innerText = end;
            clearInterval(counter);
        }
    }, 10);
}

animateValue("views", 150);
animateValue("streams", 200);
animateValue("fans", 500);