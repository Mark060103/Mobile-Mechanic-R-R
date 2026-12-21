// Precios de referencia. Sustituir por tarifas reales antes de producción.
const WHATSAPP_NUMBER = "13052189761";

const translations = {
  es: {
    navHelp: "Pedir ayuda", navServices: "Servicios", navRequest: "Solicitar servicio", navLocation: "Ubicación",
    heroTitle: "Mecánica a domicilio en Miami", heroLead: "Diagnóstico y reparación móvil cuando el carro falla. Llegamos a tu ubicación y coordinamos todo por WhatsApp.", heroWhatsApp: "Solicitar por WhatsApp", heroServices: "Ver servicios",
    availableNow: "Disponible ahora · 24/7", dispatchMessage: "Despacho rápido disponible",
    filterAll: "Todos", filterDiagnostic: "Diagnóstico y Eléctrico", filterBrakes: "Frenos y Suspensión", filterMaintenance: "Mantenimiento",
    triageEyebrow: "TRIAJE RÁPIDO", triageTitle: "¿Qué le pasa a tu auto?",
    symptomNoStart: "No arranca / hace clic", symptomNoStartHint: "Prueba encender las luces. Si quedan débiles, revisa la batería.",
    symptomCheck: "Luz Check Engine", symptomCheckHint: "Evita viajes largos hasta identificar el código de falla.",
    symptomHeat: "Se sobrecalienta", symptomHeatHint: "Detén el motor si sube la temperatura. No abras el radiador caliente.",
    symptomBrake: "Ruido al frenar", symptomBrakeHint: "Reduce la velocidad y evita frenar a fondo hasta revisar los frenos.",
    symptomBattery: "Batería descargada", symptomBatteryHint: "Revisa si las luces están encendidas o la batería tiene corrosión.",
    symptomOther: "Otro problema", symptomOtherHint: "Describe el síntoma con detalle en el mensaje de WhatsApp.",
    coverageEyebrow: "Cobertura Miami-Dade", coverageTitle: "Zonas de servicio",
    step1Title: "Elige la falla", step1Text: "Selecciona un síntoma o envía tu ubicación.",
    step2Title: "Recibe una cotización", step2Text: "Coordina el servicio por WhatsApp.",
    step3Title: "El mecánico llega", step3Text: "Nuestro servicio móvil va hasta donde estás.",
    vehicleLabel: "Marca, modelo y año", vehiclePlaceholder: "Ej: Toyota Corolla 2018",
    serviceLabel: "Tipo de falla o servicio", selectOption: "Selecciona una opción",
    optionDiagnostic: "Diagnóstico de falla / escáner", optionBattery: "Cambio de batería o alternador", optionBrakes: "Pastillas y discos de freno", optionOil: "Cambio de aceite y filtros", optionSuspension: "Revisión de suspensión / arranque", optionOther: "Otra falla",
    locationLabel: "Zona o dirección en Miami", locationPlaceholder: "Ej: Brickell, Miami", shareGps: "Compartir ubicación GPS", sendWhatsApp: "Enviar solicitud por WhatsApp",
    baseEyebrow: "BASE EN MIAMI", locationTitle: "Servicio móvil disponible las 24 horas", everyDay: "Atención todos los días",
    vehicleError: "Escribe la marca, el modelo y el año del vehículo.", serviceError: "Selecciona el tipo de falla o servicio.", locationError: "Escribe la zona o dirección en Miami.", incomplete: "Completa los datos marcados para continuar.", opening: "Abriendo WhatsApp...",
    gpsLoading: "Obteniendo ubicación GPS...", gpsSuccess: "Ubicación GPS capturada.", gpsDenied: "Permiso de ubicación denegado. Escribe tu zona o dirección.", gpsUnavailable: "No se pudo obtener tu ubicación. Revisa el GPS y vuelve a intentarlo.",
    dispatchNight: "Despacho nocturno · coordinamos tu llegada", dispatchDay: "Despacho diurno · respuesta directa", dispatchEvening: "Despacho vespertino · disponibilidad 24/7",
    menuOpen: "Abrir menú", menuClose: "Cerrar menú"
  },
  en: {
    navHelp: "Get help", navServices: "Services", navRequest: "Request service", navLocation: "Location",
    heroTitle: "Mobile mechanic in Miami", heroLead: "On-site diagnosis and repair when your car fails. We come to your location and coordinate everything through WhatsApp.", heroWhatsApp: "Request on WhatsApp", heroServices: "View services",
    availableNow: "Available now · 24/7", dispatchMessage: "Fast dispatch available",
    filterAll: "All", filterDiagnostic: "Diagnostics & Electrical", filterBrakes: "Brakes & Suspension", filterMaintenance: "Maintenance",
    triageEyebrow: "QUICK TRIAGE", triageTitle: "What is happening with your car?",
    symptomNoStart: "Won't start / clicking", symptomNoStartHint: "Check the headlights. If they look weak, inspect the battery.",
    symptomCheck: "Check Engine light", symptomCheckHint: "Avoid long trips until the trouble code is identified.",
    symptomHeat: "Overheating", symptomHeatHint: "Stop the engine if temperature rises. Do not open a hot radiator.",
    symptomBrake: "Noise when braking", symptomBrakeHint: "Slow down and avoid hard braking until the brakes are inspected.",
    symptomBattery: "Dead battery", symptomBatteryHint: "Check for lights left on or corrosion around the battery.",
    symptomOther: "Other problem", symptomOtherHint: "Describe the symptom in detail in the WhatsApp message.",
    coverageEyebrow: "Miami-Dade coverage", coverageTitle: "Service areas",
    step1Title: "Choose the problem", step1Text: "Select a symptom or send your location.",
    step2Title: "Receive a quote", step2Text: "Coordinate the service through WhatsApp.",
    step3Title: "The mechanic arrives", step3Text: "Our mobile service goes to your location.",
    vehicleLabel: "Make, model and year", vehiclePlaceholder: "Example: Toyota Corolla 2018",
    serviceLabel: "Problem or service type", selectOption: "Select an option",
    optionDiagnostic: "Failure diagnosis / scanner", optionBattery: "Battery or alternator change", optionBrakes: "Brake pads and rotors", optionOil: "Oil and filter change", optionSuspension: "Suspension / starting inspection", optionOther: "Other issue",
    locationLabel: "Miami area or address", locationPlaceholder: "Example: Brickell, Miami", shareGps: "Share GPS location", sendWhatsApp: "Send request on WhatsApp",
    baseEyebrow: "MIAMI BASE", locationTitle: "Mobile service available 24 hours", everyDay: "Available every day",
    vehicleError: "Enter the vehicle make, model and year.", serviceError: "Select the problem or service type.", locationError: "Enter the Miami area or address.", incomplete: "Complete the marked fields to continue.", opening: "Opening WhatsApp...",
    gpsLoading: "Getting GPS location...", gpsSuccess: "GPS location captured.", gpsDenied: "Location permission denied. Enter your area or address.", gpsUnavailable: "Could not get your location. Check GPS and try again.",
    dispatchNight: "Night dispatch · we coordinate your arrival", dispatchDay: "Daytime dispatch · direct response", dispatchEvening: "Evening dispatch · 24/7 availability",
    menuOpen: "Open menu", menuClose: "Close menu"
  }
};

