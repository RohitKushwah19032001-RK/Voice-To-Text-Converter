const SpeechRecognition = window.SpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continous = true;
recognition.interimResult = true;

const output = document.getElementById("output");



    // When speech is recognized
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      output.innerText = transcript;
      output.classList.remove("default");
      output.classList.add("active");
    };

    // Start button
    document.getElementById("start").onclick = () => {
      recognition.start();
      output.innerText = "Listening... 🎙️";
         output.classList.remove("default");
      output.classList.add("active");
     
    };

    // Clear button
    document.getElementById("clr").onclick = () => {
      output.innerText = "Your speech will appear here...";
        output.classList.remove("default");
      output.classList.add("active");
    };