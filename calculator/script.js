
const input = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
let string = "";

buttons.forEach((x) => {
  x.addEventListener("click", () => {
    const value = x.value || x.innerText;

    if (value === "AC") {
      string = "";
      input.value = "";
      return;
    }

    if (value === "D") {
      string = string.slice(0, -1);
      input.value = string;
      input.scrollLeft = input.scrollWidth;
      return;
    }

    if (value === "=") {
      try {
        const result = eval(string);
        input.value = result;
        string = String(result);
      input.scrollLeft = input.scrollWidth;

      } catch {
        input.value = "Error";
        string = "";
      }
      return;
    }
    else{
    string += value;
    input.value = string;
     input.scrollLeft = input.scrollWidth;
    }
  });
});