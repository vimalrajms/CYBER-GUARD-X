"use strict";

/* =====================================
   CYBER GUARD X - MAIN DASHBOARD
   ===================================== */

let isTamil = false;
let currentTool = "";
let currentDevice = "windows";

/* =====================================
   MODULE DESCRIPTIONS
   ===================================== */

const descriptions = {
  "Phishing Detector": [
    "Check suspicious URLs for common phishing warning signs. The URL is analysed locally and is never opened.",
    "சந்தேகமான URL-களில் Phishing அறிகுறிகள் உள்ளனவா என்று உங்கள் சாதனத்திலேயே சரிபார்க்கலாம். URL திறக்கப்படாது."
  ],

  "Deepfake Checker": [
    "Learn about media authenticity analysis. Automated image and video analysis is planned for a later phase.",
    "படம் மற்றும் வீடியோ நம்பகத்தன்மை ஆய்வு பற்றி அறியுங்கள். தானியங்கி ஆய்வு பின்னர் உருவாக்கப்படும்."
  ],

  "File Protection": [
    "Generate and compare SHA-256 hashes to help identify file changes.",
    "கோப்பில் மாற்றம் ஏற்பட்டதா என்பதை SHA-256 மூலம் ஒப்பிட உதவும்."
  ],

  "Login Security": [
    "Explore secure authentication, password hashing, session safety and two-factor authentication.",
    "பாதுகாப்பான உள்நுழைவு, கடவுச்சொல் பாதுகாப்பு மற்றும் 2FA பற்றி அறியுங்கள்."
  ],

  "App Privacy Checker": [
    "Understand common mobile permissions such as camera, microphone, contacts and location.",
    "Camera, Microphone, Contacts, Location போன்ற அனுமதிகளைப் புரிந்துகொள்ளுங்கள்."
  ],

  "Scam Awareness Center": [
    "Learn warning signs in fake payment messages, online shopping scams and suspicious requests.",
    "போலி பணப்பரிவர்த்தனை செய்திகள் மற்றும் ஆன்லைன் மோசடிகளின் அறிகுறிகளை அறியுங்கள்."
  ],

  "Password Health Checker": [
    "A local password-strength estimator will provide suggestions without sending the password to a server.",
    "கடவுச்சொல்லை server-க்கு அனுப்பாமல் உங்கள் சாதனத்திலேயே அதன் வலிமையை மதிப்பிட உதவும்."
  ],

  "Cyber Help Center": [
    "Find safety guidance and official cybercrime reporting resources.",
    "பாதுகாப்பு வழிகாட்டுதல்களையும் அதிகாரப்பூர்வ சைபர் குற்றப் புகார் வளங்களையும் அறியுங்கள்."
  ],

  "CAMSHIELD": [
    "CAMSHIELD explains camera permission and activity information available from your operating system. It cannot read every app's complete camera history.",
    "உங்கள் Operating System வழங்கும் கேமரா அனுமதி மற்றும் பயன்பாட்டுத் தகவல்களை CAMSHIELD விளக்கும். எல்லா செயலிகளின் முழு கேமரா வரலாற்றையும் இதனால் படிக்க முடியாது."
  ],

  "CYBER AI GUIDE": [
    "Describe your technical problem in Tamil, English or Tanglish. This prototype gives basic guided suggestions.",
    "உங்கள் தொழில்நுட்பப் பிரச்சினையை தமிழ், ஆங்கிலம் அல்லது Tanglish-ல் சொல்லுங்கள். இந்த ஆரம்ப மாதிரி அடிப்படை வழிகாட்டுதலை வழங்கும்."
  ]
};

/* =====================================
   MODULE TRANSLATIONS
   ===================================== */

const translations = {
  "Phishing Detector": "பிஷிங் இணைப்பு சரிபார்ப்பு",
  "Deepfake Checker": "டீப்ஃபேக் சரிபார்ப்பு",
  "File Protection": "கோப்பு பாதுகாப்பு",
  "Login Security": "உள்நுழைவு பாதுகாப்பு",
  "App Privacy Checker": "செயலி தனியுரிமை சரிபார்ப்பு",
  "Scam Awareness Center": "மோசடி விழிப்புணர்வு மையம்",
  "Password Health Checker": "கடவுச்சொல் பாதுகாப்பு சரிபார்ப்பு",
  "Cyber Help Center": "சைபர் உதவி மையம்",
  "CAMSHIELD": "கேம்ஷீல்டு",
  "CYBER AI GUIDE": "சைபர் AI வழிகாட்டி"
};

