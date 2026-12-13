const dashboard = document.querySelector("#dashboard");
const registration = document.querySelector("#registration");
const navigationLinks = document.querySelectorAll(".nav-link");

function showView(view) {
  const isRegistration = view === "registration";
  dashboard.hidden = isRegistration;
  registration.hidden = !isRegistration;
  navigationLinks.forEach((link) => {
    if (link.dataset.view === view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = isRegistration
    ? "Pendaftaran Pasien | RME Klinik Sehat"
    : "RME Klinik Sehat | Dashboard";
  window.scrollTo(0, 0);
}

function syncViewWithHash() {
  showView(window.location.hash === "#pendaftaran" ? "registration" : "dashboard");
}

document.querySelectorAll("[data-open-registration]").forEach((button) => {
  button.addEventListener("click", () => {
    window.location.hash = "pendaftaran";
  });
});
window.addEventListener("hashchange", syncViewWithHash);
syncViewWithHash();

const form = document.querySelector("#patientForm");
const birthDateInput = document.querySelector("#birthDate");
const ageDisplay = document.querySelector("#ageDisplay");
const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

birthDateInput.max = todayString;

function calculateAge(dateString) {
  if (!dateString) return "";
  const [year, month, day] = dateString.split("-").map(Number);
  const birth = new Date(year, month - 1, day);
  if (
    birth.getFullYear() !== year ||
    birth.getMonth() !== month - 1 ||
    birth.getDate() !== day ||
    birth > new Date(today.getFullYear(), today.getMonth(), today.getDate())
  ) return "";

  let years = today.getFullYear() - year;
  let months = today.getMonth() - (month - 1);
  if (today.getDate() < day) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years === 0 && months === 0) return "Kurang dari 1 bulan";
  if (years === 0) return `${months} bulan`;
  if (months === 0) return `${years} tahun`;
  return `${years} tahun ${months} bulan`;
}

birthDateInput.addEventListener("input", () => {
  ageDisplay.textContent = calculateAge(birthDateInput.value) || "Tanggal tidak valid";
});

const painScore = document.querySelector("#painScore");
const painValue = document.querySelector("#painValue");
painScore.addEventListener("input", () => {
  painValue.value = `${painScore.value} / 10`;
  painValue.textContent = `${painScore.value} / 10`;
});

const result = document.querySelector("#formResult");
form.addEventListener("reset", () => {
  requestAnimationFrame(() => {
    ageDisplay.textContent = "Diisi dari tanggal lahir";
    painValue.value = "0 / 10";
    painValue.textContent = "0 / 10";
    result.hidden = true;
    result.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.hidden = false;
  if (!form.reportValidity()) {
    result.textContent = "Lengkapi kolom wajib dan pastikan tanggal lahir valid.";
    result.classList.add("error");
    return;
  }
  result.classList.remove("error");
  result.textContent = `Formulir ${document.querySelector("#patientName").value.trim()} lengkap untuk ditinjau. Data belum dikirim atau disimpan.`;
});
