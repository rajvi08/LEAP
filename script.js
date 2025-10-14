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

// Demo Functionality
document.addEventListener('DOMContentLoaded', function() {
  const uploadBlob = document.querySelector('.upload-blob');
  const jobResults = document.getElementById('job-results');
  const jobListings = document.getElementById('job-listings');

  // Make startDemo function globally available
  let isProcessing = false;
  window.startDemo = function() {
    if (isProcessing) return; // Prevent multiple executions
    isProcessing = true;
    startProcessingSequence();
  };

  function startProcessingSequence() {
    const uploadContent = uploadBlob.querySelector('.upload-content');
    const totalDuration = 5000; // 5 seconds total

    // Show bouncing ball animation
    uploadContent.innerHTML = `
      <div class="bouncing-ball"></div>
    `;
    
    // Wait 5 seconds then show results
    setTimeout(() => {
      // Show final results
      generateJobListings();
      jobResults.style.display = 'block';
      jobResults.scrollIntoView({ behavior: 'smooth' });
      
      // Reset upload area
      isProcessing = false; // Reset the processing flag
      uploadContent.innerHTML = `
        <h3>Try Again</h3>
        <p>Leap forth to run the demo again</p>
        <button class="upload-btn" onclick="startDemo()">Leap Forth</button>
      `;
    }, 5000);
  }

  function generateJobListings() {
    const sampleJobs = [
      {
        title: "Senior Software Engineer",
        company: "TechCorp Inc.",
        description: "We're looking for a passionate software engineer to join our growing team. You'll work on cutting-edge projects using modern technologies and collaborate with talented developers.",
        rating: "92",
        skillAlignment: "85%",
        keywordMatch: "78%",
        status: "open",
        visaSponsorship: "Available",
        skills: ["JavaScript", "React", "Node.js", "Python", "AWS"],
        missingSkills: ["Docker", "Kubernetes"],
        gaps: ["5+ years experience required", "Team leadership experience preferred"],
        url: "https://techcorp.com/careers/senior-engineer",
        salary: "$120k-150k"
      },
      {
        title: "Product Manager",
        company: "InnovateLab",
        description: "Lead product strategy and development for our flagship platform. Work closely with engineering, design, and business teams to deliver exceptional user experiences.",
        rating: "88",
        skillAlignment: "92%",
        keywordMatch: "85%",
        status: "urgent",
        visaSponsorship: "Not Available",
        skills: ["Product Management", "Agile", "User Research", "Analytics", "Strategy"],
        missingSkills: ["Technical Background"],
        gaps: ["MBA preferred", "3+ years PM experience"],
        url: "https://innovatelab.com/careers/product-manager",
        salary: "$100k-130k"
      }
    ];

    jobListings.innerHTML = sampleJobs.map(job => createJobCard(job)).join('');
  }

  function createJobCard(job) {
    const skillsHtml = job.skills.map(skill => 
      `<span class="skill-tag">${skill}</span>`
    ).join('');

    const missingSkillsHtml = job.missingSkills.map(skill => 
      `<span class="skill-tag missing">${skill}</span>`
    ).join('');

    const gapsHtml = job.gaps.map(gap => 
      `<div class="gap-item">${gap}</div>`
    ).join('');

    return `
      <div class="job-card">
        <div class="job-status ${job.status}">${job.status}</div>
        <div class="job-header">
          <h3 class="job-title">${job.title}</h3>
        </div>
        <div class="job-company">${job.company}</div>
        <div class="job-description">${job.description}</div>
        
        <div class="job-metrics">
          <div class="metric">
            <span class="metric-value">${job.rating}</span>
            <span class="metric-label">Rating</span>
          </div>
          <div class="metric">
            <span class="metric-value">${job.skillAlignment}</span>
            <span class="metric-label">Skill Match</span>
          </div>
          <div class="metric">
            <span class="metric-value">${job.keywordMatch}</span>
            <span class="metric-label">Keywords</span>
          </div>
          <div class="metric">
            <span class="metric-value">${job.salary}</span>
            <span class="metric-label">Salary</span>
          </div>
          <div class="metric">
            <span class="metric-value">${job.visaSponsorship}</span>
            <span class="metric-label">Visa Sponsorship</span>
          </div>
        </div>

        <div class="job-skills">
          <div class="skills-title">Your Skills:</div>
          <div class="skill-tags">${skillsHtml}</div>
        </div>

        <div class="job-skills">
          <div class="skills-title">Missing Skills:</div>
          <div class="skill-tags">${missingSkillsHtml}</div>
        </div>

        <div class="job-gaps">
          <div class="skills-title">Experience Gaps:</div>
          ${gapsHtml}
        </div>

        <div class="job-actions">
          <a href="${job.url}" target="_blank" class="job-btn primary">View Job</a>
          <button class="job-btn secondary" onclick="generateCoverLetter('${job.title}', '${job.company}')">Generate Cover Letter</button>
        </div>
      </div>
    `;
  }

  // Cover letter generation
  window.generateCoverLetter = function(title, company) {
    const coverLetter = `
Dear Hiring Manager,

I am writing to express my strong interest in the ${title} position at ${company}. Based on my analysis of the job requirements and my professional background, I believe I am an excellent fit for this role.

My experience aligns well with the key requirements for this position, and I am particularly excited about the opportunity to contribute to ${company}'s innovative projects. I have demonstrated success in similar roles and am confident that my skills and passion make me a valuable addition to your team.

I would welcome the opportunity to discuss how my background and enthusiasm can contribute to ${company}'s continued success. Thank you for considering my application.

Best regards,
[Your Name]
    `;

    // Create a new window with the cover letter
    const newWindow = window.open('', '_blank', 'width=600,height=400');
    newWindow.document.write(`
      <html>
        <head>
          <title>Cover Letter - ${title} at ${company}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
            h1 { color: #333; border-bottom: 2px solid #00ffff; padding-bottom: 10px; }
            .cover-letter { white-space: pre-line; margin: 20px 0; }
            .actions { margin-top: 20px; }
            button { background: #00ffff; color: #000; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-right: 10px; }
          </style>
        </head>
        <body>
          <h1>Cover Letter for ${title} at ${company}</h1>
          <div class="cover-letter">${coverLetter}</div>
          <div class="actions">
            <button onclick="window.print()">Print</button>
            <button onclick="navigator.clipboard.writeText(document.querySelector('.cover-letter').textContent)">Copy to Clipboard</button>
          </div>
        </body>
      </html>
    `);
  };
});