/* =====================================
   UI LABELS
   ===================================== */

const labels = {
  camTitle: [
    "Camera Privacy Overview",
    "கேமரா தனியுரிமை விவரம்"
  ],

  camNote: [
    "Choose your device and review the operating system's privacy settings.",
    "உங்கள் சாதனத்தைத் தேர்ந்தெடுத்து Operating System தனியுரிமை அமைப்புகளைப் பாருங்கள்."
  ],

  device: ["Device", "சாதனம்"],

  windows: ["Windows PC", "Windows கணினி"],

  android: ["Android Mobile", "Android மொபைல்"],

  openSettings: [
    "How to check camera privacy",
    "கேமரா தனியுரிமையை எப்படிச் சரிபார்ப்பது"
  ],

  windowsSteps: [
    "Windows: Open Settings → Privacy → Camera. Review camera access and activity indicators available on your Windows version.",
    "Windows: Settings → Privacy → Camera திறக்கவும். உங்கள் Windows பதிப்பில் கிடைக்கும் Camera access மற்றும் activity தகவல்களைப் பாருங்கள்."
  ],

  androidSteps: [
    "Android: Open Settings → Privacy → Privacy Dashboard → Camera. Menu names may vary by device.",
    "Android: Settings → Privacy → Privacy Dashboard → Camera திறக்கவும். Menu பெயர்கள் மாறலாம்."
  ],

  aiWelcome: [
    "Hello! I'm CYBER AI GUIDE. Tell me what problem you're facing. Please don't share passwords, OTPs or private information.",
    "வணக்கம்! நான் CYBER AI GUIDE. உங்களுக்கு என்ன பிரச்சினை என்று சொல்லுங்கள். Password, OTP அல்லது தனிப்பட்ட தகவல்களைப் பகிர வேண்டாம்."
  ],

  problemPlaceholder: [
    "Example: My camera is not working...",
    "உதாரணம்: என்னுடைய கேமரா வேலை செய்யவில்லை..."
  ],

  send: [
    "Get guidance",
    "வழிகாட்டுதலைப் பெறு"
  ],

  privacy: [
    "Prototype helper: suggestions are general and may not fix every device.",
    "ஆரம்ப மாதிரி உதவி: இவை பொதுவான பரிந்துரைகள். எல்லா சாதனங்களிலும் தீர்வு கிடைக்கும் என உறுதி இல்லை."
  ]
};

/* =====================================
   LANGUAGE HELPER
   ===================================== */

function textFor(pair) {
  return pair[isTamil ? 1 : 0];
}

/* =====================================
   PHISHING DETECTOR NAVIGATION
   ===================================== */

function openStandaloneModule(name) {
  if (name === "Phishing Detector") {
    window.location.href = "modules/phishing-detector/index.html";
    return true;
  }

  return false;
}

/* =====================================
   OPEN MODULE
   ===================================== */

function openTool(name) {

  // Phishing Detector has its own HTML, CSS and JS.
  if (openStandaloneModule(name)) {
    return;
  }

  currentTool = name;

  const hero = document.querySelector(".hero");
  const sectionHeading = document.querySelector(".section-heading");
  const moduleGrid = document.getElementById("module-grid");
  const panel = document.getElementById("tool-panel");

  if (!hero || !sectionHeading || !moduleGrid || !panel) {
    console.error("Dashboard elements are missing.");
    return;
  }

  hero.hidden = true;
  sectionHeading.hidden = true;
  moduleGrid.hidden = true;

  panel.hidden = false;

  document.getElementById("panel-title").textContent =
    isTamil ? translations[name] || name : name;

  const desc = descriptions[name] || [
    "Module information will be added soon.",
    "இந்த கருவியின் விவரங்கள் விரைவில் சேர்க்கப்படும்."
  ];

  document.getElementById("panel-description").textContent =
    textFor(desc);

  renderModuleContent();

  panel.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.tool === name
    );
  });
}

