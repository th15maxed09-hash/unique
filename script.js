document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Scroll Animations (Intersection Observer)
    // ==========================================
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the viewport bottom
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed to improve performance
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // ==========================================
    // 2. Perfected Mobile Menu Toggle
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    const menuIcon = mobileMenuBtn.querySelector('i');
    const body = document.body;

    function toggleMenu() {
        navLinks.classList.toggle('active');
        body.classList.toggle('menu-open'); // Toggles overlay via CSS
        
        if (navLinks.classList.contains('active')) {
            // Menu is Open
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
            body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            // Menu is Closed
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
            body.style.overflow = ''; // Restore background scrolling
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);

    // Close mobile menu when clicking a navigation link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Close mobile menu when clicking outside (on the dark overlay)
    document.addEventListener('click', (e) => {
        if (body.classList.contains('menu-open') && 
            !navLinks.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            toggleMenu();
        }
    });

    // ==========================================
    // 3. Branch Data & Selection Logic
    // ==========================================
    const branches = {
        downtown: {
            name: "Downtown Flagship Store",
            address: "123 Luxury Avenue, City Center, CC 10001",
            mapQuery: "123+Luxury+Avenue"
        },
        westside: {
            name: "Westside Premium Outlet",
            address: "88 Retail Park, Westside Boulevard, WS 20022",
            mapQuery: "88+Retail+Park+Westside"
        },
        northwood: {
            name: "Northwood Design Studio",
            address: "450 Industrial Estate, Northwood, NW 30033",
            mapQuery: "450+Industrial+Estate+Northwood"
        }
    };

    const branchSelect = document.getElementById('branch-select');
    const bName = document.getElementById('b-name');
    const bAddress = document.getElementById('b-address');
    const bDirectionBtn = document.getElementById('b-direction-btn');

    if(branchSelect) {
        branchSelect.addEventListener('change', (e) => {
            const selectedBranch = branches[e.target.value];
            const branchDetailsCard = document.getElementById('branch-details');
            
            // Fade out & slight slide down effect
            branchDetailsCard.style.opacity = '0';
            branchDetailsCard.style.transform = 'translateY(10px)';
            branchDetailsCard.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                bName.textContent = selectedBranch.name;
                bAddress.textContent = selectedBranch.address;
                // Formats the Google Maps URL dynamically
                bDirectionBtn.href = `https://maps.google.com/?q=${selectedBranch.mapQuery}`;
                
                // Fade in & slide up effect
                branchDetailsCard.style.opacity = '1';
                branchDetailsCard.style.transform = 'translateY(0)';
            }, 300);
        });
    }

    // ==========================================
    // 4. Form Submission & CSS Toast Notification
    // ==========================================
    const callbackForm = document.getElementById('callbackForm');
    const toast = document.getElementById('toast-notification');

    if(callbackForm) {
        callbackForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            // Show the toast notification by adding the CSS class
            toast.classList.add('show');
            
            // Reset the form fields
            callbackForm.reset();
            
            // Hide the toast after 4 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        });
    }
});
