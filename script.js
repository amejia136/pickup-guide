// -----------------------------
// HOMEPAGE LANGUAGE SEARCH
// -----------------------------

const searchInput = document.getElementById("languageSearch");
const languageButtons = document.querySelectorAll(".language-button");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase().trim();

        languageButtons.forEach(function (button) {

            const visibleName = button.textContent.toLowerCase();
            const searchKeywords =
                (button.dataset.search || "").toLowerCase();

            if (
                visibleName.includes(searchText) ||
                searchKeywords.includes(searchText)
            ) {
                button.style.display = "block";
            } else {
                button.style.display = "none";
            }

        });

    });

}


// -----------------------------
// INSTRUCTION PAGE
// -----------------------------

const languageSelect = document.getElementById("languageSelect");

const parkingSpot = document.getElementById("parkingSpot");
const orderNames = document.getElementById("orderNames");
const generatedPhrase = document.getElementById("generatedPhrase");

const speakPhraseButton =
    document.getElementById("speakPhraseButton");

const speakSlowButton =
    document.getElementById("speakSlowButton");


// Languages that read right-to-left
const rtlLanguages = ["ar", "ur", "he", "fa", "ps"];


// -----------------------------
// CHANGE LANGUAGE
// -----------------------------

function changeLanguage(language) {

    if (
        typeof translations === "undefined" ||
        !translations[language]
    ) {
        return;
    }

    const t = translations[language];


    // -------------------------
    // PAGE DIRECTION
    // -------------------------

    if (rtlLanguages.includes(language)) {

        document.documentElement.dir = "rtl";

    } else {

        document.documentElement.dir = "ltr";

    }

    document.documentElement.lang = language;


    // -------------------------
    // MAIN INSTRUCTIONS
    // -------------------------

    document.getElementById("pageTitle").textContent =
        t.title;

    document.getElementById("warning").textContent =
        t.warning;


    // innerHTML preserves <strong> bold formatting

    document.getElementById("step1").innerHTML =
        t.step1;

    document.getElementById("step2").innerHTML =
        t.step2;

    document.getElementById("step3").innerHTML =
        t.step3;

    document.getElementById("step4").innerHTML =
        t.step4;


    // -------------------------
    // PHONE
    // -------------------------

    document.getElementById("storePhone").textContent =
        t.storePhone;

    document.getElementById("callStore").textContent =
        t.callStore;

    document.getElementById("tapToCall").textContent =
        t.tapToCall;


    // -------------------------
    // PHONE INSTRUCTIONS
    // -------------------------

    document.getElementById("whenCalling").textContent =
        t.whenCalling;

    document.getElementById("press0").textContent =
        t.press0;

    document.getElementById("press1").textContent =
        t.press1;

    document.getElementById("stayOnPhone").textContent =
        t.stayOnPhone;


    document.getElementById("tellEmployee").textContent =
        t.tellEmployee;

    document.getElementById("stayInCar").textContent =
        t.stayInCar;

    document.getElementById("employeeBringOrder").textContent =
        t.employeeBringOrder;


    // -------------------------
    // IMPORTANT
    // -------------------------

    document.getElementById("importantTitle").textContent =
        t.important;

    document.getElementById("important1").innerHTML =
        t.important1;

    document.getElementById("important2").innerHTML =
        t.important2;


    // -------------------------
    // IMAGES / MAP
    // -------------------------

    document.getElementById("whereToPark").textContent =
        t.whereToPark;

    document.getElementById("lookForSign").textContent =
        t.lookForSign;

    document.getElementById("mapQuestion").textContent =
        t.mapQuestion;

    document.getElementById("mapDescription").textContent =
        t.mapDescription;

    document.getElementById("navigateButton").textContent =
        t.navigate;


    // -------------------------
    // SPEECH HELPER
    // -------------------------

    document.getElementById("speechHelpTitle").textContent =
        t.speechHelpTitle;

    document.getElementById("speechHelpDescription").textContent =
        t.speechHelpDescription;

    document.getElementById("parkingSpotLabel").textContent =
        t.parkingSpotLabel;

    document.getElementById("selectSpotOption").textContent =
        t.selectSpot;

    document.getElementById("spot1Option").textContent =
        t.spot1;

    document.getElementById("spot2Option").textContent =
        t.spot2;

    document.getElementById("spot3Option").textContent =
        t.spot3;

    document.getElementById("spot4Option").textContent =
        t.spot4;

    document.getElementById("spot5Option").textContent =
        t.spot5;

    document.getElementById("spot6Option").textContent =
        t.spot6;

    document.getElementById("orderNamesLabel").textContent =
        t.orderNamesLabel;

    document.getElementById("orderNamesHelp").textContent =
        t.orderNamesHelp;

    document.getElementById("orderNames").placeholder =
        t.orderNamesPlaceholder;

    document.getElementById("promptLabel").textContent =
        t.promptLabel;

    document.getElementById("speakPhraseButton").textContent =
        t.playEnglish;

    document.getElementById("speakSlowButton").textContent =
        t.playSlowly;


    // If the driver has not completed the prompt,
    // translate the helper message too.

    updatePickupPhrase();

}


