const chat = document.getElementById('chat');
const userInput = document.getElementById('user-input');

let userFacts = {};

// Add message to chat
function addToChat(sender, message) {
    const msgDiv = document.createElement('div');
    msgDiv.textContent = `${sender}: ${message}`;
    chat.appendChild(msgDiv);
    chat.scrollTop = chat.scrollHeight;
}

// Respond to user input
async function respondToCommand(command) {
    const cmd = command.toLowerCase();
    let response = "";

    // Respond to her name
    if (cmd.includes("cassandra")) {
        response = ["Hmm?", "Yes?", "Listening!"][Math.floor(Math.random()*3)];
    }
    // Learn name
    else if (cmd.includes("my name is")) {
        const name = command.split("is")[1].trim();
        userFacts.name = name;
        response = `Nice to meet you, ${name}!`;
    }
    // Weather
    else if (cmd.includes("weather")) {
        let city = "Sofia";
        const words = cmd.split(" ");
        const inIndex = words.indexOf("in");
        if (inIndex != -1 && words.length > inIndex + 1) city = words[inIndex + 1];
        response = await getWeather(city);
    }
    // Time
    else if (cmd.includes("time")) {
        response = `Current time: ${new Date().toLocaleTimeString()}`;
    }
    // General smart responses
    else if (["sad", "bored", "unhappy"].some(w => cmd.includes(w))) {
        response = "I understand. Want to talk about it?";
    } 
    else if (["happy", "fun", "excited"].some(w => cmd.includes(w))) {
        response = "That's great! Tell me more!";
    } 
    else {
        response = ["Tell me more.", "Hmm… thinking…", "Fascinating!", "I see. Continue…", "Can you elaborate?"][Math.floor(Math.random()*5)];
    }

    addToChat("Cassandra", response);
}

// Fetch weather from OpenWeatherMap
async function getWeather(city="Sofia") {
    const apiKey = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap key
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await res.json();
        if (data.cod !== 200) return "Weather data not available.";
        const temp = data.main.temp;
        const desc = data.weather[0].description;
        return `Weather in ${city}: ${desc}, ${temp}°C`;
    } catch {
        return "Failed to retrieve weather.";
    }
}

// Handle Enter key
userInput.addEventListener('keydown', async (e) => {
    if (e.key === "Enter" && userInput.value.trim() !== "") {
        const text = userInput.value.trim();
        addToChat("You", text);
        await respondToCommand(text);
        userInput.value = "";
    }
});

// Initial greeting
addToChat("Cassandra", "Is everything in the house okay? Cleaning done, pets fine, contacts off?");
