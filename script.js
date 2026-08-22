/* =========================================
   LUNA ❤️
   SCRIPT COMPLET
   - Navigation avec historique
   - Retour arrière fonctionnel
   - Musique de fond
   - Message vocal
   - Photo restaurée au retour
   - Poème long
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const sceneIntro = document.getElementById("sceneIntro");
const sceneQuestion = document.getElementById("sceneQuestion");
const sceneDeclaration = document.getElementById("sceneDeclaration");
const scenePhoto = document.getElementById("scenePhoto");
const sceneVoice = document.getElementById("sceneVoice");

const continueBtn = document.getElementById("continueBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const choices = document.getElementById("choices");
const taunt = document.getElementById("taunt");

const declarationText = document.getElementById("declarationText");
const finalBtn = document.getElementById("finalBtn");

const lastThing = document.getElementById("lastThing");
const lastBtn = document.getElementById("lastBtn");

const bgm = document.getElementById("bgm");
const voiceMessage = document.getElementById("voiceMessage");
const musicToggle = document.getElementById("musicToggle");

const fx = document.getElementById("fx");
const ctx = fx.getContext("2d");


/* =========================================
   POEME ❤️
========================================= */

const declarationLines = [

    "Alors, si tu m'aimes, sache que je t'aime aussi, nounours. ❤️",

    "D'un amour fou.",

    "Et je prie Dieu pour que cet amour mutuel perdure à jamais.",

    "Tu es ma petite princesse, ma vie, mon alter ego, ma meilleure amie et ma confidente.",

    "On dit qu'il faut se méfier de l'homme, car on ne finit jamais vraiment de le connaître...",

    "Mais moi, je prends ce risque.",

    "Je prends le risque de te donner mon cœur.",

    "Je prends le risque de te donner ma confiance.",

    "Et surtout, je prends le risque de croire en nous.",

    "Parce que malgré nos disputes, malgré nos différences et malgré les moments où nous ne nous comprenons pas toujours, il y a quelque chose qui demeure.",

    "Toi. ❤️",

    "Cette bague que tu portes au doigt...",

    "Ne l'oublie jamais.",

    "Elle est peut-être matérielle, mais derrière elle se trouve une décision qui, elle, ne l'est pas.",

    "C'est la preuve de ma volonté de faire de toi une reine et de t'élever à ce rang. 👑",

    "Je veux qu'on avance ensemble, main dans la main.",

    "Qu'on tombe parfois, qu'on se relève ensemble, qu'on apprenne l'un de l'autre et qu'on construise petit à petit notre empire.",

    "Pas un empire parfait.",

    "Pas une histoire sans disputes.",

    "Mais une histoire qui nous ressemble.",

    "Une histoire dans laquelle, malgré tout, on choisit encore et encore de rester.",

    "Toi et moi.",

    "Aujourd'hui.",

    "Demain.",

    "Et aussi longtemps que Dieu nous le permettra.",

    "Toi et moi, c'est à vie. ❤️",

    "I love you, my princess. 👑❤️"
];


/* =========================================
   TEXTES DU BOUTON NON
========================================= */

const taunts = [
    "Tu es sûre ? 😂",
    "Essaie encore...",
    "Même pas en rêve 😭",
    "Tu sais très bien que tu vas dire oui. ❤️",
    "Ce bouton ne veut pas de toi 😂",
    "Pourquoi tu insistes ? 😭",
    "Allez... dis OUI ❤️"
];


/* =========================================
   ETAT GLOBAL
========================================= */

let noAttempts = 0;
let musicEnabled = true;

let declarationStarted = false;
let declarationTimers = [];

let photoTimer = null;

let particles = [];
let cursorTrail = [];


/* =========================================
   SCENES
========================================= */

const scenes = [
    sceneIntro,
    sceneQuestion,
    sceneDeclaration,
    scenePhoto,
    sceneVoice
];

