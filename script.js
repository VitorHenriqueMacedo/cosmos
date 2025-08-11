// script.js - starfield + mobile menu + performance tweaks
// Mobile menu toggle
document.getElementById('menuToggle').addEventListener('click', function(){
    document.getElementById('navLinks').classList.toggle('show');
});

// Starfield canvas
(function(){
    const canvas = document.getElementById('starfield');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let numStars = window.innerWidth < 600 ? 80 : 160;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        createStars();
    }
    window.addEventListener('resize', resize, {passive:true});
    resize();

    function createStars(){
        stars = [];
        for(let i=0;i<numStars;i++){
            stars.push({
                x: Math.random()*canvas.width,
                y: Math.random()*canvas.height,
                r: Math.random()*1.4 + 0.2,
                alpha: Math.random(),
                dAlpha: (Math.random()*0.02) - 0.01
            });
        }
    }

    function draw(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        for(const s of stars){
            s.alpha += s.dAlpha;
            if(s.alpha <= 0){ s.alpha = 0; s.dAlpha *= -1; }
            if(s.alpha >= 1){ s.alpha = 1; s.dAlpha *= -1; }
            ctx.globalAlpha = s.alpha;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }
    draw();
})();
