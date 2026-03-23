const backgrounds = {
    home: 'https://images.unsplash.com',
    signup: 'https://images.unsplash.com',
    login: 'https://images.unsplash.com',
    postjob: 'https://images.unsplash.com',
    getjob: 'https://images.unsplash.com'
};

let jobs = JSON.parse(localStorage.getItem('nextGig_jobs')) || [
    {id: 1, title: 'Senior Developer', company: 'NextGig Inc', location: 'Remote', phone: '9876543210', salary: 95000}
];

let isLoggedIn = JSON.parse(sessionStorage.getItem('nextGig_auth')) || false;

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.body.style.backgroundImage = `url('${backgrounds[id]}')`;
    if(id === 'getjob') renderJobs();
    updateNav();
}

function protectedRoute(targetPage) {
    if (!isLoggedIn) {
        alert("Authentication Required! Please Login or Signup first.");
        showPage('login');
    } else {
        showPage(targetPage);
    }
}

function handleAuth(e) {
    e.preventDefault();
    isLoggedIn = true;
    sessionStorage.setItem('nextGig_auth', true);
    alert("Authentication Successful!");
    showPage('home');
}

function logout() {
    isLoggedIn = false;
    sessionStorage.removeItem('nextGig_auth');
    alert("Logged out successfully.");
    showPage('home');
}

function updateNav() {
    document.getElementById('signupNav').style.display = isLoggedIn ? 'none' : 'inline-block';
    document.getElementById('loginNav').style.display = isLoggedIn ? 'none' : 'inline-block';
    document.getElementById('logoutNav').style.display = isLoggedIn ? 'inline-block' : 'none';
}

function toggleTheme() {
    const theme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('nextGig_theme', theme);
}

function handlePostJob(e) {
    e.preventDefault();
    const newJob = {
        id: Date.now(),
        title: document.getElementById('pTitle').value,
        company: document.getElementById('pCompany').value,
        location: document.getElementById('pLocation').value,
        phone: document.getElementById('pPhone').value,
        salary: document.getElementById('pSalary').value
    };
    jobs.unshift(newJob);
    localStorage.setItem('nextGig_jobs', JSON.stringify(jobs));
    e.target.reset();
    showPage('getjob');
}

function renderJobs() {
    const container = document.getElementById('jobListing');
    const term = document.getElementById('searchInput').value.toLowerCase();
    container.innerHTML = '';
    
    const filtered = jobs.filter(j => j.title.toLowerCase().includes(term) || j.company.toLowerCase().includes(term));
    
    if(filtered.length === 0) {
        container.innerHTML = `<p style="text-align:center; grid-column: 1/-1;">No jobs found matching your search.</p>`;
        return;
    }

    filtered.forEach(j => {
        container.innerHTML += `
            <div class="job-card">
                <h3>${j.title}</h3>
                <p><strong>🏢 ${j.company}</strong></p>
                <p>📍 ${j.location}</p>
                <p>💰 $${parseInt(j.salary).toLocaleString()}</p>
                <p>📞 ${j.phone}</p>
                <button class="delete-btn" onclick="deleteJob(${j.id})">REMOVE POST</button>
            </div>`;
    });
}

function deleteJob(id) {
    if(confirm("Delete this listing?")) {
        jobs = jobs.filter(j => j.id !== id);
        localStorage.setItem('nextGig_jobs', JSON.stringify(jobs));
        renderJobs();
    }
}

window.onload = () => {
    document.body.setAttribute('data-theme', localStorage.getItem('nextGig_theme') || 'dark');
    document.body.style.backgroundImage = `url('${backgrounds.home}')`;
    updateNav();
};

