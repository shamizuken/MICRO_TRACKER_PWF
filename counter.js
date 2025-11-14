let countRefs = 0, countSarcasm = 0, countComplain = 0;

const displayRefs = document.getElementById('refs-value');
const displaySarcasm = document.getElementById('sarcasm-value');
const displayComplain = document.getElementById('complain-value');
const totalDisplay = document.getElementById('total-value');
const goalMessage = document.getElementById('goal-message');

const btnRefs = document.getElementById('btn-refs');
const btnSarcasm = document.getElementById('btn-sarcasm');
const btnComplain = document.getElementById('btn-complain');
const btnReset = document.getElementById('btn-reset');

btnRefs.addEventListener('click', () => { countRefs++; updateUI(); });
btnSarcasm.addEventListener('click', () => { countSarcasm++; updateUI(); });
btnComplain.addEventListener('click', () => { countComplain++; updateUI(); });
btnReset.addEventListener('click', resetAll);

function updateUI() {
    displayRefs.textContent = countRefs;
    displaySarcasm.textContent = countSarcasm;
    displayComplain.textContent = countComplain;

    const total = countRefs + countSarcasm + countComplain;
    totalDisplay.textContent = total;

    if (total === 0) {
        goalMessage.textContent = "";
    } else if (total < 10) {
        goalMessage.textContent = "Continue, objectif : 10!";
    } else if (total === 10) {
        goalMessage.textContent = "Objectif atteint 🎉";
    } else {
        goalMessage.textContent = "Tu as dépassé l'objectif ! 🚀";
    }
}

function resetAll() {
    countRefs = 0;
    countSarcasm = 0;
    countComplain = 0;
    updateUI();
}
