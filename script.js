const countries = ['Magyarország', 'Ausztria', 'Románia', 'Szlovákia', 'Szerbia', 'Horvátország', 'Csehország', 'Lengyelország'];

const residents = [
    { id: 1, name: "Bagu Benjamin", apartment: "101", job: "Diák", birthYear: 2006, origin: "Magyarország", image: "Bagu Benjamin.jpg", impostorImage: "Bagu Benjamin1.png" },
    { id: 2, name: "Csorba Máté", apartment: "102", job: "Tanár", birthYear: 1989, origin: "Románia", image: "Csorba Máté.jpg", impostorImage: "Csorba Máté1.png" },
    { id: 3, name: "Demeter Roland", apartment: "103", job: "Mérnök", birthYear: 1992, origin: "Magyarország", image: "Demeter Roland.jpg", impostorImage: "Demeter Roland1.png" },
    { id: 4, name: "Erdődi Péter", apartment: "201", job: "Orvos", birthYear: 1985, origin: "Ausztria", image: "Erdődi Péter.jpg", impostorImage: "Erdődi Péter1.jpg" },
    { id: 5, name: "Gazi Tamás Dávid", apartment: "202", job: "Diák", birthYear: 2005, origin: "Magyarország", image: "Gazi Tamás Dávid.png", impostorImage: "Gazi Tamás Dávid1.jpg" },
    { id: 6, name: "Király Patrik", apartment: "203", job: "Sofőr", birthYear: 1995, origin: "Szlovákia", image: "Király Patrik.png", impostorImage: "Király Patrik1.png" },
    { id: 7, name: "Kiss Dávid", apartment: "301", job: "Programozó", birthYear: 1998, origin: "Magyarország", image: "Kiss Dávid.png", impostorImage: "Kiss Dávid1.png" },
    { id: 8, name: "Papp Bulcsú", apartment: "302", job: "Diák", birthYear: 2005, origin: "Magyarország", image: "Papp Bulcsú.jpg", impostorImage: "Papp Bulcsú1.png" },
    { id: 9, name: "Papp Gergő", apartment: "303", job: "Eladó", birthYear: 2001, origin: "Horvátország", image: "Papp Gergő.jpg", impostorImage: "Papp Gergő1.png" },
    { id: 10, name: "Sarka Levente", apartment: "401", job: "Villanyszerelő", birthYear: 1987, origin: "Szerbia", image: "Sarka Levente.png", impostorImage: "Sarka Levente1.jpg" },
    { id: 11, name: "Szolomájer Zétény", apartment: "402", job: "Építész", birthYear: 1990, origin: "Magyarország", image: "Szolomájer Zétény.jpg", impostorImage: "Szolomájer Zétény1.png" },
    { id: 12, name: "Tóth Regina", apartment: "403", job: "Ápoló", birthYear: 1993, origin: "Csehország", image: "Tóth Regina.png", impostorImage: "Tóth Regina1.png" },
    { id: 13, name: "Váradi Zsolt", apartment: "404", job: "Diák", birthYear: 2005, origin: "Magyarország", image: "Váradi Zsolt.jpg", impostorImage: "Váradi Zsolt1.png" },
    { id: 14, name: "Pálfi Máté", apartment: "405", job: "Mosómester", birthYear: 1988, origin: "Lengyelország", image: "Pálfi Máté.jpg", impostorImage: "Pálfi Máté1.jpg" }
];

const impostorNames = [
    "Bagu Benjámin", "Bagú Benjamin", "Bagu Benjamín",
    "Csorba Maté", "Czorba Máté", "Csorba Máte",
    "Demeter Rolland", "Démeter Roland", "Demeter Rolánd",
    "Erdődi Pétr", "Erdodi Péter", "Erdődi Peter",
    "Gazi Tamás David", "Gázi Tamás Dávid", "Gazi Tamas Dávid",
    "Király Patric", "Király Patrik ", "Kiraly Patrik",
    "Kiss Dávíd", "Kiss David", "Kis Dávid",
    "Papp Bulcsúú", "Pap Bulcsú", "Papp Bulcsu",
    "Papp Gergö", "Pap Gergő", "Papp Gergo",
    "Sarka Leventé", "Sárka Levente", "Sarka Levente ",
    "Szolomájer Zéteny", "Szolomajer Zétény", "Szolomájer Zetény",
    "Tóth Regína", "Toth Regina", "Tóth Reginá",
    "Váradi Zolt", "Varadi Zsolt", "Váradi Zsólt",
    "Palfi Máté", "Pálfi Mate", "Pálfi Maté"
];

