window.onload=function(){
    alert("Welcome to ELectronify")
}



document.getElementById("year").textContent = "Year: " + new Date().getFullYear();

function getStock(id){
    let check = document.getElementById(id).textContent;
    if (check.includes('In Stock')){
        alert("Item is IN STOCK");
    } else {
        alert("Item is OUT of STOCK");
    }
}


function validateForm() {
          let name = document.getElementById("name").value;          
          let email = document.getElementById("email").value;          
          let pass = document.getElementById("pass").value;          

          if (name == "" || email == "" || pass == "") {
                alert("All fields must be filled out!");
                return false;
           }
}

document.getElementById("sendbtn").addEventListener("click", sendMessage);


function sendMessage() {
    let inputBox = document.getElementById("userinput");
    let input = inputBox.value.toLowerCase().trim();

    if (input === "") return;

    let chatLog = document.getElementById("chatwindow");

    let userMsg = document.createElement("p");
    userMsg.textContent = "You: " + input;
    userMsg.style.textAlign = "right";
    chatLog.appendChild(userMsg);

    let botMsg = document.createElement("p");
    botMsg.textContent = "ElectroAI: " + getBotResponse(input);
    botMsg.style.textAlign = "left";
    chatLog.appendChild(botMsg);

    inputBox.value = "";

    chatLog.scrollTop = chatLog.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! How can I help you today?";
    } else if (input.includes("price")) {
        return "Our prices vary by product. Which one are you interested in?";
    } else if (input.includes("contact")) {
        return "You can reach us at mrehanbilal19@gmail.com or 0322-7039393.";
    } else if (input.includes("bye")) {
        return "Goodbye! Have a nice day!";
    } else {
        return "Sorry, I didn't understand that. Please try again.";
    }
}
