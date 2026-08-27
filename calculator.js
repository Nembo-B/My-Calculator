/* =========================================
   HOSTING CALCULATOR
========================================= */


/* =========================
   PRICES
========================= */

const PRICES = {

    domain: 120,

    ssl: 80,

    backup: 50,

    email: 25,

    storage: 30,

    additionalWebsite: 40

};


/* =========================
   ELEMENTS
========================= */

const duration =
    document.getElementById("duration");

const websites =
    document.getElementById("websites");

const domain =
    document.getElementById("domain");

const ssl =
    document.getElementById("ssl");

const backup =
    document.getElementById("backup");

const email =
    document.getElementById("email");

const storage =
    document.getElementById("storage");

const calculateButton =
    document.getElementById("calculateButton");

const resetButton =
    document.getElementById("resetButton");

const quoteButton =
    document.getElementById("quoteButton");


/* =========================
   OUTPUT ELEMENTS
========================= */

const hostingCostOutput =
    document.getElementById("hostingCost");

const domainCostOutput =
    document.getElementById("domainCost");

const sslCostOutput =
    document.getElementById("sslCost");

const backupCostOutput =
    document.getElementById("backupCost");

const emailCostOutput =
    document.getElementById("emailCost");

const storageCostOutput =
    document.getElementById("storageCost");

const websiteCostOutput =
    document.getElementById("websiteCost");

const totalPriceOutput =
    document.getElementById("totalPrice");

const finalTotalOutput =
    document.getElementById("finalTotal");

const heroPriceOutput =
    document.getElementById("heroPrice");


/* =========================
   CURRENCY FORMATTER
========================= */

