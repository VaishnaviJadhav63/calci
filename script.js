// document.addEventListener("DOMContentLoaded", () => {
//     const display = document.getElementById("display");
//     const buttons = document.querySelectorAll(".btn");

//     buttons.forEach(button => {
//         button.addEventListener("click", () => {
//             const value = button.getAttribute("data-value");

//             if (value === "c") {
//                 // Clear the screen
//                 display.value = "";
//             } else if (value === "=") {
//                 // Evaluate mathematical expression safely
//                 try {
//                     // Replace standard display operators if needed and evaluate
//                     display.value = eval(display.value);
//                 } catch (error) {
//                     display.value = "Error";
//                 }
//             } else {
//                 // Append clicked button value to display
//                 display.value += value;
//             }
//         });
//     });
// });


document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("display");
    const buttons = document.querySelectorAll(".btn");

    let currentInput = "";
    let operator = "";
    let firstNumber = "";

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.getAttribute("data-value");

            if (value === "c") {
                display.value = "";
                currentInput = "";
                operator = "";
                firstNumber = "";
            } else if (["+", "-", "*", "/"].includes(value)) {
                firstNumber = currentInput;
                operator = value;
                currentInput = "";
                display.value = operator;
            } else if (value === "=") {
                const num1 = parseFloat(firstNumber);
                const num2 = parseFloat(currentInput);
                let result;

                switch (operator) {
                    case "+": result = num1 + num2; break;
                    case "-": result = num1 - num2; break;
                    case "*": result = num1 * num2; break;
                    case "/":
                        if (num1 === 0 && num2 === 0) {
                            result = "Undefined"; // 0/0 case
                        } else if (num2 === 0) {
                            result = "Infinity"; // x/0 case
                        } else {
                            result = num1 / num2; // normal division
                        }
                        break;
                    default: result = "Error";
                }

                display.value = result;
                currentInput = result.toString();
                operator = "";
                firstNumber = "";
            } else {
                currentInput += value;
                display.value = currentInput;
            }
        });
    });
});
