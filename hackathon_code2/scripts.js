// Smooth scroll for anchor links (only if target exists)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // Card hover animation (pop effect)
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.glass-card, .feature-card').forEach(card => {
      card.addEventListener('mouseenter', function() {
        card.style.transform = 'translateY(-8px) scale(1.04)';
      });
      card.addEventListener('mouseleave', function() {
        card.style.transform = 'translateY(0) scale(1)';
      });
    });
  
    // Hero button ripple effect
    var heroBtn = document.querySelector('.hero-btn');
    if (heroBtn) {
      heroBtn.style.position = 'relative';
      heroBtn.addEventListener('click', function(e) {
        var oldRipple = this.querySelector('.ripple');
        if (oldRipple) oldRipple.remove();
  
        var x = e.clientX - e.target.getBoundingClientRect().left;
        var y = e.clientY - e.target.getBoundingClientRect().top;
        var ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        this.appendChild(ripple);
        setTimeout(function() { ripple.remove(); }, 600);
      });
    }
  
    // Mobile menu toggle
    var navbar = document.querySelector('.navbar');
    var navLinks = document.querySelector('.nav-links');
    if (navbar && navLinks && !document.querySelector('.menu-toggle')) {
      var menuToggle = document.createElement('button');
      menuToggle.className = 'menu-toggle';
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      menuToggle.style.background = 'none';
      menuToggle.style.border = 'none';
      menuToggle.style.color = '#f7fafc';
      menuToggle.style.fontSize = '1.5rem';
      menuToggle.style.cursor = 'pointer';
      menuToggle.style.display = 'none';
  
      function handleResize() {
        if (window.innerWidth <= 900) {
          menuToggle.style.display = 'block';
          navLinks.classList.remove('active');
        } else {
          menuToggle.style.display = 'none';
          navLinks.classList.remove('active');
        }
      }
      window.addEventListener('resize', handleResize);
      handleResize();
  
      menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
      });
      navbar.appendChild(menuToggle);
    }

    document.getElementById("loginForm")?.addEventListener("submit", async function(e){

    e.preventDefault();

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    const response = await fetch("http://localhost:5000/api/login",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            email:email,
            password:password
        })
    })

    const data = await response.json()

    if(data.success){
        window.location.href="dashboard.html"
    }
    else{
        document.getElementById("message").innerText="Invalid login"
    }

})

document.getElementById("carbonForm")?.addEventListener("submit", async function(e){

e.preventDefault()

const hours = document.getElementById("hours").value
const device = document.getElementById("device").value

const factor = {
phone:0.05,
laptop:0.1,
desktop:0.2,
tablet:0.08
}

const carbon = hours * factor[device]

document.getElementById("carbonResult").innerText =
"Estimated Carbon Footprint: " + carbon.toFixed(2) + " kg CO2"

await fetch("http://localhost:5000/api/carbon",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

device:device,
hours:hours,
carbon:carbon

})

})

})

  });