// Main JavaScript file for the Ottopply SPA

 // App bootstrap: mounts SPA and wires up simple hash-based routing
 document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    const toastEl = document.getElementById('appToast');
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('show');
        setTimeout(() => toastEl.classList.remove('show'), 2500);
    }
    function setActiveNavLink() {
        const currentHash = window.location.hash || '#/';
        document.querySelectorAll('.navbar .nav-links a').forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === currentHash);
        });
    }
    function initMobileNavToggle() {
        const toggleBtn = document.querySelector('.nav-toggle');
        const navLinks = document.getElementById('primary-navigation');
        if (toggleBtn && navLinks) {
            toggleBtn.addEventListener('click', () => {
                const isOpen = navLinks.classList.toggle('open');
                toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
        }
    }
    function ensureChartJs() {
        return new Promise((resolve, reject) => {
            if (window.Chart) return resolve(window.Chart);
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
            script.async = true;
            script.onload = () => resolve(window.Chart);
            script.onerror = () => reject(new Error('Chart.js failed to load'));
            document.head.appendChild(script);
        });
    }
    const footerYearEl = document.getElementById('footerYear');
    if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();
    initMobileNavToggle();

     // Render the public landing page with features and calls to action
     const renderLandingPage = () => {
        return `
            <header class="hero">
                <div class="container">
                    <h1>Automate Your Job Search</h1>
                    <p>Ottopply helps you find and apply for jobs effortlessly. Focus on what matters, we handle the rest.</p>
                    <a href="#/signup" class="btn btn-primary">Get Started Free</a>
                </div>
            </header>
            <section class="features">
                <div class="container">
                    <h2>Key Features</h2>
                    <div class="feature-grid">
                        <div class="feature-item">
                            <h3>Smart Job Matching</h3>
                            <p>Our AI finds jobs that perfectly match your skills and preferences.</p>
                        </div>
                        <div class="feature-item">
                            <h3>Automated Applications</h3>
                            <p>Apply to hundreds of jobs with a single click, tailored to each role.</p>
                        </div>
                        <div class="feature-item">
                            <h3>Application Tracking</h3>
                            <p>Monitor your application status and history all in one place.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section class="about">
                <div class="container">
                    <div class="about-card">
                        <div class="about-content">
                            <h2>About Ottopply</h2>
                            <p class="lead">Ottopply is built to help job seekers apply better and faster. We streamline the job search, personalize recommendations, and automate repetitive tasks so you can focus on interviews and offers.</p>
                            <div class="about-grid">
                                <div class="about-item">
                                    <h3>Apply Better</h3>
                                    <p>Create targeted applications with tailored preferences, resume highlights, and role-specific details.</p>
                                </div>
                                <div class="about-item">
                                    <h3>Save Time</h3>
                                    <p>Schedule applications in batches, track progress from a single dashboard, and reduce manual work.</p>
                                </div>
                                <div class="about-item">
                                    <h3>Stay Organized</h3>
                                    <p>Keep a clean record of jobs applied, interviews scheduled, and offers, all in one place.</p>
                                </div>
                            </div>
                            <div class="about-cta">
                                <a href="#/signup" class="btn btn-secondary">Start Applying Smarter</a>
                                <a href="#/job-preferences" class="btn btn-primary">Set Your Preferences</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section class="how-it-works">
                <div class="container">
                    <h2>How It Works</h2>
                    <div class="steps">
                        <div class="step">
                            <div class="step-number">1</div>
                            <h3>Discover Roles</h3>
                            <p>Get curated job recommendations that match your skills and preferences.</p>
                        </div>
                        <div class="step">
                            <div class="step-number">2</div>
                            <h3>Set Preferences</h3>
                            <p>Tell us your titles, locations, salary range, and experience level.</p>
                        </div>
                        <div class="step">
                            <div class="step-number">3</div>
                            <h3>Apply Automatically</h3>
                            <p>Schedule and automate tailored applications to save hours every week.</p>
                        </div>
                        <div class="step">
                            <div class="step-number">4</div>
                            <h3>Track Progress</h3>
                            <p>Stay organized with a clean dashboard for statuses, interviews, and offers.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section class="testimonials">
                <div class="container">
                    <h2>What Job Seekers Say</h2>
                    <div class="testimonial-grid">
                        <figure class="testimonial">
                            <blockquote>
                                “Ottopply helped me apply smarter and faster. I landed interviews within days.”
                            </blockquote>
                            <figcaption>— Maya, Frontend Developer</figcaption>
                        </figure>
                        <figure class="testimonial">
                            <blockquote>
                                “The scheduler and tracking are game changers. My search finally felt organized.”
                            </blockquote>
                            <figcaption>— Daniel, Data Analyst</figcaption>
                        </figure>
                        <figure class="testimonial">
                            <blockquote>
                                “I set preferences once and Ottopply does the heavy lifting. Highly recommend.”
                            </blockquote>
                            <figcaption>— Aisha, Product Manager</figcaption>
                        </figure>
                    </div>
                </div>
            </section>
            <section class="cta-bottom">
                <div class="container">
                    <h2>Ready to Land Your Dream Job?</h2>
                    <a href="#/signup" class="btn btn-secondary">Sign Up Now</a>
                </div>
            </section>
        `;
    };

     // Create the dashboard chart visualizing application trends
     function renderApplicationTrendsChart() {
        const ctx = document.getElementById('applicationTrendsChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['January', 'February', 'March', 'April', 'May', 'June'],
                datasets: [{
                    label: 'Applications Sent',
                    data: [12, 19, 3, 5, 2, 3],
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.8)',
                        'rgba(54, 162, 235, 0.8)',
                        'rgba(255, 206, 86, 0.8)',
                        'rgba(75, 192, 192, 0.8)',
                        'rgba(153, 102, 255, 0.8)',
                        'rgba(255, 159, 64, 0.8)'
                    ],
                    borderColor: [
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 206, 86, 1)',
                        'rgba(75, 192, 192, 1)',
                        'rgba(153, 102, 255, 1)',
                        'rgba(255, 159, 64, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

     // Render the user dashboard with stats, history, and chart
     function renderDashboardPage() {
        return `
            <section class="dashboard container">
                <h2>Your Dashboard</h2>
                <div class="dashboard-overview">
                    <div class="stat-card">
                        <h3>Applications Sent</h3>
                        <p>120</p>
                    </div>
                    <div class="stat-card">
                        <h3>Interviews Scheduled</h3>
                        <p>8</p>
                    </div>
                    <div class="stat-card">
                        <h3>Offers Received</h3>
                        <p>2</p>
                    </div>
                </div>
                <div class="application-history">
                    <h3>Application History</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Job Title</th>
                                <th>Company</th>
                                <th>Date Applied</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Software Engineer</td>
                                <td>Tech Solutions</td>
                                <td>2023-10-26</td>
                                <td>Interview Scheduled</td>
                            </tr>
                            <tr>
                                <td>Frontend Developer</td>
                                <td>Web Innovations</td>
                                <td>2023-10-20</td>
                                <td>Pending</td>
                            </tr>
                            <tr>
                                <td>UI/UX Designer</td>
                                <td>Creative Agency</td>
                                <td>2023-10-15</td>
                                <td>Rejected</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="data-visualization">
                    <h3>Application Trends</h3>
                    <canvas id="applicationTrendsChart"></canvas>
                </div>
            </section>
        `;
    }

     // Render the application scheduler page (form + upcoming list)
     function renderSchedulerPage() {
        return `
            <section class="scheduler container">
                <h2>Application Scheduler</h2>
                <p>Schedule your job applications in advance or trigger them automatically.</p>
                <div class="scheduler-form">
                    <h3>Schedule a New Application</h3>
                    <form id="scheduleApplicationForm">
                        <div class="form-group">
                            <label for="jobTitle">Job Title:</label>
                            <input type="text" id="jobTitle" name="jobTitle" required>
                        </div>
                        <div class="form-group">
                            <label for="companyName">Company Name:</label>
                            <input type="text" id="companyName" name="companyName" required>
                        </div>
                        <div class="form-group">
                            <label for="applicationDate">Date:</label>
                            <input type="date" id="applicationDate" name="applicationDate" required>
                        </div>
                        <div class="form-group">
                            <label for="applicationTime">Time:</label>
                            <input type="time" id="applicationTime" name="applicationTime">
                        </div>
                        <button type="submit" class="btn btn-primary">Schedule Application</button>
                    </form>
                </div>
                <div class="scheduled-applications">
                    <h3>Your Scheduled Applications</h3>
                    <ul id="scheduledApplicationsList">
                        <li>No applications scheduled yet.</li>
                    </ul>
                </div>
            </section>
        `;
    }

     // Render profile management (personal info, resume/skills, preferences)
     function renderProfilePage() {
        return `
            <section class="profile container">
                <h2>Profile Management</h2>
                <p>Manage your resume information, skills, and work preferences.</p>
                <div class="profile-section">
                    <h3>Personal Information</h3>
                    <form id="personalInfoForm">
                        <div class="form-group">
                            <label for="fullName">Full Name:</label>
                            <input type="text" id="fullName" name="fullName" value="John Doe">
                        </div>
                        <div class="form-group">
                            <label for="email">Email:</label>
                            <input type="email" id="email" name="email" value="john.doe@example.com" disabled>
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone Number:</label>
                            <input type="tel" id="phone" name="phone" value="123-456-7890">
                        </div>
                        <button type="submit" class="btn btn-primary">Save Personal Info</button>
                    </form>
                </div>
                <div class="profile-section">
                    <h3>Resume & Skills</h3>
                    <form id="resumeSkillsForm">
                        <div class="form-group">
                            <label for="resumeUpload">Upload Resume (PDF, DOCX):</label>
                            <input type="file" id="resumeUpload" name="resumeUpload" accept=".pdf,.doc,.docx">
                        </div>
                        <div class="form-group">
                            <label for="skills">Skills (comma-separated):</label>
                            <input type="text" id="skills" name="skills" value="JavaScript, HTML, CSS, React, Node.js">
                        </div>
                        <button type="submit" class="btn btn-primary">Save Resume & Skills</button>
                    </form>
                </div>
                <div class="profile-section">
                    <h3>Work Preferences</h3>
                    <form id="workPreferencesForm">
                        <div class="form-group">
                            <label for="jobType">Preferred Job Type:</label>
                            <select id="jobType" name="jobType">
                                <option value="full-time">Full-time</option>
                                <option value="part-time">Part-time</option>
                                <option value="contract">Contract</option>
                                <option value="freelance">Freelance</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="location">Preferred Location:</label>
                            <input type="text" id="location" name="location" value="Remote, New York, USA">
                        </div>
                        <div class="form-group">
                            <label for="salaryRange">Desired Salary Range:</label>
                            <input type="text" id="salaryRange" name="salaryRange" value="$80,000 - $120,000">
                        </div>
                        <button type="submit" class="btn btn-primary">Save Preferences</button>
                    </form>
                </div>
            </section>
        `;
    }

     // Render the job preferences form for personalized recommendations
     function renderJobPreferencesPage() {
        return `
            <section class="job-preferences">
                <div class="container">
                    <h2>Job Preferences</h2>
                    <p>Set your job search criteria to get personalized recommendations.</p>
                    <div class="preferences-form">
                        <h3>Your Preferences</h3>
                        <form id="jobPreferencesForm">
                            <div class="form-group">
                                <label for="jobTitles">Preferred Job Titles (comma-separated):</label>
                                <input type="text" id="jobTitles" placeholder="e.g., Software Engineer, Web Developer">
                            </div>
                            <div class="form-group">
                                <label for="locations">Preferred Locations (comma-separated):</label>
                                <input type="text" id="locations" placeholder="e.g., New York, Remote">
                            </div>
                            <div class="form-group">
                                <label for="employmentType">Employment Type:</label>
                                <select id="employmentType">
                                    <option value="full-time">Full-time</option>
                                    <option value="part-time">Part-time</option>
                                    <option value="contract">Contract</option>
                                    <option value="internship">Internship</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="minSalary">Minimum Salary (USD):</label>
                                <input type="number" id="minSalary" placeholder="e.g., 60000">
                            </div>
                            <div class="form-group">
                                <label for="experienceLevel">Experience Level:</label>
                                <select id="experienceLevel">
                                    <option value="entry-level">Entry Level</option>
                                    <option value="associate">Associate</option>
                                    <option value="mid-senior">Mid-Senior Level</option>
                                    <option value="director">Director</option>
                                    <option value="executive">Executive</option>
                                </select>
                            </div>
                            <button type="submit" class="btn-primary">Save Preferences</button>
                        </form>
                        <div id="preferencesMessage" style="margin-top: 20px; color: green;"></div>
                    </div>
                </div>
            </section>
        `;
    }

    const renderLoginPage = () => {
        return `
            <section class="auth-form">
                <div class="container">
                    <h2>Login to Your Account</h2>
                    <form id="loginForm">
                        <div class="form-group">
                            <label for="loginEmail">Email:</label>
                            <input type="email" id="loginEmail" name="email" required>
                        </div>
                        <div class="form-group">
                            <label for="loginPassword">Password:</label>
                            <input type="password" id="loginPassword" name="password" required>
                        </div>
                        <button type="submit" class="btn btn-primary">Login</button>
                        <p>Don't have an account? <a href="#/signup">Sign Up</a></p>
                    </form>
                </div>
            </section>
        `;
    };

    const renderSignupPage = () => {
        return `
            <section class="auth-form">
                <div class="container">
                    <h2>Create a New Account</h2>
                    <form id="signupForm">
                        <div class="form-group">
                            <label for="signupName">Name:</label>
                            <input type="text" id="signupName" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="signupEmail">Email:</label>
                            <input type="email" id="signupEmail" name="email" required>
                        </div>
                        <div class="form-group">
                            <label for="signupPassword">Password:</label>
                            <input type="password" id="signupPassword" name="password" required>
                        </div>
                        <div class="form-group">
                            <label for="signupConfirmPassword">Confirm Password:</label>
                            <input type="password" id="signupConfirmPassword" name="confirmPassword" required>
                        </div>
                        <button type="submit" class="btn btn-primary">Sign Up</button>
                        <p>Already have an account? <a href="#/login">Login</a></p>
                    </form>
                </div>
            </section>
        `;
    };

     // Hash router: injects page content and applies page-specific behavior
     const router = () => {
        const path = window.location.hash.slice(1) || '/';
        app.innerHTML = '';
        switch (path) {
            case '/':
                app.innerHTML = renderLandingPage();
                break;
            case '/dashboard':
                app.innerHTML = renderDashboardPage();
                break;
            case '/scheduler':
                app.innerHTML = renderSchedulerPage();
                break;
            case '/profile':
                app.innerHTML = renderProfilePage();
                break;
            case '/job-preferences':
                app.innerHTML = renderJobPreferencesPage();
                break;
            case '/login':
                app.innerHTML = renderLoginPage();
                break;
            case '/signup':
                app.innerHTML = renderSignupPage();
                break;
            default:
                app.innerHTML = '<h1>404 - Page Not Found</h1>';
        }
        attachPageEnhancements(path);
     };

     function attachPageEnhancements(path) {
        setActiveNavLink();
        if (path === '/dashboard') {
            ensureChartJs()
                .then(() => renderApplicationTrendsChart())
                .catch(() => showToast('Chart failed to load'));
        }
        if (path === '/scheduler') {
            const form = document.getElementById('scheduleApplicationForm');
            const list = document.getElementById('scheduledApplicationsList');
            if (form && list) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const jobTitle = document.getElementById('jobTitle').value.trim();
                    const companyName = document.getElementById('companyName').value.trim();
                    const applicationDate = document.getElementById('applicationDate').value;
                    const applicationTime = document.getElementById('applicationTime').value;
                    if (!jobTitle || !companyName || !applicationDate) {
                        showToast('Please complete required fields');
                        return;
                    }
                    const li = document.createElement('li');
                    li.textContent = `${jobTitle} at ${companyName} on ${applicationDate}${applicationTime ? ' ' + applicationTime : ''}`;
                    list.appendChild(li);
                    form.reset();
                    showToast('Application scheduled');
                });
            }
        }
        if (path === '/job-preferences') {
            const form = document.getElementById('jobPreferencesForm');
            if (form) {
                const saved = JSON.parse(localStorage.getItem('jobPreferences') || '{}');
                if (saved.jobTitles) document.getElementById('jobTitles').value = saved.jobTitles;
                if (saved.locations) document.getElementById('locations').value = saved.locations;
                if (saved.employmentType) document.getElementById('employmentType').value = saved.employmentType;
                if (saved.minSalary) document.getElementById('minSalary').value = saved.minSalary;
                if (saved.experienceLevel) document.getElementById('experienceLevel').value = saved.experienceLevel;
                const msgEl = document.getElementById('preferencesMessage');
                form.addEventListener('submit', (event) => {
                    event.preventDefault();
                    const jobTitles = document.getElementById('jobTitles').value.trim();
                    const locations = document.getElementById('locations').value.trim();
                    const employmentType = document.getElementById('employmentType').value;
                    const minSalary = document.getElementById('minSalary').value.trim();
                    const experienceLevel = document.getElementById('experienceLevel').value;
                    if (!jobTitles && !locations && !minSalary) {
                        showToast('Add at least one preference');
                        return;
                    }
                    const prefs = { jobTitles, locations, employmentType, minSalary, experienceLevel };
                    localStorage.setItem('jobPreferences', JSON.stringify(prefs));
                    showToast('Preferences saved');
                    if (msgEl) {
                        msgEl.textContent = 'Preferences saved successfully!';
                        setTimeout(() => { msgEl.textContent = ''; }, 2500);
                    }
                });
            }
        }
     }

     window.addEventListener('hashchange', () => router());
     router();
  });