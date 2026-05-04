// Create the translation map
const dictionary = new Map([
    ["hello", "hola"],
    ["goodbye", "adiós"],
    ["please", "por favor"],
    ["thank you", "gracias"],
    ["sorry", "lo siento"],
    ["yes", "sí"],
    ["no", "no"],
    ["friend", "amigo"],
    ["food", "comida"],
    ["water", "agua"]
]);

// Fill the word bank list
const bankList = document.getElementById("bankList");
dictionary.forEach((value, key) => {
    const li = document.createElement("li");
    li.textContent = key;
    bankList.appendChild(li);
});

// Translation function (supports multiple words + color coding)
function translateWord() {
    const input = document.getElementById("wordInput").value.toLowerCase().trim();
    const result = document.getElementById("result");

    if (input === "") {
        result.textContent = "Please enter one or more words.";
        return;
    }

    // Split input into words (spaces or commas)
    const words = input.split(/[\s,]+/);

    let output = [];

    words.forEach(word => {
        if (dictionary.has(word)) {
            output.push(
                `<span class="found">${word} → ${dictionary.get(word)}</span>`
            );
        } else {
            output.push(
                `<span class="not-found">${word} → (not in word bank)</span>`
            );
        }
    });

    result.innerHTML = output.join(" | ");
}

// Button click
document.getElementById("translateBtn").addEventListener("click", translateWord);

// ENTER key support
document.getElementById("wordInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        translateWord();
    }
});