const greetings = [
    "Jó napot! Hazajöttem a munkából.",
    "Szervusz! Beengedsz?",
    "Üdv! Otthon felejtettem a kulcsom...",
    "*Zavarodott* Szia! Én vagyok az a fiú/lány",
    "Jó estét! Fáradt vagyok, bemehetek?",
    "*Zavarodott* Helló! Már várt a család.",
    "Beengedsz már? Sürgős.",
    "*Ijedt* Szép napot! Késő van már...",
    "Szia szörny vagyok! vagy nem?",
    "*furcsa* Nyisd ki, kérlek!",
    "Jó napot kívánok!"
];

const dayNames = ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'];

const fakeStamps = [
    'DDD  JÓVÁHAGYOTT',
    'D.D.D. JÓVÁHAGYOT ',
    'D.D.D JOVAHAGYOTT',
    'DDD JOVAHAGYOTT',
    'D.D.D. JOVÁHAGYOTT',
    'DDD JÓVÁHGYOT',
    'D.D.D. JOVHGYOTT'
];

let gameState = {
    day: 1,
    time: 8,
    correctDecisions: 0,
    wrongDecisions: 0,
    caughtImposters: 0,
    allowedImposters: 0,
    falseAlarms: 0,
    currentVisitor: null,
    realResident: null,
    isImpostor: false,
    documentShown: false,
    visitorsToday: 0,
    impostorsToday: 0,
    maxVisitorsPerDay: 6,
    hasFakeStamp: false,
    visitedResidentsToday: []
};

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const gameoverScreen = document.getElementById('gameover-screen');
const startBtn = document.getElementById('start-btn');
const nextVisitorBtn = document.getElementById('next-visitor-btn');
const askIdBtn = document.getElementById('ask-id-btn');
const approveBtn = document.getElementById('approve-btn');
const denyBtn = document.getElementById('deny-btn');
const restartBtn = document.getElementById('restart-btn');

const dayNumber = document.getElementById('day-number');
const timeDisplay = document.getElementById('time');
const correctCount = document.getElementById('correct-count');
const wrongCount = document.getElementById('wrong-count');

const visitorContainer = document.getElementById('visitor-container');
const visitorImage = document.getElementById('visitor-image');
const visitorSpeech = document.getElementById('visitor-speech');
const noVisitor = document.getElementById('no-visitor');

const visitorId = document.getElementById('visitor-id');
const noDocument = document.getElementById('no-document');
const idPhotoImg = document.getElementById('id-photo-img');
const idName = document.getElementById('id-name');
const idApartment = document.getElementById('id-apartment');
const idJob = document.getElementById('id-job');
const idBirth = document.getElementById('id-birth');
const idOrigin = document.getElementById('id-origin');
const idStamp = document.getElementById('id-stamp');

const residentList = document.getElementById('resident-list');

const jumpscareEl = document.getElementById('jumpscare');
const jumpscareImg = document.getElementById('jumpscare-img');

const gameoverTitle = document.getElementById('gameover-title');
const gameoverMessage = document.getElementById('gameover-message');
const finalCorrect = document.getElementById('final-correct');
const finalCaught = document.getElementById('final-caught');
const finalImposters = document.getElementById('final-imposters');
const finalFalse = document.getElementById('final-false');

const questionButtons = document.getElementById('question-buttons');

function init() {
    startBtn.addEventListener('click', startGame);
    nextVisitorBtn.addEventListener('click', () => {
        if (nextVisitorBtn.textContent === 'KÖVETKEZŐ NAP') {
            startNextDay();
        } else {
            spawnVisitor();
        }
    });
    askIdBtn.addEventListener('click', showDocument);
    approveBtn.addEventListener('click', () => makeDecision(true));
    denyBtn.addEventListener('click', () => makeDecision(false));
    restartBtn.addEventListener('click', restartGame);
    populateResidentList();
}

