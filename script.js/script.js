// ======================================
// HELLO KITTY - UN PEQUEÑO MUNDO PARA TI
// ======================================


// ======================================
// CAMBIAR ENTRE PANTALLAS
// ======================================

function goTo(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ======================================
// BIENVENIDA
// ======================================

function startExperience() {
    goTo("habitacion");
}


// ======================================
// CORAZONES FLOTANTES
// ======================================

const background = document.getElementById("heartsBackground");

function createHeart() {

    if (!background) return;

    const heart = document.createElement("span");

    const decorations = ["🩵", "🎀", "♡", "✨"];

    heart.className = "floating-heart";

    heart.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    background.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}

setInterval(createHeart, 650);


// ======================================
// HABITACIÓN Y SECRETOS
// ======================================

const secrets = [

    {
        title: "Un pequeño detalle 🧸",
        text: "Quería empezar diciéndote que me encanta tener la oportunidad de conocerte. A veces una persona llega sin que uno lo espere y termina siendo alguien muy especial."
    },

    {
        title: "Una cartita para vos 💌",
        text: "No sé si te lo digo lo suficiente, pero me gusta mucho hablar con vos. Hasta las conversaciones más sencillas pueden convertirse en uno de mis momentos favoritos."
    },

    {
        title: "Miráte al espejo 🪞",
        text: "Ojalá pudieras verte aunque sea un poquito como yo te veo. Hay muchas cositas de vos que me parecen preciosas, y tus ojos tienen un lugar especial."
    },

    {
        title: "Una fresita 🍓",
        text: "Me encanta tu forma de ser. No necesitás intentar ser alguien diferente para llamar mi atención. Justamente me gusta esa manera tan tuya de ser."
    },

    {
        title: "Un regalito 🎁",
        text: "Gracias por la manera en que me tratás. Me gusta saber que puedo hablar con vos y mostrarme tal y como soy, sin tener que aparentar nada."
    },

    {
        title: "Una estrella ⭐",
        text: "Hay algo que valoro muchísimo: esa sensación de saber que de verdad te importo. No sabés lo bonito que es sentirme querido por vos."
    }

];

let discovered = [];

function showSecret(index) {

    const secret = secrets[index];

    document.getElementById("secretContent").innerHTML = `

        <div style="font-size:42px">🎀 🩵</div>

        <h3 style="margin:12px 0">
            ${secret.title}
        </h3>

        <p>${secret.text}</p>

    `;

    document.getElementById("secretBox").classList.add("show");

    if (!discovered.includes(index)) {
        discovered.push(index);
    }

    document.getElementById("progress").textContent =
        discovered.length + " / 6 secretos";

    if (discovered.length === 6) {

        document.getElementById("roomNext").disabled = false;

        document.getElementById("roomHint").textContent =
            "¡Encontraste todos los secretos! 🩵";

    }
}

function closeSecret() {

    document.getElementById("secretBox").classList.remove("show");

}


// ======================================
// JUEGO DE LOS CORAZONES
// ======================================

let collectedHearts = 0;

function collectHeart(button) {

    if (button.classList.contains("collected")) return;

    if (button.textContent.trim() === "🩵") {

        collectedHearts++;

        button.textContent = "✨";

        button.classList.add("collected");

        document.getElementById("heartCounter").textContent =
            "Corazones encontrados: " + collectedHearts + " / 3";

        if (collectedHearts === 3) {

            document.getElementById("gameNext").disabled = false;

            document.getElementById("heartCounter").textContent =
                "¡Encontraste los tres corazones celestes! 🩵";

        }

    } else {

        button.style.transform = "rotate(12deg)";

        setTimeout(() => {
            button.style.transform = "";
        }, 300);

    }

}


// ======================================
// REGALITOS
// ======================================

const giftMessages = [

    "🎀 Primer regalito: amo tus ojos, pero más todavía todo lo que me hacen sentir cuando te miro. Tienen algo que simplemente me encanta.",

    "🩵 Segundo regalito: me encanta cómo sos conmigo. Me gusta saber que puedo ser yo mismo, sin filtros, sin aparentar y sin tener que ser alguien más.",

    "💗 Tercer regalito: amo tu cachetito, tu pelo, tu nariz, tu sonrisa y cada pequeño detalle de vos. No es una sola cosa, es todo lo que te hace ser vos."

];

let openedGifts = [];

function openGift(index) {

    document.getElementById("giftMessage").innerHTML =
        `<p>${giftMessages[index]}</p>`;

    document.getElementById("gift" + index).style.transform =
        "scale(1.12)";

    if (!openedGifts.includes(index)) {
        openedGifts.push(index);
    }

    if (openedGifts.length === 3) {
        document.getElementById("giftNext").disabled = false;
    }

}


// ======================================
// PEQUEÑO CUESTIONARIO
// ======================================

function answerQuiz(option) {

    const result = document.getElementById("quizResult");

    const messages = [

        "¡Exactamente! Tu forma de ser es una de las cosas que más me encantan. 🩵",

        "Tus ojitos tienen algo que no sé explicar, pero me encantan muchísimo. 🎀",

        "¡Esa era! Porque de verdad hay muchísimas cosas que amo de vos. 💗"

    ];

    result.textContent = messages[option];

    document.getElementById("quizNext").disabled = false;

    document.querySelectorAll(".answers button").forEach(button => {

        button.disabled = true;

        button.style.opacity = "0.6";

    });

}


// ======================================
// CARTA POR CAPÍTULOS
// ======================================

const chapters = [

    {
        title: "Tus ojitos ✨",
        text: "Primero que nada, tus ojos... no tenés idea de cuánto me encantan. Me gusta mirarlos, me parecen preciosos y tienen algo que hace que me quede pensando en ellos. No sé cómo explicarlo bien, simplemente son mis favoritos."
    },

    {
        title: "Tu manera de ser 🎀",
        text: "Amo cómo sos conmigo, cómo me tratás y esa forma tan tuya de hacerme sentir especial. Me gusta que no tengás que hacer grandes cosas para sacarme una sonrisa. Muchas veces son los pequeños detalles los que más me llegan."
    },

    {
        title: "Puedo ser yo mismo 🩵",
        text: "Algo que valoro muchísimo de vos es que puedo ser yo mismo. No tengo que fingir ser alguien más, ni pensar que debo aparentar algo. Puedo hablarte, molestarte, contarte mis cosas y simplemente ser yo. Y eso para mí vale muchísimo."
    },

    {
        title: "Me hacés sentir querido 💗",
        text: "Me encanta esa sensación de saber que de verdad te importo. La manera en que me tratás hace que me sienta querido, y no sabés lo bonito que es encontrar a alguien con quien puedo sentirme así. Gracias por hacerme sentir de esa manera."
    },

    {
        title: "Todo de vos, absolutamente todo 🩵",
        text: "Y sí, también amo tu cachetito, tu pelo, tus ojos, tu nariz, tu sonrisa y cada detalle de vos. Amo todo lo que te hace ser quien sos. No quiero que cambies nada para gustarme, porque justamente me encantas así. Y si algo tengo claro es que quiero seguir descubriendo muchas más cosas de vos."
    }

];

let currentChapter = 0;

function loadChapter() {

    const chapter = chapters[currentChapter];

    document.getElementById("chapterNumber").textContent =
        "CAPÍTULO " + (currentChapter + 1) + " DE " + chapters.length;

    document.getElementById("chapterTitle").textContent =
        chapter.title;

    document.getElementById("chapterText").textContent =
        chapter.text;

    document.getElementById("letterKitty").textContent =
        currentChapter === 4 ? "🐱 🩵" : "🎀 🐱";

    document.getElementById("chapterButton").textContent =
        currentChapter === chapters.length - 1
        ? "Tengo algo más para vos... 🩵"
        : "Continuar descubriendo ♡";

}

function nextChapter() {

    if (currentChapter < chapters.length - 1) {

        currentChapter++;

        loadChapter();

    } else {

        goTo("final");

    }

}

loadChapter();


// ======================================
// SORPRESA FINAL - NUEVA VERSIÓN
// ======================================

function showFinalKitty() {

    const questionScreen =
        document.getElementById("finalQuestionScreen");

    const surprise =
        document.getElementById("finalSurprise");

    questionScreen.style.display = "none";

    surprise.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Pequeña lluvia de corazones
    for (let i = 0; i < 18; i++) {

        setTimeout(() => {
            createHeart();
        }, i * 150);

    }

}


// ======================================
// CORAZÓN CELESTE DE HELLO KITTY
// ======================================

let finalHeartFilled = false;

function fillFinalHeart() {

    if (finalHeartFilled) return;

    finalHeartFilled = true;

    const heartFill =
        document.getElementById("heartFill");

    const heartButton =
        document.getElementById("heartButton");

    const instruction =
        document.getElementById("heartInstruction");

    const message =
        document.getElementById("ultimateMessage");

    // Cambiar el mensaje
    instruction.textContent =
        "Mirá lo que preparé para vos... 🩵";

    // Animar el relleno del corazón
    heartFill.setAttribute("y", "0");

    heartButton.classList.add("filled");

    heartButton.disabled = true;

    // Revelar el mensaje definitivo
    setTimeout(() => {

        instruction.style.display = "none";

        message.classList.add("show");

        // Una última lluvia de corazones
        for (let i = 0; i < 20; i++) {

            setTimeout(() => {
                createHeart();
            }, i * 160);

        }

    }, 3200);

}


// ======================================
// MÚSICA
// ======================================

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

async function toggleMusic() {

    if (!music || !musicButton) return;

    if (music.paused) {

        try {

            await music.play();

            musicButton.textContent = "♫ Música: encendida";

        } catch (error) {

            musicButton.textContent = "No se pudo reproducir";

        }

    } else {

        music.pause();

        musicButton.textContent = "♫ Música: apagada";

    }

}