document.addEventListener('DOMContentLoaded', function() {
  const blobs = document.querySelectorAll('.blob');
  let time = 0;

  function animateBlobs() {
    time += 0.02;

    blobs.forEach((blob, index) => {
      const amplitudeX = 200 + index * 30; 
      const amplitudeY = 150 + index * 20;
      const speedX = 0.2 + index * 0.05;
      const speedY = 0.15 + index * 0.03;

      const x = Math.sin(time * speedX + index) * amplitudeX;
      const y = Math.cos(time * speedY + index) * amplitudeY;
      blob.style.transform = `translate(${x}px, ${y}px)`;

      // Amoebic morphing
      if (blob.classList.contains('amoebic')) {
        const t = Math.sin(time * 0.5 + index);
        const topLeft = 50 + 25 * Math.sin(t + index);
        const topRight = 50 + 20 * Math.cos(t + index);
        const bottomRight = 50 + 30 * Math.sin(t * 0.5 + index);
        const bottomLeft = 50 + 15 * Math.cos(t * 0.5 + index);
        blob.style.borderRadius = `${topLeft}% ${topRight}% ${bottomRight}% ${bottomLeft}%`;
      }
    });

    requestAnimationFrame(animateBlobs);
  }
  animateBlobs();

  // Scroll-based morph
  let ticking = false;
  function updateScroll() {
    const scrolled = window.pageYOffset;
    const scrollFactor = Math.min(scrolled / 1000, 1);

    blobs.forEach((blob, index) => {
      if (!blob.classList.contains('amoebic')) {
        const variation = 20;
        const t = Math.sin(scrollFactor * Math.PI * 2 + index);
        const topLeft = 50 + variation * t;
        const topRight = 50 + variation * -t;
        const bottomRight = 50 + variation * t * 0.5;
        const bottomLeft = 50 + variation * -t * 0.5;
        blob.style.borderRadius = `${topLeft}% ${topRight}% ${bottomRight}% ${bottomLeft}%`;
      }
    });

    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick);
  
  
  // Add GSAP animations for smooth panel reveals
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate panels on scroll
    gsap.utils.toArray('.panel').forEach((panel, index) => {
      gsap.fromTo(panel, 
        { 
          opacity: 0, 
          y: 50,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
    
    // Animate team cards with stagger
    gsap.fromTo('.card', 
      { 
        opacity: 0, 
        y: 30,
        rotationY: 15
      },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.team-cards',
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }
});

// Button hover effects
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px) scale(1.05)';
    this.style.boxShadow = '0 8px 25px rgba(0, 255, 255, 0.3)';
  });
  
  button.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
    this.style.boxShadow = '0 4px 15px rgba(0, 255, 255, 0.2)';
  });
});