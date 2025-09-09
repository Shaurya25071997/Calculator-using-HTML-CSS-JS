let screen = document.getElementById('screen');
let buttons = document.querySelectorAll('button');
let screenValue = '';

for (let item of buttons) {
    item.addEventListener('click', (e) => {
        let buttonText = e.target.innerText;
        console.log('button text:', buttonText);

        if (buttonText === 'X') {
            buttonText = '*';
            screenValue += buttonText;
            screen.value = screenValue;

        } else if (buttonText === 'C') {
            screenValue = "";   // reset properly
            screen.value = "";  // also clear the screen

        } else if (buttonText === '=') {
            try {
                screen.value = eval(screenValue); // calculate
                screenValue = screen.value; // allow chaining
            } catch (err) {
                screen.value = "Error";
                screenValue = "";
            }

        } else {
            screenValue += buttonText;
            screen.value = screenValue;
        }
    });
}
