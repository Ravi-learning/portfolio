// Scroll smoothly to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').slice(1);
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Enhanced scroll-to-top button
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollBtn.style.position = 'fixed';
scrollBtn.style.bottom = '20px';
scrollBtn.style.right = '20px';
scrollBtn.style.padding = '0.8rem 1rem';
scrollBtn.style.backgroundColor = '#1e3a8a';
scrollBtn.style.color = 'white';
scrollBtn.style.border = 'none';
scrollBtn.style.borderRadius = '50%';
scrollBtn.style.display = 'none';
scrollBtn.style.cursor = 'pointer';
scrollBtn.style.boxShadow = '0 4px 12px rgba(30, 58, 138, 0.3)';
scrollBtn.style.transition = 'all 0.3s ease';
scrollBtn.style.zIndex = '1000';
document.body.appendChild(scrollBtn);

// Hover effects for scroll button
scrollBtn.addEventListener('mouseenter', () => {
  scrollBtn.style.transform = 'translateY(-3px)';
  scrollBtn.style.boxShadow = '0 6px 16px rgba(30, 58, 138, 0.4)';
  scrollBtn.style.backgroundColor = '#ff6b6b';
});

scrollBtn.addEventListener('mouseleave', () => {
  scrollBtn.style.transform = 'translateY(0)';
  scrollBtn.style.boxShadow = '0 4px 12px rgba(30, 58, 138, 0.3)';
  scrollBtn.style.backgroundColor = '#1e3a8a';
});

window.addEventListener('scroll', () => {
  scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Intersection Observer for timeline animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe timeline items
document.addEventListener('DOMContentLoaded', () => {
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach(item => {
    observer.observe(item);
  });

  // Observe education cards
  const educationCards = document.querySelectorAll('.education-card');
  educationCards.forEach(card => {
    observer.observe(card);
  });
});

// Enhanced hover effects for timeline items
document.addEventListener('DOMContentLoaded', () => {
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  timelineItems.forEach(item => {
    const content = item.querySelector('.timeline-content');
    const dot = item.querySelector('.timeline-dot');
    
    item.addEventListener('mouseenter', () => {
      if (dot) {
        dot.style.transform = 'scale(1.3)';
        dot.style.boxShadow = '0 0 0 8px #1e3a8a, 0 8px 16px rgba(0,0,0,0.4)';
      }
    });
    
    item.addEventListener('mouseleave', () => {
      if (dot) {
        dot.style.transform = 'scale(1)';
        dot.style.boxShadow = '0 0 0 4px #1e3a8a, 0 4px 8px rgba(0,0,0,0.2)';
      }
    });
  });
});

// Enhanced hover effects for education cards
document.addEventListener('DOMContentLoaded', () => {
  const educationCards = document.querySelectorAll('.education-card');
  
  educationCards.forEach(card => {
    const icon = card.querySelector('.card-header i');
    
    card.addEventListener('mouseenter', () => {
      if (icon) {
        icon.style.transform = 'scale(1.2) rotate(10deg)';
        icon.style.color = '#ff8e8e';
      }
    });
    
    card.addEventListener('mouseleave', () => {
      if (icon) {
        icon.style.transform = 'scale(1) rotate(0deg)';
        icon.style.color = '#ff6b6b';
      }
    });
  });
});

// Add typing effect to the title
document.addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('.title');
  if (title) {
    const text = title.textContent;
    title.textContent = '';
    title.style.borderRight = '2px solid #ff6b6b';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        title.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        title.style.borderRight = 'none';
      }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
  }
});

// Add parallax effect to header
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  const scrolled = window.pageYOffset;
  const rate = scrolled * -0.5;
  
  if (header) {
    header.style.transform = `translateY(${rate}px)`;
  }
});

// Add skill bar animations
document.addEventListener('DOMContentLoaded', () => {
  const skillItems = document.querySelectorAll('.skills-list li');
  
  skillItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    
    setTimeout(() => {
      item.style.transition = 'all 0.5s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, index * 100);
  });
});
