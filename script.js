const languages = {
    "auto": "Auto Detect",
    "en": "English",
    "hi": "Hindi",
    "bn": "Bengali",
    "ta": "Tamil",
    "te": "Telugu",
    "mr": "Marathi",
    "gu": "Gujarati",
    "pa": "Punjabi",
    "ur": "Urdu",
    "ml": "Malayalam",
    "kn": "Kannada",

    "fr": "French",
    "es": "Spanish",
    "de": "German",
    "it": "Italian",
    "pt": "Portuguese",
    "ru": "Russian",
    "ja": "Japanese",
    "ko": "Korean",
    "zh-CN": "Chinese",
    "ar": "Arabic",
    "tr": "Turkish",
    "nl": "Dutch",
    "pl": "Polish",
    "sv": "Swedish",
    "th": "Thai",
    "vi": "Vietnamese",
    "id": "Indonesian",
    "fa": "Persian",
    "el": "Greek",
    "cs": "Czech",
    "ro": "Romanian"
};

// Load languages
window.onload = () => {
    let from = document.getElementById("fromLang");
    let to = document.getElementById("toLang");

    for (let code in languages) {
        let opt1 = document.createElement("option");
        opt1.value = code;
        opt1.textContent = languages[code];
        from.appendChild(opt1);

        let opt2 = document.createElement("option");
        opt2.value = code;
        opt2.textContent = languages[code];
        to.appendChild(opt2);
    }

    from.value = "en";
    to.value = "hi";
};

// Translate
async function translateText() {
    let text = document.getElementById("inputText").value;
    let fromLang = document.getElementById("fromLang").value;
    let toLang = document.getElementById("toLang").value;

    if (text === "") {
        alert("Enter text first!");
        return;
    }

    try {
        let res = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang}|${toLang}`
        );

        let data = await res.json();

        document.getElementById("outputText").value =
            data.responseData.translatedText;

    } catch (err) {
        alert("Translation Error!");
        console.log(err);
    }
}

// COPY INPUT
function copyInput() {
    let text = document.getElementById("inputText");
    text.select();
    document.execCommand("copy");
    alert("Input Copied!");
}

// COPY OUTPUT
function copyOutput() {
    let text = document.getElementById("outputText");
    text.select();
    document.execCommand("copy");
    alert("Output Copied!");
}

// SPEAK INPUT
function speakInput() {
    let text = document.getElementById("inputText").value;

    if (!text) return alert("Nothing to speak!");

    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = document.getElementById("fromLang").value;

    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

// SPEAK OUTPUT
function speakOutput() {
    let text = document.getElementById("outputText").value;

    if (!text) return alert("Nothing to speak!");

    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = document.getElementById("toLang").value;

    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}