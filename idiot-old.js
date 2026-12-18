    let x = 0, y = 0;
    let dx = 5, dy = 5;
    
    function startResearch() {
        // 1. Attempt to open a "child" window (Modern browsers usually block this)
        // Note: This only works if the user allows popups for CodeHS!
        window.open(window.location.href, "_blank", "width=300,height=300");
    
        // 2. Start the bouncing movement
        setInterval(bounce, 10);
    }
    
    function bounce() {
        x += dx;
        y += dy;
    
        // Check boundaries of the user's screen
        if (x + 300 > screen.width || x < 0) dx = -dx;
        if (y + 300 > screen.height || y < 0) dy = -dy;
    
        // Modern browsers like Chrome/Firefox often IGNORE this command
        // for security reasons to prevent "window shaking" attacks.
        window.moveTo(x, y);
    }
    
    // 3. The "Uncloseable" Logic (Historical)
    window.onbeforeunload = function() {
        return "Are you sure you want to exit the research?";
}