function populateResidentList() {
    residentList.innerHTML = '';
    residents.forEach(r => {
        const item = document.createElement('div');
        item.className = 'resident-item';
        item.innerHTML = `<span>${r.name}</span><span>${r.apartment}</span>`;
        item.addEventListener('click', () => showResidentDetails(r));
        residentList.appendChild(item);
    });
}

function showResidentDetails(resident) {
    alert(`📋 LAKÓ ADATLAP\n\nNév: ${resident.name}\nLakás: ${resident.apartment}\nFoglalkozás: ${resident.job}\nSzületési év: ${resident.birthYear}\nSzármazás: ${resident.origin}`);
}

function startGame() {
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    resetGameState();
    updateUI();
}

function resetGameState() {
    gameState = {
        day: 1,
        time: 8,
        correctDecisions: 0,
        wrongDecisions: 0,
        caughtImposters: 0,
        allowedImposters: 0,
        falseAlarms: 0,
        currentVisitor: null,
        realResident: null,
        isImpostor: false,
        documentShown: false,
        visitorsToday: 0,
        impostorsToday: 0,
        maxVisitorsPerDay: 6,
        hasFakeStamp: false,
        visitedResidentsToday: []
    };
}

function updateUI() {
    const dayName = dayNames[gameState.day - 1] || 'Ismeretlen nap';
    dayNumber.textContent = `${gameState.day}. NAP - ${dayName}`;
    timeDisplay.textContent = `${String(gameState.time).padStart(2, '0')}:00`;
    correctCount.textContent = gameState.correctDecisions;
    wrongCount.textContent = gameState.wrongDecisions;
}

function spawnVisitor() {
    if (gameState.visitorsToday >= gameState.maxVisitorsPerDay) {
        endDay();
        return;
    }

    const minImpostors = gameState.day === 1 ? 1 : (gameState.day === 2 ? 2 : 3);
    const remainingVisitors = gameState.maxVisitorsPerDay - gameState.visitorsToday;
    const neededImpostors = minImpostors - gameState.impostorsToday;

    if (neededImpostors > 0 && remainingVisitors <= neededImpostors) {
        gameState.isImpostor = true;
    } else {
        const impostorChance = 0.3 + (gameState.day * 0.1);
        gameState.isImpostor = Math.random() < impostorChance;
    }

    if (gameState.isImpostor) {
        gameState.impostorsToday++;
    }

    const availableResidents = residents.filter(r => !gameState.visitedResidentsToday.includes(r.id));

    if (availableResidents.length === 0) {
        endDay();
        return;
    }

    const realResident = availableResidents[Math.floor(Math.random() * availableResidents.length)];
    gameState.realResident = realResident;
    gameState.visitedResidentsToday.push(realResident.id);

    if (gameState.isImpostor) {
        const random = Math.random();

        if (random < 0.5) {
            gameState.impostorUsesWrongImage = true;
            gameState.hasFakeStamp = false;
            gameState.currentVisitor = { ...realResident };
        } else if (random < 0.75) {
            gameState.impostorUsesWrongImage = false;
            gameState.hasFakeStamp = true;
            gameState.currentVisitor = { ...realResident };
        } else {
            gameState.impostorUsesWrongImage = false;
            gameState.hasFakeStamp = false;
            gameState.currentVisitor = createImpostor(realResident);
        }
    } else {
        gameState.currentVisitor = { ...realResident };
        gameState.impostorUsesWrongImage = false;
        gameState.hasFakeStamp = false;
    }

    gameState.documentShown = false;
    gameState.visitorsToday++;
    gameState.time++;

    noVisitor.classList.add('hidden');
    visitorContainer.classList.add('active');
    visitorImage.classList.remove('hidden');
    questionButtons.classList.remove('hidden');

    if (gameState.isImpostor && gameState.impostorUsesWrongImage) {
        visitorImage.src = realResident.impostorImage;
    } else {
        visitorImage.src = realResident.image;
    }

    const greeting = greetings[Math.floor(Math.random() * greetings.length)];
    visitorSpeech.textContent = greeting;

    visitorId.classList.add('hidden');
    noDocument.classList.remove('hidden');

    askIdBtn.disabled = false;
    approveBtn.disabled = true;
    denyBtn.disabled = true;

    updateUI();
}