const sceneMap = {
    intro: sceneIntro,
    question: sceneQuestion,
    declaration: sceneDeclaration,
    photo: scenePhoto,
    voice: sceneVoice
};


/* =========================================
   NOM DE LA SCENE
========================================= */

function getSceneName(sceneElement) {

    if (sceneElement === sceneIntro) return "intro";
    if (sceneElement === sceneQuestion) return "question";
    if (sceneElement === sceneDeclaration) return "declaration";
    if (sceneElement === scenePhoto) return "photo";
    if (sceneElement === sceneVoice) return "voice";

    return "intro";
}


/* =========================================
   AFFICHAGE SCENE
========================================= */

function showScene(sceneElement) {

    scenes.forEach(scene => {

        scene.classList.remove("active");
        scene.setAttribute("aria-hidden", "true");

    });

    sceneElement.classList.add("active");
    sceneElement.setAttribute("aria-hidden", "false");
}


/* =========================================
   HISTORIQUE
========================================= */

function pushScene(sceneName) {

    if (history.state?.scene === sceneName) {
        return;
    }

    history.pushState(
        { scene: sceneName },
        "",
        "#" + sceneName
    );
}


/* =========================================
   MUSIQUE
========================================= */

function startMusic() {

    if (!bgm || !musicEnabled) {
        return;
    }

    bgm.volume = 0.45;

    const promise = bgm.play();

    if (promise && typeof promise.catch === "function") {
        promise.catch(() => {});
    }
}


function stopMusic() {

    if (!bgm) {
        return;
    }

    bgm.pause();

    /* IMPORTANT :
       On ne remet PAS currentTime à 0.
       La musique reprend là où elle s'est arrêtée.
    */
}


function toggleMusic() {

    musicEnabled = !musicEnabled;

    if (musicEnabled) {

        musicToggle.textContent = "♪";

        startMusic();

    } else {

        musicToggle.textContent = "♫";

        stopMusic();

    }
}


musicToggle.addEventListener(
    "click",
    toggleMusic
);


/* =========================================
   AUDIO SELON LA SCENE
========================================= */

function updateAudioForScene(sceneName) {

    /* -------------------------
       SCENE VOCALE
    ------------------------- */

    if (sceneName === "voice") {

        stopMusic();

        return;
    }


    /* -------------------------
       TOUTES LES AUTRES SCENES
    ------------------------- */

    if (
        sceneName === "question" ||
        sceneName === "declaration" ||
        sceneName === "photo"
    ) {

        startMusic();

    }

}


/* =========================================
   NAVIGATION
========================================= */

function goToScene(sceneElement, sceneName) {

    pushScene(sceneName);

    showScene(sceneElement);

    updateAudioForScene(sceneName);

    restoreSceneVisuals(sceneName);
}


/* =========================================
   NETTOYAGE TIMERS POEME
========================================= */

function clearDeclarationTimers() {

    declarationTimers.forEach(timer => {
        clearTimeout(timer);
    });

    declarationTimers = [];
}


/* =========================================
   RESET QUESTION
========================================= */

function resetQuestionState() {

    noAttempts = 0;

    taunt.textContent = "";

    noBtn.style.display = "block";
    noBtn.style.opacity = "1";
    noBtn.style.pointerEvents = "auto";
    noBtn.style.transform =
        "translate(0,0) rotate(0deg) scale(1)";

    yesBtn.style.transform = "scale(1)";

    requestAnimationFrame(placeNoButton);
}


/* =========================================
   RESET DECLARATION
========================================= */

function resetDeclarationState() {

    clearDeclarationTimers();

    declarationStarted = false;

    declarationText.innerHTML = "";

    finalBtn.classList.add("hidden");
}


/* =========================================
   RESTAURATION PHOTO
========================================= */

function restorePhotoState() {

    clearTimeout(photoTimer);

    /*
       IMPORTANT :
       On remet toujours la scène photo dans
       son état visible lorsque l'utilisateur
       revient avec le bouton Retour.
    */

    lastThing.classList.remove("hidden");

    const photo = document.getElementById("finalPhoto");

    if (photo) {

        photo.style.opacity = "1";
        photo.style.visibility = "visible";

    }
}


