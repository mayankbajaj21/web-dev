// ✅ A class that manages button clicks
class ButtonHandler extends EventTarget {
  constructor(buttonId) {
    super();
    this.button = document.getElementById(buttonId);
    // Attach click event
    this.button.addEventListener("click", () => {
      this.dispatchEvent(new Event("buttonClicked"));
    });
  }
}
// ✅ Create object of class
const btnHandler = new ButtonHandler("myBtn");
// ✅ Output area

const output = document.getElementById("output");
// ✅ Event Listener for custom event
btnHandler.addEventListener("buttonClicked", () => {
  output.textContent = "✅ Button was clicked! ";
});
