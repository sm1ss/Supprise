document.addEventListener('DOMContentLoaded', () => {
    // Get all the elements we'll need
    const screens = document.querySelectorAll('.screen');
    const music = document.getElementById('background-music');
    const surpriseGif = document.getElementById('surprise-gif');

    // Get all the buttons
    const btn1 = document.getElementById('btn-1');
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const btnGotIt = document.getElementById('btn-got-it');
    const btnCloser1 = document.getElementById('btn-closer-1');
    const btnCloser2 = document.getElementById('btn-closer-2');
    const btnReveal = document.getElementById('btn-reveal');
    const btnRestart = document.getElementById('btn-restart');

    let currentScreen = 1;

    // A simple function to switch between screens
    function showScreen(screenNumber) {
        screens.forEach((screen, index) => {
            if (index + 1 === screenNumber) {
                screen.classList.add('active');
            } else {
                screen.classList.remove('active');
            }
        });
        currentScreen = screenNumber;
    }

    // --- Button Click Events ---

    // Screen 1 -> Screen 2
    btn1.addEventListener('click', () => {
        showScreen(2);
        // Try to play music if available
        if (music) {
            music.play().catch(error => {
                console.log("Audio playback failed:", error);
                // Continue without audio if it fails
            });
        }
    });

    // Screen 2 -> Screen 4 (Clicked "Yes")
    btnYes.addEventListener('click', () => showScreen(4));

    // Screen 2 -> Screen 3 (Clicked "No")
    btnNo.addEventListener('click', () => showScreen(3));

    // Screen 3 -> Screen 2 (Loop back)
    btnGotIt.addEventListener('click', () => showScreen(2));

    // Screen 4 -> Screen 5
    btnCloser1.addEventListener('click', () => showScreen(5));

    // Screen 5 -> Screen 6
    btnCloser2.addEventListener('click', () => showScreen(6));

    // Screen 6 -> Final Screen (Reveal)
    btnReveal.addEventListener('click', () => {
        showScreen(7);
        // Pause the background music if available
        if (music) {
            music.pause();
        }
        // The GIF will automatically play since it's an animated GIF
        console.log("Showing surprise GIF!");
    });

    // Restart button functionality
    btnRestart.addEventListener('click', () => {
        // Reset everything to the beginning
        if (music) {
            music.pause();
            music.currentTime = 0;
        }
        showScreen(1);
    });

});