// -----------------------------
// LANGUAGE DROPDOWN
// -----------------------------

if (languageSelect) {

    languageSelect.addEventListener("change", function () {

        const selectedLanguage = this.value;

        changeLanguage(selectedLanguage);


        // Update the URL without reloading the page

        const url =
            new URL(window.location.href);

        url.searchParams.set(
            "lang",
            selectedLanguage
        );

        window.history.replaceState(
            {},
            "",
            url
        );

    });

}


// -----------------------------
// PICKUP SPEECH PROMPT
// -----------------------------

function updatePickupPhrase() {

    if (
        !parkingSpot ||
        !orderNames ||
        !generatedPhrase
    ) {
        return;
    }

    const spot =
        parkingSpot.value;

    const names =
        orderNames.value.trim();


    if (!spot || !names) {

        const currentLanguage =
            languageSelect
                ? languageSelect.value
                : "en";


        if (
            typeof translations !== "undefined" &&
            translations[currentLanguage]
        ) {

            generatedPhrase.textContent =
                translations[currentLanguage]
                    .promptInstructions;

        }

        return;
    }


    // IMPORTANT:
    // This sentence intentionally stays in English
    // because the driver needs to say it to the employee.

    generatedPhrase.textContent =
        `Hello, I am in parking spot ${spot}. I am picking up for ${names}.`;

}


if (parkingSpot) {

    parkingSpot.addEventListener(
        "change",
        updatePickupPhrase
    );

}


if (orderNames) {

    orderNames.addEventListener(
        "input",
        updatePickupPhrase
    );

}


// -----------------------------
// NORMAL ENGLISH AUDIO
// -----------------------------

if (speakPhraseButton) {

    speakPhraseButton.addEventListener(
        "click",
        function () {

            if (
                !parkingSpot.value ||
                !orderNames.value.trim()
            ) {
                return;
            }

            window.speechSynthesis.cancel();

            const speech =
                new SpeechSynthesisUtterance(
                    generatedPhrase.textContent
                );

            speech.lang = "en-US";
            speech.rate = 0.9;

            window.speechSynthesis.speak(
                speech
            );

        }
    );

}


// -----------------------------
// SLOW ENGLISH AUDIO
// -----------------------------

if (speakSlowButton) {

    speakSlowButton.addEventListener(
        "click",
        function () {

            if (
                !parkingSpot.value ||
                !orderNames.value.trim()
            ) {
                return;
            }

            window.speechSynthesis.cancel();

            const speech =
                new SpeechSynthesisUtterance(
                    generatedPhrase.textContent
                );

            speech.lang = "en-US";
            speech.rate = 0.6;

            window.speechSynthesis.speak(
                speech
            );

        }
    );

}


// -----------------------------
// LOAD LANGUAGE FROM URL
// Example:
// english.html?lang=es
// -----------------------------

if (languageSelect) {

    const urlParams =
        new URLSearchParams(
            window.location.search
        );

    let startingLanguage =
        urlParams.get("lang") || "en";


    // If that translation doesn't exist yet,
    // fall back to English.

    if (
        typeof translations === "undefined" ||
        !translations[startingLanguage]
    ) {

        startingLanguage = "en";

    }


    languageSelect.value =
        startingLanguage;

    changeLanguage(
        startingLanguage
    );

}