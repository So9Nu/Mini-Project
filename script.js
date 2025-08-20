// Typing effect for intro
const intro = document.getElementById("intro");
const text = "Hey! I'm Ai-Agent,";
let i = 0;
// Google search functionality
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("btn-search");

searchBtn.onclick = () => {
  const query = searchInput.value.trim();
  if (query) {
    speak(`Searching Google for ${query}`);
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    window.open(url, "_blank");
    searchInput.value = ""; // clear input
  } else {
    speak("Please type something to search.");
  }
};
function typeWriter() {
  if (i < text.length) {
    intro.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}
window.onload = typeWriter;

// Speak function
function speak(message) {
  const speech = new SpeechSynthesisUtterance(message);
  speech.lang = "en-US";
  speech.rate = 1;
  window.speechSynthesis.speak(speech);
  content.innerText = message;
}

// Content display
const content = document.getElementById("content");

// Command functions
const commands = {
  greet: () => speak("Hello! How are you?"),
  time: () => {
    const time = new Date().toLocaleTimeString();
    speak(`The current time is ${time}`);
  },
  date: () => {
    const date = new Date().toDateString();
    speak(`Today's date is ${date}`);
  },
  google: () => {
    speak("Opening Google...");
    window.open("https://google.com", "_blank");
  },
  youtube: () => {
    speak("Opening YouTube...");
    window.open("https://youtube.com", "_blank");
  }
};

// Button click events
document.getElementById("btn-greet").onclick = commands.greet;
document.getElementById("btn-time").onclick = commands.time;
document.getElementById("btn-date").onclick = commands.date;
document.getElementById("btn-google").onclick = commands.google;
document.getElementById("btn-youtube").onclick = commands.youtube;


const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;

  recognition.onstart = () => content.innerText = "🎤 Listening...";
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    content.innerText = `You said: ${transcript}`;
    handleVoiceCommand(transcript);
  };
  recognition.onerror = (event) => content.innerText = `Error: ${event.error}`;

  document.getElementById("btn-voice").onclick = () => recognition.start();

  function handleVoiceCommand(message) {
    if (message.includes("hello") || message.includes("hi")) commands.greet();
    else if (message.includes("time")) commands.time();
    else if (message.includes("date")) commands.date();
    else if (message.includes("google")) commands.google();
    else if (message.includes("youtube")) commands.youtube();
    else speak("Sorry, I didn't understand that.");
  }
} else {
  alert("Your browser does not support speech recognition.");
}