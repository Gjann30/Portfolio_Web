const progress = document.getElementById("progress");
addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max ? (scrollY / max) * 100 : 0) + "%";
  },
  { passive: true },
);

const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));

const input = document.getElementById("resumeInput"),
  viewer = document.getElementById("viewer"),
  frame = document.getElementById("frame"),
  name = document.getElementById("resumeName"),
  status = document.getElementById("resumeStatus");
let url = null;
input.addEventListener("change", () => {
  const file = input.files[0];
  if (!file) return;
  if (file.type !== "application/pdf") {
    status.textContent = "Please choose a PDF resume.";
    input.value = "";
    return;
  }
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(file);
  frame.src = url;
  name.textContent = file.name;
  status.textContent =
    "Resume imported successfully. Previewed locally in your browser.";
  viewer.classList.remove("hidden");
  viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
document.getElementById("close").addEventListener("click", () => {
  viewer.classList.add("hidden");
  frame.src = "";
});
addEventListener("beforeunload", () => {
  if (url) URL.revokeObjectURL(url);
});
