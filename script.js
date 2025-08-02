// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1200, // Duration of animations in milliseconds
    once: true, // Animation only happens once
});

// GSAP Animations
gsap.from(".nav-links li", {
    duration: 1,
    opacity: 0,
    y: -20,
    stagger: 0.2,
    ease: "power2.out",
    delay: 0.5
});

gsap.from(".main-heading", {
    duration: 1.5,
    opacity: 0,
    y: -50,
    ease: "power2.out",
    delay: 0.5
});

gsap.from(".sub-heading", {
    duration: 1.5,
    opacity: 0,
    y: -30,
    ease: "power2.out",
    delay: 1
});

gsap.from(".btn", {
    duration: 1,
    opacity: 0,
    scale: 0.8,
    ease: "bounce.out",
    delay: 1.5
});

// Typing Animation
const typingTextElement = document.getElementById('typing-text');
const typingText = typingTextElement.innerHTML;
typingTextElement.innerHTML = '';
let index = 0;

function type() {
    if (index < typingText.length) {
        typingTextElement.innerHTML += typingText.charAt(index);
        index++;
        setTimeout(type, 30); // Adjust typing speed here
    }
}

type();

// Progress Bar Animation
const progressBars = document.querySelectorAll('.progress-bar');

function animateProgressBars() {
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        gsap.to(bar, {
            duration: 1.5,
            width: `${progress}%`,
            ease: "power2.out",
            onStart: () => bar.style.opacity = 1 // Fade in progress bars
        });
    });
}

document.addEventListener('scroll', () => {
    const sectionSkills = document.getElementById('skills');
    const sectionSkillsPosition = sectionSkills.getBoundingClientRect().top;

    if (sectionSkillsPosition < window.innerHeight * 0.8) {
        animateProgressBars();
        // Remove the event listener after animation to prevent re-trigger
        document.removeEventListener('scroll', arguments.callee);
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
