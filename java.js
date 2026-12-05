const $ = (id) => document.getElementById(id);
 
const welcome = $("welcome");
const magazine = $("magazine");
const header = document.querySelector(".site-header");
const menuToggle = $("menuToggle");
const mainNav = $("mainNav");
const progress = $("progress");
 
// ENTER BUTTON
$("enterButton").addEventListener("click", () => {
    welcome.classList.add("leaving");
 
    setTimeout(() => {
        welcome.hidden = true;
        header.hidden = false;
        magazine.hidden = false;
        window.scrollTo(0, 0);
    }, 450);
});
 
// MOBILE MENU
function setMenu(open) {
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
}
 
menuToggle.addEventListener("click", () => setMenu(!mainNav.classList.contains("open")));
 
mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});
 
// BACK TO TOP
$("topButton").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
 
// READING PROGRESS BAR
window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = max > 0 ? (window.scrollY / max) * 100 + "%" : "0";
}, { passive: true });
 
// HIGHLIGHT THE MENU LINK OF THE SECTION ON SCREEN
const navLinks = [...mainNav.querySelectorAll("a")];
const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
 
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
 
    navSections.forEach((section) => observer.observe(section));
}
 
// CLOSE THE MOBILE MENU WITH ESC OR WHEN TAPPING OUTSIDE
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
});
document.addEventListener("click", (e) => {
    if (mainNav.classList.contains("open") && !header.contains(e.target)) setMenu(false);
});
 