function formatCurrency(amount) {

    return amount.toLocaleString("en-GH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


/* =========================
   GET SELECTED HOSTING PLAN
========================= */

function getSelectedHostingPlan() {

    const selectedPlan =
        document.querySelector(
            'input[name="hostingPlan"]:checked'
        );

    return {
        price: Number(selectedPlan.value),
        name: selectedPlan.dataset.name
    };

}


/* =========================
   CALCULATE
========================= */

function calculateHosting() {

    const plan =
        getSelectedHostingPlan();

    const months =
        Number(duration.value);

    let numberOfWebsites =
        Number(websites.value);


    /* Prevent invalid website numbers */

    if (
        numberOfWebsites < 1 ||
        Number.isNaN(numberOfWebsites)
    ) {

        numberOfWebsites = 1;

        websites.value = 1;

    }


    /* =========================
       HOSTING
    ========================== */

    const hostingCost =
        plan.price * months;


    /* =========================
       DOMAIN
    ========================== */

    const domainCost =
        domain.checked
            ? PRICES.domain
            : 0;


    /* =========================
       SSL
    ========================== */

    const sslCost =
        ssl.checked
            ? PRICES.ssl
            : 0;


    /* =========================
       BACKUP
    ========================== */

    const backupCost =
        backup.checked
            ? PRICES.backup * months
            : 0;


    /* =========================
       EMAIL
    ========================== */

    const emailCost =
        email.checked
            ? PRICES.email * months
            : 0;


    /* =========================
       STORAGE
    ========================== */

    const storageCost =
        storage.checked
            ? PRICES.storage * months
            : 0;


    /* =========================
       ADDITIONAL WEBSITES
    ========================== */

    const additionalWebsites =
        Math.max(numberOfWebsites - 1, 0);

    const websiteCost =
        additionalWebsites *
        PRICES.additionalWebsite *
        months;


    /* =========================
       TOTAL
    ========================== */

    const total =
        hostingCost +
        domainCost +
        sslCost +
        backupCost +
        emailCost +
        storageCost +
        websiteCost;


    /* =========================
       DISPLAY RESULTS
    ========================== */

    hostingCostOutput.textContent =
        `GHS ${formatCurrency(hostingCost)}`;

    domainCostOutput.textContent =
        `GHS ${formatCurrency(domainCost)}`;

    sslCostOutput.textContent =
        `GHS ${formatCurrency(sslCost)}`;

    backupCostOutput.textContent =
        `GHS ${formatCurrency(backupCost)}`;

    emailCostOutput.textContent =
        `GHS ${formatCurrency(emailCost)}`;

    storageCostOutput.textContent =
        `GHS ${formatCurrency(storageCost)}`;

    websiteCostOutput.textContent =
        `GHS ${formatCurrency(websiteCost)}`;

    totalPriceOutput.textContent =
        formatCurrency(total);

    finalTotalOutput.textContent =
        `GHS ${formatCurrency(total)}`;

    heroPriceOutput.textContent =
        formatCurrency(total);


    /* Store latest calculation */

    window.latestHostingQuote = {

        plan: plan.name,

        months: months,

        websites: numberOfWebsites,

        domain: domain.checked,

        ssl: ssl.checked,

        backup: backup.checked,

        email: email.checked,

        storage: storage.checked,

        total: total

    };

}


/* =========================
   RESET
========================= */

function resetCalculator() {

    /* Reset hosting plan */

    document.querySelector(
        'input[name="hostingPlan"][value="50"]'
    ).checked = true;


    /* Reset duration */

    duration.value = "12";


    /* Reset websites */

    websites.value = 1;


    /* Reset services */

    domain.checked = false;

    ssl.checked = false;

    backup.checked = false;

    email.checked = false;

    storage.checked = false;


    /* Reset displayed prices */

    hostingCostOutput.textContent =
        "GHS 0.00";

    domainCostOutput.textContent =
        "GHS 0.00";

    sslCostOutput.textContent =
        "GHS 0.00";

    backupCostOutput.textContent =
        "GHS 0.00";

    emailCostOutput.textContent =
        "GHS 0.00";

    storageCostOutput.textContent =
        "GHS 0.00";

    websiteCostOutput.textContent =
        "GHS 0.00";

    totalPriceOutput.textContent =
        "0.00";

    finalTotalOutput.textContent =
        "GHS 0.00";

    heroPriceOutput.textContent =
        "0.00";


    window.latestHostingQuote = null;

}


/* =========================
   REQUEST PACKAGE
========================= */

function requestPackage() {

    calculateHosting();

    const quote =
        window.latestHostingQuote;


    if (!quote) {
        return;
    }


    const services = [];


    if (quote.domain) {
        services.push("Domain");
    }

    if (quote.ssl) {
        services.push("SSL Certificate");
    }

    if (quote.backup) {
        services.push("Website Backup");
    }

    if (quote.email) {
        services.push("Business Email");
    }

    if (quote.storage) {
        services.push("Extra Storage");
    }


    const serviceText =
        services.length > 0
            ? services.join(", ")
            : "None";


    const message =

        "HOSTING PACKAGE REQUEST\n\n" +

        `Hosting Plan: ${quote.plan}\n` +

        `Duration: ${quote.months} month(s)\n` +

        `Number of Websites: ${quote.websites}\n` +

        `Additional Services: ${serviceText}\n\n` +

        `Estimated Total: GHS ${formatCurrency(quote.total)}\n\n` +

        "I would like more information about this hosting package.";


    /*
       This currently opens the user's
       email application.

       Later you can replace this with:
       - WhatsApp
       - a backend API
       - database submission
       - payment system
       - customer account system
    */

    const mailto =
        `mailto:?subject=Hosting Package Request&body=${encodeURIComponent(message)}`;

    window.location.href = mailto;

}


/* =========================
   EVENT LISTENERS
========================= */

calculateButton.addEventListener(
    "click",
    calculateHosting
);


resetButton.addEventListener(
    "click",
    resetCalculator
);


quoteButton.addEventListener(
    "click",
    requestPackage
);


/* Recalculate when settings change */

document.querySelectorAll(
    'input[name="hostingPlan"]'
).forEach(function (input) {

    input.addEventListener(
        "change",
        calculateHosting
    );

});


duration.addEventListener(
    "change",
    calculateHosting
);


websites.addEventListener(
    "input",
    calculateHosting
);


domain.addEventListener(
    "change",
    calculateHosting
);


ssl.addEventListener(
    "change",
    calculateHosting
);


backup.addEventListener(
    "change",
    calculateHosting
);


email.addEventListener(
    "change",
    calculateHosting
);


storage.addEventListener(
    "change",
    calculateHosting
);


/* =========================
   INITIAL CALCULATION
========================= */

calculateHosting();