let currentLanguage = "es";
let capturedGpsLink = "";

function getDispatchMessage() {
  const hour = new Date().getHours();
  if (hour >= 22 || hour < 6) return translations[currentLanguage].dispatchNight;
  if (hour >= 6 && hour < 12) return translations[currentLanguage].dispatchDay;
  if (hour >= 18) return translations[currentLanguage].dispatchEvening;
  return translations[currentLanguage].dispatchDay;
}

function updateAvailability() {
  document.querySelector("[data-i18n='availableNow']").textContent = translations[currentLanguage].availableNow;
  document.querySelector("[data-i18n='dispatchMessage']").textContent = getDispatchMessage();
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) element.placeholder = translations[language][key];
  });

  document.querySelectorAll(".language-switch__button").forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  updateAvailability();

  const menuButton = document.querySelector(".nav__toggle");
  const menuOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-label", menuOpen ? translations[language].menuClose : translations[language].menuOpen);
}

document.querySelectorAll(".language-switch__button").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

const filters = document.querySelectorAll(".filter");
const serviceCards = document.querySelectorAll(".service-card");

filters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    filters.forEach((button) => {
      button.classList.remove("is-active");
      button.setAttribute("aria-pressed", "false");
    });

    filterButton.classList.add("is-active");
    filterButton.setAttribute("aria-pressed", "true");
    const category = filterButton.dataset.filter;

    serviceCards.forEach((card) => {
      const shouldShow = category === "todos" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !shouldShow);
      card.hidden = !shouldShow;
    });
  });
});

