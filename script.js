document.addEventListener("DOMContentLoaded", () => {
  const chatMessages = document.getElementById("chat-messages");
  const userInput = document.getElementById("user-input");
  const sendButton = document.getElementById("send-button");

  const API_KEY = "306781b45220395befe1f185a999f758"; 

  function addMessage(message, isUser = false) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add(isUser ? "user-message" : "bot-message");
    messageDiv.innerHTML = `<p>${message}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  async function getWeather(city) {
    try {
     
      const formattedCity = `${city},IN`; 
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(formattedCity)}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();
      console.log(data); // Debug output (optional)

      if (data.cod === 200) {
        const temp = data.main.temp;
        const desc = data.weather[0].description;
        return `🌡️ The temperature in ${data.name} is ${temp}°C with ${desc}.`;
      } else {
        return `❌ Sorry, I couldn't find weather data for "${city}". Please try another location.`;
      }
    } catch (error) {
      return "⚠️ Error fetching weather. Please check your internet connection or try again later.";
    }
  }

  sendButton.addEventListener("click", async () => {
    const userText = userInput.value.trim();
    if (userText === "") return;

    addMessage(userText, true);
    userInput.value = "";

    const reply = await getWeather(userText);
    addMessage(reply, false);
  });

  userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      sendButton.click();
    }
  });
});
