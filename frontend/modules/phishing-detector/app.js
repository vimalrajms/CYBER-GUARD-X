"use strict";

/* =====================================
   CYBER GUARD X
   AI PHISHING DETECTOR
   Independent Module JavaScript
===================================== */

const form = document.getElementById("phishing-form");
const urlInput = document.getElementById("phishing-url");

const scanButton = document.getElementById("scan-button");
const scannerStatus = document.getElementById("scanner-status");

const progressPanel = document.getElementById("analysis-progress");
const progressFill = document.getElementById("progress-fill");
const progressPercent = document.getElementById("progress-percent");
const progressMessage = document.getElementById("progress-message");

const resultCard = document.getElementById("result-card");
const resultStatus = document.getElementById("result-status");

const resultDomain = document.getElementById("result-domain");
const resultRisk = document.getElementById("result-risk");
const resultCount = document.getElementById("result-count");
const indicatorList = document.getElementById("indicator-list");

let scanInProgress = false;

/* =====================================
   TEXT TRANSLATION
===================================== */

const messages = {
    invalid: "Please enter a valid HTTP or HTTPS URL.",
    scanning: "ANALYSING URL...",
    complete: "ANALYSIS COMPLETE",
    high: "HIGH RISK INDICATORS FOUND",
    medium: "CAUTION - REVIEW THIS URL",
    low: "NO COMMON WARNING SIGNS FOUND",
    noWarnings: "No common warning indicators were detected.",
    disclaimer: "This is a basic local heuristic checker. It cannot guarantee that a website is safe."
};

/* =====================================
   URL VALIDATION
===================================== */

function validateURL(value) {

    const input = value.trim();

    if (!input || /\s/.test(input)) {
        return null;
    }

    const prepared = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(input)
        ? input
        : "https://" + input;

    try {

        const parsed = new URL(prepared);

        if (
            !["http:", "https:"].includes(parsed.protocol) ||
            !parsed.hostname ||
            !parsed.hostname.includes(".") ||
            parsed.hostname.startsWith(".") ||
            parsed.hostname.endsWith(".")
        ) {
            return null;
        }

        return parsed;

    } catch {

        return null;

    }
}

/* =====================================
   PHISHING ANALYSIS ENGINE
===================================== */

function analyseURL(parsedURL) {

    const host = parsedURL.hostname.toLowerCase();
    const fullURL = (
        host +
        parsedURL.pathname +
        parsedURL.search
    ).toLowerCase();

    const warnings = [];

    // 1. HTTPS CHECK

    if (parsedURL.protocol !== "https:") {

        warnings.push(
            "HTTPS encryption is not being used."
        );

    }

    // 2. IP ADDRESS CHECK

    const ipv4Pattern = /^(\d{1,3}\.){3}\d{1,3}$/;

    if (ipv4Pattern.test(host)) {

        const validIPv4 = host
            .split(".")
            .every(part => Number(part) >= 0 && Number(part) <= 255);

        if (validIPv4) {
            warnings.push(
                "The website uses an IP address instead of a normal domain."
            );
        }

    }

    // 3. UNUSUAL SUBDOMAIN CHECK

    const domainParts = host.split(".");

    if (domainParts.length >= 5) {

        warnings.push(
            "The domain contains an unusually large number of subdomains."
        );

    }

    // 4. SUSPICIOUS WORD CHECK

    const suspiciousWords = [
        "login",
        "verify",
        "verification",
        "password",
        "account",
        "secure",
        "update",
        "wallet",
        "gift",
        "claim",
        "banking",
        "signin"
    ];

    const foundWords = suspiciousWords.filter(word =>
        fullURL.includes(word)
    );

    if (foundWords.length >= 2) {

        warnings.push(
            "Multiple words commonly used in phishing lures were found."
        );

    }

    // 5. URL SHORTENER CHECK

    const shorteners = [
        "bit.ly",
        "tinyurl.com",
        "t.co",
        "is.gd",
        "cutt.ly",
        "shorturl.at"
    ];

    if (shorteners.includes(host)) {

        warnings.push(
            "The URL uses a shortening service that hides its final destination."
        );

    }

    // 6. PUNYCODE CHECK

    if (host.startsWith("xn--") || host.includes(".xn--")) {

        warnings.push(
            "The domain contains Punycode. Verify the domain spelling carefully."
        );

    }

    // 7. EMBEDDED CREDENTIALS CHECK

    if (parsedURL.username || parsedURL.password) {

        warnings.push(
            "The URL contains embedded username or password information."
        );

    }

    // 8. UNUSUAL PORT CHECK

    if (
        parsedURL.port &&
        !["80", "443"].includes(parsedURL.port)
    ) {

        warnings.push(
            "The URL uses a non-standard port number."
        );

    }

    // RISK LEVEL

    let risk = "LOW";

    if (warnings.length >= 3) {

        risk = "HIGH";

    } else if (warnings.length >= 1) {

        risk = "MEDIUM";

    }

    return {
        domain: host,
        warnings,
        risk
    };

}

