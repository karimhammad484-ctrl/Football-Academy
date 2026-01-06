// --- 1. Achievement Counter Animation ---
const counters = document.querySelectorAll('.counter');
const speed = 200; 

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target'); 
        const count = +counter.innerText; 

        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 15);
        } else {
            counter.innerText = target + "+"; 
        }
    };
    updateCount();
});

// --- 2. Sign-Up Logic ---
const signupForm = document.getElementById('signupForm');

if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const user = {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            pass: document.getElementById('password').value
        };

        localStorage.setItem('userAccount', JSON.stringify(user));
        alert("Registration Successful! You can now login.");
        window.location.href = "login.html"; 
    });
}

// --- 3. Login Logic ---
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailInput = document.getElementById('loginEmail').value;
        const passInput = document.getElementById('loginPassword').value;
        const storedUser = JSON.parse(localStorage.getItem('userAccount'));

        if (storedUser && emailInput === storedUser.email && passInput === storedUser.pass) {
            alert(`Welcome back, ${storedUser.name}!`);
            window.location.href = "index.html"; 
        } else {
            alert("Invalid email or password. Please try again.");
        }
    });
}

// --- 4. Admission Form Logic ---
const admissionForm = document.getElementById('admissionForm');

if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const admissionData = {
            position: document.getElementById('playerPosition').value,
            age: document.getElementById('ageGroup').value,
            exp: document.getElementById('experience').value,
            medical: document.getElementById('medical').value
        };

        localStorage.setItem('lastRegistration', JSON.stringify(admissionData));
        alert("Application Submitted! Our coaches will review your profile.");
        window.location.href = "index.html";
    });
}

// --- 5. FIXED Coach Data & Modal Logic ---
const coachData = {
    zidane: {
        name: "Zinedine Zidane",
        role: "Senior Technical Director",
        desc: "A legend of the game, Coach Zidane focuses on tactical intelligence and technical ball control. He prepares our elite players for the mental pressure of pro football.",
        image: "url('images/zidane.jpg')",
        stats: { won: 174, lost: 36, trophies: 11 },
        highlights: ["3x Champions League Winner", "UEFA Pro License", "Ballon d'Or Winner"]
    },
    ancelotti: {
        name: "Carlo Ancelotti",
        role: "Youth Development Head",
        desc: "Coach Ancelotti is known for his calm leadership and player management. He oversees the development pathways for all age groups in the academy.",
        image: "url('images/ancelotti.jpg')",
        stats: { won: 650, lost: 180, trophies: 26 },
        highlights: ["4x Champions League Winner", "Top 5 League Titles", "Expert Talent Scout"]
    },
    xabi: {
        name: "Xabi Alonso",
        role: "Tactical Specialist",
        desc: "Xabi brings a modern approach to the academy, focusing on passing precision, field positioning, and high-intensity pressing games.",
        image: "url('images/xabi.jpg')",
        stats: { won: 85, lost: 12, trophies: 2 },
        highlights: ["Bundesliga Invincible Champion", "Master of Midfield Positioning", "World Cup Winner"]
    }
};

function openCoach(id) {
    const coach = coachData[id];
    
    // Fill text and image
    document.getElementById('modalName').innerText = coach.name;
    document.getElementById('modalRole').innerText = coach.role;
    document.getElementById('modalDesc').innerText = coach.desc;
    document.getElementById('modalImg').style.backgroundImage = coach.image;
    
    // Fill the Stats Grid
    document.getElementById('statWon').innerText = coach.stats.won;
    document.getElementById('statLost').innerText = coach.stats.lost;
    document.getElementById('statTrophies').innerText = coach.stats.trophies;
    
    // Fill Highlights
    const list = document.getElementById('modalHighlights');
    list.innerHTML = coach.highlights.map(h => `<li>🏆 ${h}</li>`).join('');
    
    document.getElementById('coachModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('coachModal').style.display = 'none';
}

// Close modal if user clicks outside the modal content
window.onclick = function(event) {
    const modal = document.getElementById('coachModal');
    if (event.target == modal) {
        closeModal();
    }
}