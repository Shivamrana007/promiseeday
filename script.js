// Global confetti function
function triggerConfetti(colors) {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: colors || ['#6c5ce7', '#a29bfe', '#ffffff'] // Default purple/white
    });
}