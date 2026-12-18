window.onload = function() {
    let audio = document.getElementById("bg_audio");

    // 1. Fixed Audio Logic
    let playAttempt = audio.play();

    if (playAttempt !== undefined) {
        playAttempt.catch(error => {
            console.log("Autoplay blocked. Waiting for user interaction...");
            
            document.addEventListener('click', () => {
                audio.play();
            }, { once: true });
        }); // Added missing ); here
    }

    console.log("stupid 😭");
    
    let x = 0, y = 0;
    let dx = 5, dy = 5;

    // 2. Window Logic
    // Note: Most browsers will block this until the first click
    let newWin = window.open(window.location.href, "_blank", "width=500,height=500");

    function bounce() {
        x += dx;
        y += dy;

        if (x + 500 > screen.width || x < 0) dx = -dx;
        if (y + 500 > screen.height || y < 0) dy = -dy;

        if (newWin) {
            newWin.moveTo(x, y);
        }
    }

    setInterval(bounce, 10);

    window.onbeforeunload = function() {
        return "Are you sure you want to exit?";
    };
};