const menuButton = document.querySelector(".nav__toggle");
const menu = document.querySelector(".nav__menu");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? translations[currentLanguage].menuOpen : translations[currentLanguage].menuClose);
  menu.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", translations[currentLanguage].menuOpen);
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  });
});

const serviceSelect = document.querySelector("#service-type");
const triageHint = document.querySelector("[data-triage-hint]");

document.querySelectorAll(".symptom").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".symptom").forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
    const matchingOption = Array.from(serviceSelect.options).find((option) => option.dataset.i18n === button.dataset.option);

    if (matchingOption) matchingOption.selected = true;

    triageHint.textContent = button.querySelector("span").textContent;
  });
});

const gpsButton = document.querySelector("[data-gps-button]");
const gpsStatus = document.querySelector("[data-gps-status]");

if (gpsButton && "geolocation" in navigator) {
  gpsButton.addEventListener("click", () => {
    gpsButton.classList.add("is-loading");
    gpsButton.disabled = true;
    gpsStatus.classList.remove("is-error");
    gpsStatus.textContent = translations[currentLanguage].gpsLoading;

    navigator.geolocation.getCurrentPosition((position) => {
      const latitude = position.coords.latitude.toFixed(6);
      const longitude = position.coords.longitude.toFixed(6);
      capturedGpsLink = `https://maps.google.com/?q=${latitude},${longitude}`;
      gpsStatus.textContent = `${translations[currentLanguage].gpsSuccess} ${latitude}, ${longitude}`;
      gpsButton.classList.remove("is-loading");
      gpsButton.disabled = false;
    }, (error) => {
      gpsButton.classList.remove("is-loading");
      gpsButton.disabled = false;
      gpsStatus.classList.add("is-error");
      gpsStatus.textContent = error.code === error.PERMISSION_DENIED
        ? translations[currentLanguage].gpsDenied
        : translations[currentLanguage].gpsUnavailable;
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  });
} else if (gpsButton) {
  gpsButton.addEventListener("click", () => {
    gpsStatus.classList.add("is-error");
    gpsStatus.textContent = translations[currentLanguage].gpsUnavailable;
  });
}

const form = document.querySelector("#service-form");
const statusMessage = document.querySelector("[data-form-status]");

function setFieldError(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  if (message) {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", `${field.id}-error`);
    error.textContent = message;
  } else {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    error.textContent = "";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const vehicle = form.elements.vehicle;
  const service = form.elements.service;
  const location = form.elements.location;
  const fields = [vehicle, service, location];

  setFieldError(vehicle, vehicle.value.trim() ? "" : translations[currentLanguage].vehicleError);
  setFieldError(service, service.value ? "" : translations[currentLanguage].serviceError);
  setFieldError(location, location.value.trim() ? "" : translations[currentLanguage].locationError);

  const invalidField = fields.find((field) => field.getAttribute("aria-invalid") === "true");
  if (invalidField) {
    statusMessage.textContent = translations[currentLanguage].incomplete;
    invalidField.focus();
    return;
  }

  const labels = currentLanguage === "es"
    ? { intro: "Hola, necesito servicio de mecánica móvil.", vehicle: "Vehículo", service: "Servicio", location: "Ubicación", gps: "Ubicación GPS", question: "¿Está disponible para atenderme?" }
    : { intro: "Hello, I need mobile mechanic service.", vehicle: "Vehicle", service: "Service", location: "Location", gps: "GPS location", question: "Are you available to help?" };

  const messageLines = [
    labels.intro,
    `${labels.vehicle}: ${vehicle.value.trim()}`,
    `${labels.service}: ${service.value}`,
    `${labels.location}: ${location.value.trim()}`
  ];

  if (capturedGpsLink) messageLines.push(`${labels.gps}: ${capturedGpsLink}`);
  messageLines.push(labels.question);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join("\n"))}`;
  statusMessage.textContent = translations[currentLanguage].opening;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

const heroAction = document.querySelector(".hero__actions .btn--primary");
const actionBar = document.querySelector(".actionbar");

function updateActionBar() {
  if (!heroAction || !actionBar) return;
  const heroActionRect = heroAction.getBoundingClientRect();
  const showBar = heroActionRect.bottom < 0;
  actionBar.classList.toggle("is-visible", showBar);
}

window.addEventListener("scroll", updateActionBar, { passive: true });
window.addEventListener("resize", updateActionBar);
updateActionBar();

setInterval(updateAvailability, 60000);
updateAvailability();

document.querySelectorAll("[data-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});