/* =========================================
   RESET VOICE
========================================= */

function resetVoiceState() {

    if (!voiceMessage) {
        return;
    }

    /*
       Quand on quitte Voice,
       le message vocal est arrêté.
    */

    voiceMessage.pause();

    voiceMessage.currentTime = 0;
}


/* =========================================
   RESTAURATION VISUELLE
========================================= */

function restoreSceneVisuals(sceneName) {

    if (sceneName === "question") {

        resetQuestionState();

        setTimeout(() => {
            placeNoButton();
        }, 100);

    }


    if (sceneName === "declaration") {

        /*
           Si on revient sur la déclaration,
           on reconstruit le poème.
        */

        if (!declarationStarted) {

            startDeclaration(false);

        }

    }


    if (sceneName === "photo") {

        restorePhotoState();

    }


    if (sceneName === "voice") {

        /*
           Le message vocal reste disponible.
        */

        if (voiceMessage) {

            voiceMessage.pause();

        }

    }

}


/* =========================================
   BOUTON RETOUR NAVIGATEUR
========================================= */

window.addEventListener(
    "popstate",
    event => {

        const sceneName =
            event.state?.scene || "intro";

        const sceneElement =
            sceneMap[sceneName] || sceneIntro;


        /*
           Si on quitte la scène Voice :
           arrêt du message vocal.
        */

        if (
            sceneName !== "voice" &&
            voiceMessage &&
            !voiceMessage.paused
        ) {

            voiceMessage.pause();

        }


        showScene(sceneElement);

        updateAudioForScene(sceneName);

        restoreSceneVisuals(sceneName);

    }
);


/* =========================================
   CANVAS
========================================= */

function resizeCanvas() {

    const ratio =
        window.devicePixelRatio || 1;

    fx.width =
        Math.floor(window.innerWidth * ratio);

    fx.height =
        Math.floor(window.innerHeight * ratio);

    fx.style.width = "100%";
    fx.style.height = "100%";

    ctx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );
}


window.addEventListener(
    "resize",
    resizeCanvas
);

resizeCanvas();


/* =========================================
   PARTICULES
========================================= */

function spawnParticles(
    x,
    y,
    amount = 10
) {

    for (
        let i = 0;
        i < amount;
        i++
    ) {

        particles.push({

            x,
            y,

            vx:
                (Math.random() - 0.5) * 3,

            vy:
                (Math.random() - 0.8) * 3,

            size:
                Math.random() * 2 + 1,

            life:
                50 + Math.random() * 40,

            color:
                Math.random() > 0.5
                    ? "255,183,213"
                    : "255,255,255"

        });

    }


    if (particles.length > 180) {

        particles.splice(
            0,
            particles.length - 180
        );

    }

}


/* =========================================
   ANIMATION
========================================= */

function animate() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    if (cursorTrail.length > 1) {

        ctx.beginPath();

        ctx.moveTo(
            cursorTrail[0].x,
            cursorTrail[0].y
        );


        cursorTrail.forEach(point => {

            ctx.lineTo(
                point.x,
                point.y
            );

        });


        ctx.strokeStyle =
            "rgba(255,220,240,.12)";

        ctx.lineWidth = 2;

        ctx.stroke();

    }


    particles.forEach(particle => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.025;

        particle.life -= 1;

        const alpha =
            Math.max(
                0,
                particle.life / 80
            );


        ctx.beginPath();

        ctx.fillStyle =
            `rgba(${particle.color},${alpha})`;

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });


    particles =
        particles.filter(
            p => p.life > 0
        );


    cursorTrail =
        cursorTrail.slice(-16);


    requestAnimationFrame(animate);
}


animate();


/* =========================================
   TRAINEE SOURIS
========================================= */