/* =====================================
   SHOW DASHBOARD
   ===================================== */

function showDashboard() {

  const moduleGrid = document.getElementById("module-grid");
  const panel = document.getElementById("tool-panel");
  const hero = document.querySelector(".hero");
  const sectionHeading = document.querySelector(".section-heading");

  if (!moduleGrid || !panel || !hero || !sectionHeading) {
    return;
  }

  currentTool = "";

  moduleGrid.hidden = false;
  panel.hidden = true;
  hero.hidden = false;
  sectionHeading.hidden = false;

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.remove("active");
  });

  const homeButton = document.querySelector("[data-home]");

  if (homeButton) {
    homeButton.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =====================================
   CAMSHIELD MODULE
   ===================================== */

function renderCamshield() {

  const host = document.getElementById("module-content");

  const deviceOptions = [
    `<option value="windows" ${currentDevice === "windows" ? "selected" : ""}>${textFor(labels.windows)}</option>`,

    `<option value="android" ${currentDevice === "android" ? "selected" : ""}>${textFor(labels.android)}</option>`
  ].join("");

  host.innerHTML = `
    <div class="feature-box">

      <h3>${textFor(labels.camTitle)}</h3>

      <p>${textFor(labels.camNote)}</p>

      <label class="field-label" for="device-select">
        ${textFor(labels.device)}
      </label>

      <select id="device-select" class="input-field">
        ${deviceOptions}
      </select>

      <div class="info-box">

        <strong>${textFor(labels.openSettings)}</strong>

        <p id="camera-steps"></p>

      </div>

      <p class="small-muted">
        ${textFor(labels.privacy)}
      </p>

    </div>
  `;

  const select = document.getElementById("device-select");

  select.addEventListener("change", () => {

    currentDevice = select.value;

    renderCamshield();

  });

  document.getElementById("camera-steps").textContent =
    textFor(
      currentDevice === "windows"
        ? labels.windowsSteps
        : labels.androidSteps
    );
}

/* =====================================
   CYBER AI GUIDE
   ===================================== */

function getGuidance(message) {

  const value = message.toLowerCase();
  const tamil = isTamil;

  if (
    value.includes("camera") ||
    value.includes("கேமரா")
  ) {

    return tamil
      ? "கேமரா பிரச்சினையைச் சரிபார்ப்போம்:\n1. Camera Permission ON-ல் உள்ளதா பாருங்கள்.\n2. Camera-வைப் பயன்படுத்தும் மற்ற செயலிகளை மூடுங்கள்.\n3. சாதனத்தை Restart செய்து முயற்சிக்கவும்.\n4. இன்னும் பிரச்சினை இருந்தால் Camera settings மற்றும் app updates-ஐச் சரிபார்க்கவும்."

      : "Let's check the camera issue:\n1. Check camera permission.\n2. Close other apps that may be using the camera.\n3. Restart the device and try again.\n4. Review camera settings and app updates.";
  }

  if (
    value.includes("wifi") ||
    value.includes("wi-fi") ||
    value.includes("இணையம்") ||
    value.includes("வைஃபை")
  ) {

    return tamil
      ? "Wi-Fi பிரச்சினையைச் சரிபார்ப்போம்:\n1. Wi-Fi ON-ல் உள்ளதா பாருங்கள்.\n2. Airplane Mode OFF-ல் உள்ளதா உறுதிசெய்யுங்கள்.\n3. Router பிரச்சினை இருந்தால் வீட்டிலுள்ள பொறுப்பானவரின் உதவியைப் பெறுங்கள்.\n4. வேறு சாதனத்திலும் அதே பிரச்சினையா என்று பாருங்கள்."

      : "Let's troubleshoot Wi-Fi:\n1. Confirm Wi-Fi is turned on.\n2. Make sure Airplane Mode is off.\n3. Ask a trusted adult for help with the router.\n4. Check whether another device has the same issue.";
  }

  if (
    value.includes("slow") ||
    value.includes("hang") ||
    value.includes("மெதுவா")
  ) {

    return tamil
      ? "சாதனம் மெதுவாக இருந்தால்:\n1. தேவையில்லாத Apps-ஐ மூடுங்கள்.\n2. சாதனத்தை Restart செய்யுங்கள்.\n3. Storage இடம் போதுமானதா பாருங்கள்.\n4. நம்பகமான System Updates உள்ளதா சரிபார்க்கவும்."

      : "If your device is slow:\n1. Close apps you are not using.\n2. Restart the device.\n3. Check available storage.\n4. Review trusted system updates.";
  }

  return tamil
    ? "உதவுகிறேன்! பிரச்சினையை இன்னும் தெளிவாகச் சொல்லுங்கள். எந்த சாதனம் (Windows அல்லது Android)? Password அல்லது OTP பகிர வேண்டாம்."

    : "I'll try to help. Please describe the problem more clearly. Are you using Windows or Android? Do not share passwords or OTPs.";
}

/* =====================================
   CHAT MESSAGE
   ===================================== */

function addChatMessage(message, sender) {

  const log = document.getElementById("chat-log");

  if (!log) return;

  const item = document.createElement("div");

  item.className = `chat-message ${sender}`;

  item.textContent = message;

  log.appendChild(item);

  log.scrollTop = log.scrollHeight;
}

/* =====================================
   RENDER AI GUIDE
   ===================================== */

function renderAIGuide() {

  const host = document.getElementById("module-content");

  host.innerHTML = `
    <div class="ai-box">

      <div
        class="chat-log"
        id="chat-log"
        aria-live="polite"
      ></div>

      <form id="ai-form" class="chat-form">

        <input
          id="problem-input"
          class="input-field"
          type="text"
          maxlength="500"
          required
          placeholder="${textFor(labels.problemPlaceholder)}"
        >

        <button class="primary-button" type="submit">
          ${textFor(labels.send)}
        </button>

      </form>

      <p class="small-muted">
        ${textFor(labels.privacy)}
      </p>

    </div>
  `;

  addChatMessage(
    textFor(labels.aiWelcome),
    "assistant"
  );

  document.getElementById("ai-form").addEventListener(
    "submit",
    event => {

      event.preventDefault();

      const input = document.getElementById("problem-input");

      const message = input.value.trim();

      if (!message) return;

      addChatMessage(message, "user");

      addChatMessage(
        getGuidance(message),
        "assistant"
      );

      input.value = "";

      input.focus();

    }
  );
}

/* =====================================
   MODULE CONTENT RENDERER
   ===================================== */

function renderModuleContent() {

  const host = document.getElementById("module-content");

  if (!host) return;

  host.innerHTML = "";

  if (currentTool === "CAMSHIELD") {

    renderCamshield();

  } else if (currentTool === "CYBER AI GUIDE") {

    renderAIGuide();

  } else {

    const message = document.createElement("p");

    message.className = "small-muted";

    message.textContent = isTamil
      ? "இந்த Module-ன் செயல்பாடு அடுத்த கட்டத்தில் உருவாக்கப்படும்."
      : "This module will be developed in a later phase.";

    host.appendChild(message);
  }
}

/* =====================================
   NAVIGATION EVENTS
   ===================================== */

document.querySelectorAll("[data-tool]").forEach(button => {

  button.addEventListener("click", () => {

    openTool(button.dataset.tool);

  });

});

document.querySelectorAll("[data-home]").forEach(button => {

  button.addEventListener("click", showDashboard);

});

const backButton = document.getElementById("back-button");

if (backButton) {

  backButton.addEventListener("click", showDashboard);

}

/* =====================================
   LANGUAGE SWITCH
   ===================================== */

const languageToggle = document.getElementById("language-toggle");

if (languageToggle) {

  languageToggle.addEventListener("click", () => {

    isTamil = !isTamil;

    document.documentElement.lang =
      isTamil ? "ta" : "en";

    document.querySelectorAll("[data-en][data-ta]").forEach(element => {

      element.textContent = isTamil
        ? element.dataset.ta
        : element.dataset.en;

    });

    if (
      currentTool &&
      !document.getElementById("tool-panel").hidden
    ) {

      document.getElementById("panel-title").textContent =
        isTamil
          ? translations[currentTool] || currentTool
          : currentTool;

      const desc = descriptions[currentTool];

      if (desc) {

        document.getElementById("panel-description").textContent =
          textFor(desc);

      }

      renderModuleContent();

    }

  });

}

console.log("CYBER GUARD X Dashboard Loaded Successfully.");