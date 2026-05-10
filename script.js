// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
    duration: 1.5, // Slower, more elegant scroll
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 0.8, // Slightly softer wheel
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync GSAP with Lenis
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time)=>{
  lenis.raf(time * 1000)
});
gsap.ticker.lagSmoothing(0, 0);

document.addEventListener("DOMContentLoaded", () => {
    
    // Navbar Scroll Effect
    const nav = document.querySelector('.top-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 1. Initial Hero Animations
    const tl = gsap.timeline();
    
    tl.to(".fade-in-up.hero-subtext", {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out"
    })
    .to(".fade-in-up.hero-heading", {
        y: 0,
        opacity: 1,
        duration: 2,
        ease: "power3.out"
    }, "-=1.2")
    .to(".fade-in-up.btn-discover", {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out"
    }, "-=1.5");

    // 2. Scroll Reveal Animations (Very gentle and slow)
    const fadeUpElements = gsap.utils.toArray('.fade-in-up:not(.hero-subtext):not(.hero-heading):not(.btn-discover)');
    
    fadeUpElements.forEach(element => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: "top 90%", // Trigger slightly lower for delayed effect
                toggleActions: "play none none none" // Only play once
            },
            y: 0,
            opacity: 1,
            duration: 1.8,
            ease: "power2.out"
        });
    });

    const fadeInElements = gsap.utils.toArray('.fade-in');
    
    fadeInElements.forEach(element => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            opacity: 1,
            duration: 2.5,
            ease: "power2.out"
        });
    });

    // 3. Parallax Effect for Hero and Highlight Image
    const parallaxImages = gsap.utils.toArray('.parallax-img');
    
    parallaxImages.forEach(img => {
        const speed = img.getAttribute('data-speed') || 0.7;
        
        gsap.fromTo(img, 
            { y: "0%" },
            {
                y: "20%", // Move down as we scroll down
                ease: "none",
                scrollTrigger: {
                    trigger: img.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            }
        );
    });
});
