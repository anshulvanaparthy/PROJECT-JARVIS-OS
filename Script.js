"use strict";

const clock = document.getElementById("clock");
const coreStatus = document.querySelector(".core-status");
const coreMessage = document.getElementById("core-message");

function updateClock() {
    if (clock) {
        clock.textContent =
            new Date().toLocaleTimeString("en-IN");
    }
}

updateClock();
setInterval(updateClock, 1000);

/**
 * @param {string} status
 * @param {string} message
 */
function setStatus(status, message) {
    if (coreStatus) coreStatus.textContent = status;
    if (coreMessage) coreMessage.textContent = message;
}

/**
 * @param {string} message
 */
function jarvis(message) {
    if (!("speechSynthesis" in window)) {
        alert(message);
        return;
    }

    window.speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(message);
    voice.lang = "en-IN";
    voice.rate = 0.95;
    voice.pitch = 0.9;

    voice.onend = function() {
        setStatus("SYSTEM READY", "AWAITING YOUR COMMAND");
    };

    setStatus("SPEAKING", message);
    window.speechSynthesis.speak(voice);
}

function systemStatus() {
    setStatus("ONLINE", "ALL SYSTEMS OPERATIONAL");
    jarvis("JARVIS is online. All systems are operational.");
}

function greeting() {
    setStatus("ACTIVE", "WELCOME BACK");
    jarvis("Hello! I am JARVIS. How can I help you?");
}

function diagnostics() {
    setStatus("CHECKING", "RUNNING DIAGNOSTICS");
    jarvis("Diagnostics complete. Systems are ready.");
}

function startListening() {
    const Recognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!Recognition) {
        jarvis("Voice recognition is not supported in this browser.");
        return;
    }

    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function() {
        setStatus("LISTENING", "SPEAK YOUR COMMAND");
    };

    recognition.onresult = function(event) {
        const command =
            event.results[0][0].transcript.toLowerCase();

        if (command.includes("hello")) {
            greeting();
        } else if (command.includes("time")) {
            jarvis("The time is " + new Date().toLocaleTimeString());
        } else if (command.includes("status")) {
            systemStatus();
        } else if (command.includes("diagnostics")) {
            diagnostics();
        } else {
            jarvis("I heard you say " + command);
        }
    };

    recognition.onerror = function() {
        setStatus("READY", "VOICE INPUT ERROR");
    };

    recognition.onend = function() {
        if (coreStatus &&
            coreStatus.textContent === "LISTENING") {
            setStatus("SYSTEM READY", "AWAITING YOUR COMMAND");
        }
    };

    try {
        recognition.start();
    } catch (error) {
        setStatus("READY", "VOICE SYSTEM UNAVAILABLE");
    }
}

window.systemStatus = systemStatus;
window.greeting = greeting;
window.diagnostics = diagnostics;
window.startListening = startListening;

setStatus("SYSTEM READY", "AWAITING YOUR COMMAND");

console.log("JARVIS OS READY");