document.addEventListener(
    "pointermove",
    event => {

        cursorTrail.push({

            x: event.clientX,
            y: event.clientY

        });


        if (Math.random() < 0.06) {

            spawnParticles(
                event.clientX,
                event.clientY,
                1
            );

        }

    },
    { passive: true }
);


/* =========================================
   PAGE 1 → PAGE 2
========================================= */

continueBtn.addEventListener(
    "click",
    () => {

        goToScene(
            sceneQuestion,
            "question"
        );

        startMusic();

        spawnParticles(
            window.innerWidth / 2,
            window.innerHeight / 2,
            20
        );

        resetQuestionState();

    }
);


/* =========================================
   BOUTON NON
========================================= */

function placeNoButton() {

    if (!choices || !noBtn) {
        return;
    }


    const container =
        choices.getBoundingClientRect();

    const button =
        noBtn.getBoundingClientRect();

    const padding = 8;


    const maxX =
        Math.max(
            0,
            container.width -
            button.width -
            padding * 2
        );


    const maxY =
        Math.max(
            0,
            container.height -
            button.height -
            padding * 2
        );


    const x =
        padding +
        Math.random() * maxX;


    const y =
        padding +
        Math.random() * maxY;


    const rotation =
        (Math.random() - 0.5) * 20;


    const scale =
        Math.max(
            0.7,
            1 - noAttempts * 0.045
        );


    noBtn.style.transform =
        `translate(${x}px, ${y}px)
         rotate(${rotation}deg)
         scale(${scale})`;

}


/* =========================================
   FUITE DU NON
========================================= */

function escapeNo(event) {

    event.preventDefault();

    noAttempts++;


    const index =
        Math.min(
            noAttempts - 1,
            taunts.length - 1
        );


    taunt.textContent =
        taunts[index];


    const yesScale =
        Math.min(
            1.22,
            1 + noAttempts * 0.035
        );


    yesBtn.style.transform =
        `scale(${yesScale})`;


    placeNoButton();


    spawnParticles(
        event.clientX ||
        window.innerWidth / 2,

        event.clientY ||
        window.innerHeight / 2,

        8
    );


    if (noAttempts >= 7) {

        noBtn.style.opacity = "0";

        noBtn.style.pointerEvents =
            "none";


        setTimeout(() => {

            noBtn.style.display =
                "none";

        }, 400);


        taunt.textContent =
            "Bon... il ne reste plus qu'à dire OUI ❤️";

    }

}


noBtn.addEventListener(
    "pointerenter",
    event => {

        if (
            event.pointerType === "mouse"
        ) {

            escapeNo(event);

        }

    }
);


noBtn.addEventListener(
    "pointerdown",
    escapeNo,
    { passive: false }
);


/* =========================================
   POEME
========================================= */

function startDeclaration(
    fromUser = true
) {

    if (declarationStarted) {
        return;
    }


    declarationStarted = true;


    if (fromUser) {

        goToScene(
            sceneDeclaration,
            "declaration"
        );

    } else {

        showScene(sceneDeclaration);

    }


    clearDeclarationTimers();


    declarationText.innerHTML = "";

    finalBtn.classList.add("hidden");


    declarationLines.forEach(
        (line, index) => {

            const timer =
                setTimeout(() => {

                    const paragraph =
                        document.createElement("p");


                    paragraph.textContent =
                        line;


                    /*
                       Mise en valeur de certaines phrases.
                    */

                    if (
                        line.includes(
                            "Toi et moi, c'est à vie"
                        )
                    ) {

                        paragraph.style.fontWeight =
                            "700";

                        paragraph.style.fontSize =
                            "1.15em";

                    }


                    if (
                        line.includes(
                            "I love you"
                        )
                    ) {

                        paragraph.style.fontWeight =
                            "700";

                        paragraph.style.fontSize =
                            "1.2em";

                    }


                    declarationText.appendChild(
                        paragraph
                    );


                    requestAnimationFrame(
                        () => {

                            paragraph.classList.add(
                                "show"
                            );

                        }
                    );


                    /*
                       Quand le dernier texte
                       est affiché → bouton.
                    */

                    if (
                        index ===
                        declarationLines.length - 1
                    ) {

                        const finalTimer =
                            setTimeout(() => {

                                finalBtn.classList.remove(
                                    "hidden"
                                );

                            }, 1000);


                        declarationTimers.push(
                            finalTimer
                        );

                    }

                }, index * 1000);


            declarationTimers.push(timer);

        }
    );


    spawnParticles(
        window.innerWidth / 2,
        window.innerHeight / 2,
        35
    );

}


