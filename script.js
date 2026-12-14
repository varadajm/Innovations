const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    // remove highlight from all tabs and hide all pages
    tabs.forEach(function (t) { t.classList.remove("active"); });
    pages.forEach(function (p) { p.classList.add("hidden"); });

    // highlight the clicked tab and show its page
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.remove("hidden");
  });
});