function createImpostor(realResident) {
    const impostor = { ...realResident };
    const fakeOptions = ['name', 'apartment', 'job', 'birthYear', 'origin'];
    const fieldToFake = fakeOptions[Math.floor(Math.random() * fakeOptions.length)];

    switch (fieldToFake) {
        case 'name':
            if (impostorNames.length > 0) {
                impostor.name = impostorNames[Math.floor(Math.random() * impostorNames.length)];
            } else {
                impostor.name = realResident.name + " ";
            }
            break;
        case 'apartment':
            const wrongApts = ['104', '204', '304', '404', '105', '205'];
            impostor.apartment = wrongApts[Math.floor(Math.random() * wrongApts.length)];
            break;
        case 'job':
            const wrongJobs = ['Villanyszerelő', 'Sofőr', 'Eladó', 'Takarító', 'Építész'];
            impostor.job = wrongJobs[Math.floor(Math.random() * wrongJobs.length)];
            break;
        case 'birthYear':
            impostor.birthYear = realResident.birthYear + (Math.random() < 0.5 ? -3 : 5);
            break;
        case 'origin':
            const wrongCountries = countries.filter(c => c !== 'Magyarország');
            impostor.origin = wrongCountries[Math.floor(Math.random() * wrongCountries.length)];
            break;
    }

    return impostor;
}

function showDocument() {
    gameState.documentShown = true;

    noDocument.classList.add('hidden');
    visitorId.classList.remove('hidden');

    idPhotoImg.src = gameState.realResident.image;

    idName.textContent = gameState.currentVisitor.name;
    idApartment.textContent = gameState.currentVisitor.apartment;
    idJob.textContent = gameState.currentVisitor.job;
    idBirth.textContent = gameState.currentVisitor.birthYear;
    idOrigin.textContent = gameState.currentVisitor.origin;

    if (gameState.hasFakeStamp) {
        const fakeStamp = fakeStamps[Math.floor(Math.random() * fakeStamps.length)];
        idStamp.textContent = fakeStamp;
        idStamp.style.color = '';
    } else {
        idStamp.textContent = 'D.D.D. JÓVÁHAGYOTT';
        idStamp.style.color = '';
    }

    askIdBtn.disabled = true;
    approveBtn.disabled = false;
    denyBtn.disabled = false;

    visitorSpeech.textContent = "Tessék, itt az igazolványom.";
}

function makeDecision(approve) {
    let correct = false;

    if (approve && !gameState.isImpostor) {
        correct = true;
        gameState.correctDecisions++;
        showFeedback("✓ Helyes! Valódi lakó.", "success");
    } else if (approve && gameState.isImpostor) {
        gameState.wrongDecisions++;
        gameState.allowedImposters++;
        triggerJumpscare();
        return;
    } else if (!approve && gameState.isImpostor) {
        correct = true;
        gameState.correctDecisions++;
        gameState.caughtImposters++;
        showFeedback("✓ Elfogva! Doppelgänger azonosítva!", "success");
    } else if (!approve && !gameState.isImpostor) {
        gameState.wrongDecisions++;
        gameState.falseAlarms++;
        showFeedback("✗ Téves riasztás! Ez valódi lakó volt.", "error");
    }

    setTimeout(() => {
        resetVisitorArea();

        if (gameState.wrongDecisions >= 3) {
            gameOver("Túl sok hiba! Kirúgtak a munkából.");
        } else if (gameState.visitorsToday >= gameState.maxVisitorsPerDay) {
            endDay();
        }
    }, 1500);
}

function showFeedback(message, type) {
    visitorSpeech.textContent = message;
    visitorSpeech.style.background = type === 'success' ? '#2d5a27' : '#8b0000';
    visitorSpeech.style.color = '#fff';

    approveBtn.disabled = true;
    denyBtn.disabled = true;
}

function resetVisitorArea() {
    visitorContainer.classList.remove('active');
    noVisitor.classList.remove('hidden');
    visitorId.classList.add('hidden');
    noDocument.classList.remove('hidden');

    visitorSpeech.style.background = '';
    visitorSpeech.style.color = '';

    gameState.currentVisitor = null;
    gameState.documentShown = false;

    updateUI();
}

function triggerJumpscare() {
    jumpscareImg.src = gameState.currentVisitor.image;
    jumpscareEl.classList.remove('hidden');

    setTimeout(() => {
        jumpscareEl.classList.add('hidden');
        gameOver("Egy doppelgänger bejutott az épületbe és... 💀");
    }, 1500);
}