/* =========================================
   OUI
========================================= */

yesBtn.addEventListener(
    "click",
    () => {

        startDeclaration(true);

    }
);


/* =========================================
   DECLARATION → PHOTO
========================================= */

finalBtn.addEventListener(
    "click",
    () => {

        spawnParticles(
            window.innerWidth / 2,
            window.innerHeight / 2,
            60
        );


        goToScene(
            scenePhoto,
            "photo"
        );


        clearTimeout(photoTimer);


        /*
           Le petit message apparaît après
           quelques secondes.
        */

        photoTimer =
            setTimeout(() => {

                lastThing.classList.remove(
                    "hidden"
                );

            }, 3500);

    }
);


/* =========================================
   PHOTO → MESSAGE VOCAL
========================================= */

lastBtn.addEventListener(
    "click",
    () => {

        /*
           Musique de fond OFF
        */

        stopMusic();


        /*
           On arrête éventuellement
           le message vocal précédent.
        */

        if (voiceMessage) {

            voiceMessage.pause();

            voiceMessage.currentTime = 0;

        }


        goToScene(
            sceneVoice,
            "voice"
        );


        spawnParticles(
            window.innerWidth / 2,
            window.innerHeight / 2,
            35
        );

    }
);


/* =========================================
   MESSAGE VOCAL
========================================= */

if (voiceMessage) {

    voiceMessage.addEventListener(
        "play",
        () => {

            /*
               Sécurité :
               si le vocal démarre,
               la musique est coupée.
            */

            stopMusic();


            spawnParticles(
                window.innerWidth / 2,
                window.innerHeight / 2,
                15
            );

        }
    );


    voiceMessage.addEventListener(
        "ended",
        () => {

            spawnParticles(
                window.innerWidth / 2,
                window.innerHeight / 2,
                30
            );

        }
    );

}


/* =========================================
   RESIZE
========================================= */

window.addEventListener(
    "resize",
    () => {

        if (
            sceneQuestion.classList.contains(
                "active"
            )
        ) {

            setTimeout(
                placeNoButton,
                100
            );

        }

    }
);


/* =========================================
   ORIENTATION MOBILE
========================================= */

window.addEventListener(
    "orientationchange",
    () => {

        setTimeout(() => {

            resizeCanvas();


            if (
                sceneQuestion.classList.contains(
                    "active"
                )
            ) {

                placeNoButton();

            }

        }, 250);

    }
);


/* =========================================
   INITIALISATION
========================================= */

function initApp() {

    let initialSceneName =
        window.location.hash
            .replace("#", "")
            .trim();


    if (
        !sceneMap[initialSceneName]
    ) {

        initialSceneName =
            "intro";

    }


    /*
       On initialise l'historique
       sans créer une nouvelle entrée.
    */

    history.replaceState(
        { scene: initialSceneName },
        "",
        "#" + initialSceneName
    );


    showScene(
        sceneMap[initialSceneName]
    );


    /*
       Restauration selon la scène.
    */

    restoreSceneVisuals(
        initialSceneName
    );


    /*
       IMPORTANT :
       Si on ouvre directement une URL
       avec #voice, la musique reste coupée.
    */

    updateAudioForScene(
        initialSceneName
    );

}


/* =========================================
   LANCEMENT
========================================= */

initApp();