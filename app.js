
// ===================================
// AETHERMIND AI - MAIN JAVASCRIPT
// ===================================

// 1. IMAGE PREVIEW
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");

imageInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image.");
    return;
  }

  imagePreview.src = URL.createObjectURL(file);
  imagePreview.hidden = false;
});


// 2. VOICE ASSISTANT - TEXT TO SPEECH
const speakBtn = document.getElementById("speakBtn");

speakBtn.addEventListener("click", function () {
  if (!("speechSynthesis" in window)) {
    alert("Speech is not supported in this browser.");
    return;
  }

  const message = new SpeechSynthesisUtterance(
    "Hello! Welcome to AetherMind AI. Think beyond. See beyond. Do more."
  );

  message.lang = "en-IN";
  message.rate = 0.9;
  message.pitch = 0.9;

  speechSynthesis.cancel();
  speechSynthesis.speak(message);
});


// 3. VOICE RECOGNITION
const listenBtn = document.getElementById("listenBtn");
const voiceResult = document.getElementById("voiceResult");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

listenBtn.addEventListener("click", function () {
  if (!SpeechRecognition) {
    voiceResult.textContent =
      "Voice recognition is not supported in this browser.";
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  voiceResult.textContent = "Listening... Speak now.";

  recognition.onresult = function (event) {
    const result = event.results[0][0].transcript;
    voiceResult.textContent = "You said: " + result;
  };

  recognition.onerror = function (event) {
    voiceResult.textContent =
      "Voice error: " + event.error;
  };

  recognition.onend = function () {
    listenBtn.textContent = "Start Listening";
  };

  listenBtn.textContent = "Listening...";
  recognition.start();
});


// 4. SMART READER - OCR
const ocrInput = document.getElementById("ocrInput");
const ocrStatus = document.getElementById("ocrStatus");

ocrInput.addEventListener("change", async function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    ocrStatus.textContent = "Please choose an image.";
    return;
  }

  ocrStatus.textContent = "Loading OCR engine...";

  try {
    if (!window.Tesseract) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src =
          "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }

    ocrStatus.textContent = "Reading image... Please wait.";

    const result = await Tesseract.recognize(
      file,
      "eng",
      {
        logger: function (info) {
          if (info.status === "recognizing text") {
            ocrStatus.textContent =
              "Reading: " +
              Math.round(info.progress * 100) +
              "%";
          }
        }
      }
    );

    const extractedText = result.data.text.trim();

    ocrStatus.textContent = extractedText
      ? "Extracted text:\n" + extractedText
      : "No readable text found.";

  } catch (error) {
    console.error(error);
    ocrStatus.textContent =
      "OCR failed. Check your internet connection and try again.";
  }
});


// 5. SMART TASK MANAGER
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

try {
  tasks = JSON.parse(localStorage.getItem("aethermindTasks")) || [];
} catch (error) {
  tasks = [];
}

function saveTasks() {
  localStorage.setItem(
    "aethermindTasks",
    JSON.stringify(tasks)
  );
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const deleteBtn = document.createElement("button");

    span.textContent = task;
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

function addTask() {
  const task = taskInput.value.trim();

  if (!task) {
    alert("Please enter a task.");
    return;
  }

  tasks.push(task);
  saveTasks();
  renderTasks();

  taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

renderTasks();


// 6. THEME BUTTON
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    document.body.style.background = "#edf1ff";
    document.body.style.color = "#11152d";
    themeBtn.textContent = "☀";
  } else {
    document.body.style.background = "#080b18";
    document.body.style.color = "#f4f5ff";
    themeBtn.textContent = "◐";
  }
});

console.log("AetherMind AI initialized successfully!");