/* =====================================
   RADAR SCAN ANIMATION
===================================== */

function runScanAnimation() {

    return new Promise(resolve => {

        let progress = 0;

        progressPanel.hidden = false;
        progressFill.style.width = "0%";
        progressPercent.textContent = "0%";

        scannerStatus.textContent = "SCANNING...";
        progressMessage.textContent = messages.scanning;

        scanButton.disabled = true;
        scanButton.style.opacity = "0.6";

        const interval = setInterval(() => {

            progress += Math.floor(Math.random() * 12) + 5;

            if (progress >= 100) {
                progress = 100;
            }

            progressFill.style.width = progress + "%";
            progressPercent.textContent = progress + "%";

            if (progress === 100) {

                clearInterval(interval);

                scannerStatus.textContent = messages.complete;

                scanButton.disabled = false;
                scanButton.style.opacity = "1";

                resolve();

            }

        }, 100);

    });

}

/* =====================================
   DISPLAY RESULT
===================================== */

function displayResult(result) {

    resultCard.hidden = false;

    resultStatus.className = "result-status";

    if (result.risk === "HIGH") {

        resultStatus.classList.add("high");
        resultStatus.textContent = messages.high;

    } else if (result.risk === "MEDIUM") {

        resultStatus.classList.add("medium");
        resultStatus.textContent = messages.medium;

    } else {

        resultStatus.classList.add("low");
        resultStatus.textContent = messages.low;

    }

    resultDomain.textContent = result.domain;
    resultRisk.textContent = result.risk;
    resultCount.textContent = result.warnings.length;

    indicatorList.replaceChildren();

    if (result.warnings.length === 0) {

        const item = document.createElement("li");
        item.textContent = messages.noWarnings;

        indicatorList.appendChild(item);

    } else {

        result.warnings.forEach((warning, index) => {

            const item = document.createElement("li");

            item.textContent = `${index + 1}. ${warning}`;

            indicatorList.appendChild(item);

        });

    }

    const disclaimer = document.createElement("li");
    disclaimer.textContent = messages.disclaimer;
    disclaimer.style.borderLeftColor = "#37eaff";

    indicatorList.appendChild(disclaimer);

    resultCard.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}

/* =====================================
   FORM SUBMISSION
===================================== */

form.addEventListener("submit", async event => {

    event.preventDefault();

    if (scanInProgress) {
        return;
    }

    const parsedURL = validateURL(urlInput.value);

    if (!parsedURL) {

        alert(messages.invalid);
        urlInput.focus();

        return;

    }

    scanInProgress = true;

    resultCard.hidden = true;

    try {

        const result = analyseURL(parsedURL);

        await runScanAnimation();

        displayResult(result);

    } finally {

        scanInProgress = false;

        scanButton.disabled = false;
        scanButton.style.opacity = "1";

    }

});

/* =====================================
   RESET WHEN URL CHANGES
===================================== */

urlInput.addEventListener("input", () => {

    resultCard.hidden = true;
    progressPanel.hidden = true;

    progressFill.style.width = "0%";
    progressPercent.textContent = "0%";

    scannerStatus.textContent = "AWAITING INPUT";

});

/* =====================================
   SIDEBAR MENU CONTROLLER
===================================== */

const menuButton = document.getElementById("menu-button");
const moduleSidebar = document.getElementById("module-sidebar");
const menuBackdrop = document.getElementById("menu-backdrop");

function toggleModuleMenu(open) {

    if (!menuButton || !moduleSidebar || !menuBackdrop) {
        return;
    }

    moduleSidebar.classList.toggle("open", open);
    menuButton.classList.toggle("active", open);
    menuBackdrop.classList.toggle("active", open);

    document.body.classList.toggle("menu-open", open);

    menuButton.setAttribute("aria-expanded", String(open));

    menuButton.setAttribute(
        "aria-label",
        open ? "Close menu" : "Open menu"
    );

    menuBackdrop.setAttribute("tabindex", open ? "0" : "-1");
}

if (menuButton && moduleSidebar && menuBackdrop) {

    menuButton.addEventListener("click", () => {

        const isOpen = moduleSidebar.classList.contains("open");

        toggleModuleMenu(!isOpen);

    });

    menuBackdrop.addEventListener("click", () => {
        toggleModuleMenu(false);
    });

    moduleSidebar.querySelectorAll(".sidebar-link").forEach(link => {

        link.addEventListener("click", () => {
            toggleModuleMenu(false);
        });

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            toggleModuleMenu(false);
        }

    });

}

toggleModuleMenu(false);

/* =====================================
   INITIAL STATE
===================================== */

resultCard.hidden = true;
progressPanel.hidden = true;

console.log(
    "%c CYBER GUARD X ",
    "background:#03121c;color:#37eaff;font-size:18px;font-weight:bold;padding:10px;"
);

console.log(
    "AI Phishing Detector module initialized."
);