const typedText = "Full Stack Developer";
let index = 0;

function typing() {
    if (index < typedText.length) {
        document.getElementById("typed").innerHTML += typedText.charAt(index);
        index++;
        setTimeout(typing, 80);
    }
}

typing();
function downloadResume() {
  const link = document.createElement("a");
  link.href = "./resume.pdf";  
  link.download = "resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}