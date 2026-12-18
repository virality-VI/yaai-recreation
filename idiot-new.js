window.onload = function() {
    let audio = document.getElementById("bg_audio");

    // 1. Audio Logic
    let playAttempt = audio.play();
    if (playAttempt !== undefined) {
        playAttempt.catch(() => {
            document.addEventListener('click', () => audio.play(), { once: true });
        });
    }

    // 2. Window Logic Function
    let newWin;
    function startBouncingWindow() {
        if (newWin) return; // Prevent multiple windows
        
        newWin = window.open(window.location.href, "_blank", "width=500,height=500");
        
        let x = 0, y = 0;
        let dx = 5, dy = 5;

        function bounce() {
            x += dx;
            y += dy;
            if (x + 500 > screen.width || x < 0) dx = -dx;
            if (y + 500 > screen.height || y < 0) dy = -dy;
            if (newWin) newWin.moveTo(x, y);
        }
        setInterval(bounce, 5);
    }

    // 3. The 3-Second Delay + OnClick Fallback
    setTimeout(() => {
        // Attempt to open automatically after 3 seconds
        startBouncingWindow();
        
        // If blocked, open it on the next click
        if (!newWin || newWin.closed || typeof newWin.closed == 'undefined') {
            console.log("Window blocked. Click anywhere to spawn.");
            document.addEventListener('click', startBouncingWindow, { once: true });
        }
    }, 500); // 3000ms = 3 seconds

    window.onbeforeunload = () => "Are you sure you want to exit?";
};