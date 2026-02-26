import React, { useEffect } from "react";

const VoiceAssistant = () => {

   useEffect(() => {
      const recognition = new window.webkitSpeechRecognition();
      recognition.lang = "ta-IN";
      recognition.continuous = true;

      recognition.onresult = function(event) {
         const text =
            event.results[event.results.length - 1][0].transcript;
         console.log("User said:", text);
         processCommand(text);   // 👈 calling function here
      };

      recognition.start();
   }, []);

   // 👇👇 PASTE YOUR FUNCTION HERE
   const processCommand = async (text) => {
      const response = await fetch("http://localhost:5000/process", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ message: text })
      });

      const data = await response.json();
      executeAction(data);
   };

   const executeAction = (data) => {
      console.log("Action from backend:", data);

      if (data.action === "NAVIGATE") {
         window.location.href = "/" + data.page;
      }

      if (data.action === "FILL_FIELD") {
         document.getElementById(data.field).focus();
      }
   };

   return (
      <div>
         <button>🎤 Voice Assistant Running...</button>
      </div>
   );
};

export default VoiceAssistant;