function endDay() {
    resetVisitorArea();

    const dayName = dayNames[gameState.day - 1];
    visitorSpeech.textContent = `🌙 ${dayName} vége!\n\n👥 ${gameState.visitorsToday} látogatót ellenőriztél\n✅ ${gameState.correctDecisions} helyes döntés\n❌ ${gameState.wrongDecisions} hibás döntés`;
    visitorSpeech.style.background = '#2d5a27';
    visitorSpeech.style.color = '#fff';
    visitorSpeech.style.whiteSpace = 'pre-line';
    visitorContainer.classList.add('active');
    visitorImage.classList.add('hidden');
    questionButtons.classList.add('hidden');

    if (gameState.day < 5) {
        nextVisitorBtn.textContent = 'KÖVETKEZŐ NAP';
        noVisitor.classList.remove('hidden');
    } else {
        victory();
    }
}

function startNextDay() {
    gameState.day++;
    gameState.visitorsToday = 0;
    gameState.impostorsToday = 0;
    gameState.visitedResidentsToday = [];
    gameState.time = 8;

    nextVisitorBtn.textContent = 'KÖVETKEZŐ';

    visitorSpeech.style.whiteSpace = '';
    resetVisitorArea();
    updateUI();
}

function gameOver(reason) {
    gameScreen.classList.add('hidden');
    gameoverScreen.classList.remove('hidden');

    gameoverTitle.textContent = "GAME OVER";
    gameoverTitle.style.color = "#8b0000";
    gameoverMessage.innerHTML = reason;

    updateFinalStats();
}

function victory() {
    gameScreen.classList.add('hidden');
    gameoverScreen.classList.remove('hidden');

    gameoverTitle.textContent = "GYŐZELEM!";
    gameoverTitle.style.color = "#2d5a27";
    gameoverMessage.innerHTML = "Gratulálok végigcsináltad az egész hetet nem lett neked kakó, kalap kabát!<br>Sikeres volt az első heted a D.D.D.-nél!";

    updateFinalStats();
}

function updateFinalStats() {
    finalCorrect.textContent = gameState.correctDecisions;
    finalCaught.textContent = gameState.caughtImposters;
    finalImposters.textContent = gameState.allowedImposters;
    finalFalse.textContent = gameState.falseAlarms;
}

function restartGame() {
    location.reload();
}

init();

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(imageSrc) {
    lightboxImg.src = imageSrc;
    lightbox.classList.remove('hidden');
}

function closeLightbox() {
    lightbox.classList.add('hidden');
}

visitorImage.addEventListener('click', () => {
    if (visitorImage.src && visitorImage.src !== window.location.href) {
        openLightbox(visitorImage.src);
    }
});

idPhotoImg.addEventListener('click', () => {
    if (idPhotoImg.src && idPhotoImg.src !== window.location.href) {
        openLightbox(idPhotoImg.src);
    }
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
        closeLightbox();
    }
});

function getVisitorAnswer(questionType) {
    const visitor = gameState.currentVisitor;
    let answer = '';

    switch (questionType) {
        case 'name':
            answer = visitor.name + ' vagyok.';
            break;
        case 'apartment':
            answer = 'A ' + visitor.apartment + '-es lakásban lakom.';
            break;
        case 'job':
            answer = visitor.job + ' vagyok.';
            break;
        case 'birth':
            answer = visitor.birthYear + '-ben születtem.';
            break;
        case 'origin':
            answer = visitor.origin + '-ról/ről származom.';
            break;
    }

    return answer;
}

function handleQuestionClick(e) {
    if (!e.target.classList.contains('question-btn')) return;

    const questionType = e.target.dataset.question;
    const answer = getVisitorAnswer(questionType);

    const allQuestionBtns = document.querySelectorAll('.question-btn');
    allQuestionBtns.forEach(btn => btn.disabled = true);

    visitorSpeech.textContent = '';
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < answer.length) {
            visitorSpeech.textContent += answer[i];
            i++;
        } else {
            clearInterval(typeInterval);
            allQuestionBtns.forEach(btn => btn.disabled = false);
        }
    }, 30);
}

document.addEventListener('DOMContentLoaded', () => {
    const qButtons = document.getElementById('question-buttons');
    if (qButtons) {
        qButtons.addEventListener('click', handleQuestionClick);
    }
});
