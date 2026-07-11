import PORTAL_DATA from './jobs_data.js';

// ==========================================================================
// STATE MANAGEMENT & DYNAMIC DATABASE
// ==========================================================================
let DB = null;

function loadDatabase() {
    const saved = localStorage.getItem('portal_db');
    if (saved) {
        try {
            DB = JSON.parse(saved);
        } catch (e) {
            console.error("Failed to parse saved database, resetting...", e);
            DB = PORTAL_DATA;
            localStorage.setItem('portal_db', JSON.stringify(DB));
        }
    } else {
        DB = PORTAL_DATA;
        localStorage.setItem('portal_db', JSON.stringify(DB));
    }
}

let state = {
    activeView: 'gov-hub', // 'gov-hub', 'corp-hub', 'academic-sec', 'admin-portal'
    bookmarks: [],
    searchQuery: '',
    corpFilters: {
        types: [],
        locations: [],
        experiences: [],
        skills: [],
        sort: 'default'
    }
};

let adminState = {
    group: 'all', // 'all', 'government', 'corporate'
    search: ''
};

// ==========================================================================
// DOM ELEMENTS
// ==========================================================================
const views = {
    'gov-hub': document.getElementById('gov-hub'),
    'corp-hub': document.getElementById('corp-hub'),
    'academic-sec': document.getElementById('academic-sec'),
    'admin-portal': document.getElementById('admin-portal')
};

const navLinks = {
    'gov-hub': document.getElementById('nav-gov'),
    'corp-hub': document.getElementById('nav-corp'),
    'academic-sec': document.getElementById('nav-academic'),
    'admin-portal': document.getElementById('nav-admin')
};

// Search
const searchInput = document.getElementById('unified-search');
const clearSearchBtn = document.getElementById('clear-search');

// Theme
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = themeToggleBtn.querySelector('.sun-icon');
const moonIcon = themeToggleBtn.querySelector('.moon-icon');

// Bookmarks
const bookmarkToggleBtn = document.getElementById('bookmark-toggle');
const bookmarkCount = document.getElementById('bookmark-count');
const bookmarksDrawer = document.getElementById('bookmarks-drawer');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const bookmarksListContainer = document.getElementById('bookmarks-list-container');

// Details Overlay / Modal
const jobDetailsModal = document.getElementById('job-details-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const closeDetailsBtn = document.getElementById('close-details-btn');
const detailsInnerContent = document.getElementById('details-inner-content');

// Corporate Filter Elements
const resetFiltersBtn = document.getElementById('reset-filters');
const skillsTagsContainer = document.getElementById('skills-tags-container');
const corpJobsContainer = document.getElementById('corp-jobs-container');
const corpJobCountText = document.getElementById('corp-job-count');
const corpSortSelect = document.getElementById('corp-sort');

// Gov Hub lists
const trendingGridContainer = document.getElementById('trending-grid-container');
const govResultsList = document.getElementById('gov-results-list');
const govAdmitList = document.getElementById('gov-admit-list');
const govJobsList = document.getElementById('gov-jobs-list');
const govKeysList = document.getElementById('gov-keys-list');
const govSyllabusList = document.getElementById('gov-syllabus-list');
const govAdmissionList = document.getElementById('gov-admission-list');

// Mock Actions elements
const mockApplyModal = document.getElementById('mock-apply-modal');
const mockLoader = document.getElementById('mock-loader');
const mockLoaderText = document.getElementById('mock-loader-text');
const mockSuccess = document.getElementById('mock-success');
const mockSuccessDesc = document.getElementById('mock-success-desc');
const mockCloseBtn = document.getElementById('mock-close-btn');

// Toast Notification
const toastWrapper = document.getElementById('toast-wrapper');

// Logo link
const logoHome = document.getElementById('logo-home');

// ==========================================================================
// MARKDOWN TO HTML PARSER (Simple helper for job descriptions)
// ==========================================================================
function parseMarkdown(text) {
    if (!text) return '';
    const lines = text.split('\n');
    let inList = false;
    let html = [];
    
    for (let line of lines) {
        let trimmed = line.trim();
        if (!trimmed) {
            if (inList) {
                html.push('</ul>');
                inList = false;
            }
            continue;
        }
        
        if (trimmed.startsWith('#### ')) {
            if (inList) { html.push('</ul>'); inList = false; }
            html.push(`<h4 class="det-markdown-h4">${trimmed.slice(5)}</h4>`);
        } else if (trimmed.startsWith('- ')) {
            if (!inList) { html.push('<ul class="det-markdown-ul">'); inList = true; }
            html.push(`<li>${trimmed.slice(2)}</li>`);
        } else {
            if (inList) { html.push('</ul>'); inList = false; }
            html.push(`<p class="det-markdown-p">${trimmed}</p>`);
        }
    }
    if (inList) html.push('</ul>');
    return html.join('\n');
}

// ==========================================================================
// TOAST NOTIFICATIONS
// ==========================================================================
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let iconSvg = '';
    if (type === 'success') {
        iconSvg = `
            <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `;
    } else {
        iconSvg = `
            <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="3">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
        `;
    }
    
    toast.innerHTML = `
        ${iconSvg}
        <span>${message}</span>
    `;
    
    toastWrapper.appendChild(toast);
    
    // Auto remove
    setTimeout(() => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 2500);
}

// ==========================================================================
// VIEW SWITCHING (ROUTING)
// ==========================================================================
function switchView(viewId) {
    if (!views[viewId]) return;
    
    // Update active state class on view panels
    Object.keys(views).forEach(key => {
        if (key === viewId) {
            views[key].classList.add('active');
        } else {
            views[key].classList.remove('active');
        }
    });

    // Update active nav links
    Object.keys(navLinks).forEach(key => {
        if (key === viewId) {
            navLinks[key].classList.add('active');
        } else {
            navLinks[key].classList.remove('active');
        }
    });

    state.activeView = viewId;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Custom view actions
    if (viewId === 'academic-sec') {
        renderAcademicSection();
    } else if (viewId === 'admin-portal') {
        renderAdminDirectory();
    }
}

// ==========================================================================
// RENDER: GOVERNMENT HUB
// ==========================================================================
function renderGovHub() {
    const query = state.searchQuery.toLowerCase();
    
    // Filter functions
    const matchQuery = (item) => {
        if (!query) return true;
        return (
            (item.title && item.title.toLowerCase().includes(query)) ||
            (item.agency && item.agency.toLowerCase().includes(query)) ||
            (item.postName && item.postName.toLowerCase().includes(query)) ||
            (item.eligibility && item.eligibility.toLowerCase().includes(query))
        );
    };

    // Filter list datasets
    const filteredJobs = DB.government.latestJobs.filter(matchQuery);
    const filteredAdmit = DB.government.admitCards.filter(matchQuery);
    const filteredResults = DB.government.results.filter(matchQuery);
    
    // Simple lists search filter
    const matchSimpleQuery = (item) => {
        if (!query) return true;
        return (
            (item.title && item.title.toLowerCase().includes(query)) ||
            (item.agency && item.agency.toLowerCase().includes(query))
        );
    };
    const filteredKeys = DB.government.answerKeys.filter(matchSimpleQuery);
    const filteredSyllabus = DB.government.syllabus.filter(matchSimpleQuery);
    const filteredAdmission = DB.government.admission.filter(matchSimpleQuery);

    // 1. Render Columns
    // Latest Jobs
    if (filteredJobs.length === 0) {
        govJobsList.innerHTML = `<p class="empty-state">No matching jobs found</p>`;
    } else {
        govJobsList.innerHTML = filteredJobs.map(job => `
            <div class="item-card gov-jobs-col-item" data-id="${job.id}">
                <div class="item-card-meta">
                    <span class="item-card-agency">${job.agency}</span>
                    <span>${job.postDate || ''}</span>
                </div>
                <h4 class="item-card-title">${job.title}</h4>
                <span class="item-badge badge-jobs">Apply Now</span>
            </div>
        `).join('');
    }

    // Admit Cards
    if (filteredAdmit.length === 0) {
        govAdmitList.innerHTML = `<p class="empty-state">No matching admit cards</p>`;
    } else {
        govAdmitList.innerHTML = filteredAdmit.map(admit => `
            <div class="item-card gov-admit-col-item" data-id="${admit.id}">
                <div class="item-card-meta">
                    <span class="item-card-agency">${admit.agency}</span>
                    <span>${admit.postDate || ''}</span>
                </div>
                <h4 class="item-card-title">${admit.title}</h4>
                <span class="item-badge badge-admit">Available</span>
            </div>
        `).join('');
    }

    // Results
    if (filteredResults.length === 0) {
        govResultsList.innerHTML = `<p class="empty-state">No matching results</p>`;
    } else {
        govResultsList.innerHTML = filteredResults.map(res => `
            <div class="item-card gov-results-col-item" data-id="${res.id}">
                <div class="item-card-meta">
                    <span class="item-card-agency">${res.agency}</span>
                    <span>${res.postDate || ''}</span>
                </div>
                <h4 class="item-card-title">${res.title}</h4>
                <span class="item-badge badge-results">Declared</span>
            </div>
        `).join('');
    }

    // 2. Render Secondary lists
    // Answer Keys
    govKeysList.innerHTML = filteredKeys.map(key => `
        <li class="simple-link-item" data-id="${key.id}">
            <span>${key.title} (${key.agency})</span>
            <svg class="simple-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        </li>
    `).join('') || '<p class="empty-state">No matching items</p>';

    // Syllabus
    govSyllabusList.innerHTML = filteredSyllabus.map(sy => `
        <li class="simple-link-item" data-id="${sy.id}">
            <span>${sy.title}</span>
            <svg class="simple-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        </li>
    `).join('') || '<p class="empty-state">No matching items</p>';

    // Admissions
    govAdmissionList.innerHTML = filteredAdmission.map(ad => `
        <li class="simple-link-item" data-id="${ad.id}">
            <span>${ad.title}</span>
            <svg class="simple-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        </li>
    `).join('') || '<p class="empty-state">No matching items</p>';

    // Add click listeners to cards
    const allCards = [
        ...govJobsList.querySelectorAll('.item-card'),
        ...govAdmitList.querySelectorAll('.item-card'),
        ...govResultsList.querySelectorAll('.item-card'),
        ...govKeysList.querySelectorAll('.simple-link-item'),
        ...govSyllabusList.querySelectorAll('.simple-link-item'),
        ...govAdmissionList.querySelectorAll('.simple-link-item')
    ];

    allCards.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            showDetails(id);
        });
    });
}

// ==========================================================================
// RENDER: TRENDING GRID
// ==========================================================================
function renderTrending() {
    const trends = [];
    
    if (DB.government.latestJobs.length > 0) {
        trends.push({ ...DB.government.latestJobs[0], tag: "Trending Job" });
    }
    if (DB.government.admitCards.length > 0) {
        trends.push({ ...DB.government.admitCards[0], tag: "New Admit Card" });
    }
    if (DB.government.results.length > 0) {
        trends.push({ ...DB.government.results[0], tag: "Exam Result" });
    }
    if (DB.government.latestJobs.length > 1) {
        trends.push({ ...DB.government.latestJobs[1], tag: "Popular Form" });
    }

    trendingGridContainer.innerHTML = trends.map(item => `
        <div class="trend-card" data-id="${item.id}">
            <div class="trend-tag">${item.tag}</div>
            <h4 class="trend-title">${item.title}</h4>
            <div class="trend-meta">
                <span class="trend-agency">${item.agency}</span>
                <span>Active</span>
            </div>
        </div>
    `).join('');

    trendingGridContainer.querySelectorAll('.trend-card').forEach(card => {
        card.addEventListener('click', () => {
            showDetails(card.getAttribute('data-id'));
        });
    });
}

// ==========================================================================
// RENDER: ACADEMIC CORNER (Separate Route Page view)
// ==========================================================================
function renderAcademicSection() {
    const container = document.getElementById('academic-core-anchor');
    if (!container) return;

    container.innerHTML = `
        <!-- Answer Keys panel -->
        <div class="gov-col card-panel">
            <div class="panel-header bg-keys">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="panel-icon">
                    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
                </svg>
                <h3>Official Answer Keys</h3>
            </div>
            <ul class="simple-link-list">
                ${DB.government.answerKeys.map(key => `
                    <li class="simple-link-item" data-id="${key.id}">
                        <span>${key.title} (${key.agency})</span>
                        <svg class="simple-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </li>
                `).join('')}
            </ul>
        </div>

        <!-- Syllabus panel -->
        <div class="gov-col card-panel">
            <div class="panel-header bg-syllabus">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="panel-icon">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                <h3>Exams Syllabus PDF</h3>
            </div>
            <ul class="simple-link-list">
                ${DB.government.syllabus.map(sy => `
                    <li class="simple-link-item" data-id="${sy.id}">
                        <span>${sy.title}</span>
                        <svg class="simple-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </li>
                `).join('')}
            </ul>
        </div>

        <!-- Admission panel -->
        <div class="gov-col card-panel">
            <div class="panel-header bg-admissions">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="panel-icon">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
                </svg>
                <h3>University Admissions 2026</h3>
            </div>
            <ul class="simple-link-list">
                ${DB.government.admission.map(ad => `
                    <li class="simple-link-item" data-id="${ad.id}">
                        <span>${ad.title}</span>
                        <svg class="simple-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;

    container.querySelectorAll('.simple-link-item').forEach(item => {
        item.addEventListener('click', () => {
            showDetails(item.getAttribute('data-id'));
        });
    });
}

// ==========================================================================
// RENDER & FILTER: CORPORATE JOBS HUB (Private Jobs Page)
// ==========================================================================
function setupCorporateFilters() {
    // 1. Compile Unique Skills/Tags
    const allSkills = new Set();
    DB.corporate.forEach(job => {
        if (job.tags) job.tags.forEach(tag => allSkills.add(tag));
    });

    skillsTagsContainer.innerHTML = Array.from(allSkills).map(tag => `
        <button class="filter-tag" data-tag="${tag}">${tag}</button>
    `).join('');

    // Add tag filter listeners
    skillsTagsContainer.querySelectorAll('.filter-tag').forEach(btn => {
        btn.addEventListener('click', () => {
            const tag = btn.getAttribute('data-tag');
            if (state.corpFilters.skills.includes(tag)) {
                state.corpFilters.skills = state.corpFilters.skills.filter(t => t !== tag);
                btn.classList.remove('selected');
            } else {
                state.corpFilters.skills.push(tag);
                btn.classList.add('selected');
            }
            renderCorpHub();
        });
    });

    // Reset filters action
    resetFiltersBtn.addEventListener('click', () => {
        state.corpFilters.types = [];
        state.corpFilters.locations = [];
        state.corpFilters.experiences = [];
        state.corpFilters.skills = [];
        
        // Reset inputs in DOM
        document.querySelectorAll('.corp-filter-type').forEach(el => el.checked = false);
        document.querySelectorAll('.corp-filter-loc').forEach(el => el.checked = false);
        document.querySelectorAll('.corp-filter-exp').forEach(el => el.checked = false);
        skillsTagsContainer.querySelectorAll('.filter-tag').forEach(el => el.classList.remove('selected'));
        
        renderCorpHub();
        showToast("Filters cleared");
    });

    // Checkbox lists change listeners
    document.querySelectorAll('.corp-filter-type').forEach(cb => {
        cb.addEventListener('change', () => {
            state.corpFilters.types = Array.from(document.querySelectorAll('.corp-filter-type:checked')).map(el => el.value);
            renderCorpHub();
        });
    });

    document.querySelectorAll('.corp-filter-loc').forEach(cb => {
        cb.addEventListener('change', () => {
            state.corpFilters.locations = Array.from(document.querySelectorAll('.corp-filter-loc:checked')).map(el => el.value);
            renderCorpHub();
        });
    });

    document.querySelectorAll('.corp-filter-exp').forEach(cb => {
        cb.addEventListener('change', () => {
            state.corpFilters.experiences = Array.from(document.querySelectorAll('.corp-filter-exp:checked')).map(el => el.value);
            renderCorpHub();
        });
    });

    // Sorting change
    corpSortSelect.addEventListener('change', (e) => {
        state.corpFilters.sort = e.target.value;
        renderCorpHub();
    });
}

function renderCorpHub() {
    const query = state.searchQuery.toLowerCase();
    
    let list = [...DB.corporate];

    // 1. Text Search Filter
    if (query) {
        list = list.filter(job => 
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query) ||
            job.shortInfo.toLowerCase().includes(query) ||
            job.tags.some(t => t.toLowerCase().includes(query))
        );
    }

    // 2. Type Filter
    if (state.corpFilters.types.length > 0) {
        list = list.filter(job => state.corpFilters.types.includes(job.jobType));
    }

    // 3. Location Filter (Checks substring / match)
    if (state.corpFilters.locations.length > 0) {
        list = list.filter(job => 
            state.corpFilters.locations.some(loc => job.location.toLowerCase().includes(loc.toLowerCase()))
        );
    }

    // 4. Experience Filter
    if (state.corpFilters.experiences.length > 0) {
        list = list.filter(job => {
            const expText = job.experience.toLowerCase();
            return state.corpFilters.experiences.some(expVal => {
                if (expVal === 'Fresher') return expText.includes('fresher') || expText.includes('0');
                if (expVal === 'Trainee') return expText.includes('0') || expText.includes('1');
                if (expVal === 'Mid') return expText.includes('2') || expText.includes('3') || expText.includes('4');
                if (expVal === 'Senior') return expText.includes('5') || expText.includes('6') || expText.includes('7');
                return false;
            });
        });
    }

    // 5. Skills Tag Filter (OR match)
    if (state.corpFilters.skills.length > 0) {
        list = list.filter(job => 
            state.corpFilters.skills.some(skill => job.tags.includes(skill))
        );
    }

    // 6. Sorting
    if (state.corpFilters.sort === 'salary-high') {
        list.sort((a, b) => {
            const getSalNum = (str) => parseInt(str.replace(/[^0-9]/g, '')) || 0;
            return getSalNum(b.salary) - getSalNum(a.salary);
        });
    }

    // Update Counter
    corpJobCountText.textContent = `Showing ${list.length} Private Jobs`;

    // Render cards
    if (list.length === 0) {
        corpJobsContainer.innerHTML = `
            <div class="empty-state" style="padding: 40px 0;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width:48px;height:48px;margin-bottom:12px;opacity:0.6;">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                <p>No corporate jobs match your filters. Try resetting your criteria.</p>
            </div>
        `;
    } else {
        corpJobsContainer.innerHTML = list.map(job => {
            const isSaved = state.bookmarks.some(b => b.id === job.id);
            return `
                <div class="corp-card" data-id="${job.id}">
                    <div class="company-logo" style="background-color: ${job.logoBg}">
                        ${job.logoText}
                    </div>
                    <div class="corp-card-details">
                        <div class="corp-card-header">
                            <div class="corp-card-title-group">
                                <h3>${job.title}</h3>
                                <span class="corp-company-name">${job.company}</span>
                            </div>
                            <span class="corp-card-badge">${job.jobType}</span>
                        </div>
                        <p class="corp-short-desc">${job.shortInfo}</p>
                        
                        <div class="corp-meta-strip">
                            <div class="corp-meta-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                                <span>${job.location}</span>
                            </div>
                            <div class="corp-meta-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                </svg>
                                <span>Exp: ${job.experience}</span>
                            </div>
                            <div class="corp-meta-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="12" y1="1" x2="12" y2="23"></line>
                                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                                </svg>
                                <span>${job.salary}</span>
                            </div>
                        </div>

                        <div class="corp-skills-list">
                            ${job.tags ? job.tags.map(t => `<span class="skill-tag">${t}</span>`).join('') : ''}
                        </div>
                    </div>

                    <div class="corp-action-area">
                        <button class="corp-bookmark-btn ${isSaved ? 'saved' : ''}" data-id="${job.id}" title="Save Job">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                            </svg>
                        </button>
                        <button class="corp-apply-btn" data-id="${job.id}">Details & Apply</button>
                    </div>
                </div>
            `;
        }).join('');

        // Listeners for cards & buttons
        corpJobsContainer.querySelectorAll('.corp-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.corp-bookmark-btn')) return;
                showDetails(card.getAttribute('data-id'));
            });
        });

        corpJobsContainer.querySelectorAll('.corp-bookmark-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                toggleBookmark(btn.getAttribute('data-id'));
            });
        });

        corpJobsContainer.querySelectorAll('.corp-apply-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                showDetails(btn.getAttribute('data-id'));
            });
        });
    }
}

// ==========================================================================
// DETAILS OVERLAY VIEWER (Dynamic Content Generator)
// ==========================================================================
function findItemById(id) {
    // 1. Search Government Latest Jobs
    let item = DB.government.latestJobs.find(j => j.id === id);
    if (item) return { data: item, type: 'gov-job' };

    // 2. Search Government Admit Cards
    item = DB.government.admitCards.find(j => j.id === id);
    if (item) return { data: item, type: 'gov-admit' };

    // 3. Search Government Results
    item = DB.government.results.find(j => j.id === id);
    if (item) return { data: item, type: 'gov-res' };

    // 4. Search Government Secondary lists
    item = DB.government.answerKeys.find(j => j.id === id);
    if (item) return { data: item, type: 'gov-ak' };

    item = DB.government.syllabus.find(j => j.id === id);
    if (item) return { data: item, type: 'gov-sy' };

    item = DB.government.admission.find(j => j.id === id);
    if (item) return { data: item, type: 'gov-ad' };

    // 5. Search Corporate
    item = DB.corporate.find(j => j.id === id);
    if (item) return { data: item, type: 'corporate' };

    return null;
}

function showDetails(itemId) {
    const match = findItemById(itemId);
    if (!match) return;

    const { data, type } = match;
    const isSaved = state.bookmarks.some(b => b.id === itemId);

    let html = '';

    // Render detailed sheet based on structure
    if (type.startsWith('gov-')) {
        const hasDates = !!data.importantDates;
        const hasFees = !!data.appFee;
        const hasAge = !!data.ageLimit;
        
        html = `
            <div class="det-header">
                <span class="det-agency-badge">${data.agency || 'GOVT'}</span>
                <h2 class="det-title">${data.title}</h2>
                <div class="det-subtitle">${data.postName || 'General Notification'}</div>
                <div class="det-meta-strip">
                    <span class="det-meta-pill">🗓️ Post Date: ${data.postDate || 'N/A'}</span>
                    ${data.totalVacancy ? `<span class="det-meta-pill">🎯 Vacancies: ${data.totalVacancy}</span>` : ''}
                </div>
            </div>

            <div class="det-section-title">Job Information</div>
            <p class="det-short-info">${data.shortInfo || 'No detailed briefing available. Refer to the official website links below.'}</p>

            <div class="det-grid-2col" style="margin-top: 24px;">
                <!-- Dates box -->
                ${hasDates ? `
                    <div class="det-info-box">
                        <h4>Important Dates</h4>
                        <ul class="det-box-list">
                            ${data.importantDates.applyStart ? `<li><span>Application Start:</span> <span>${data.importantDates.applyStart}</span></li>` : ''}
                            ${data.importantDates.applyLast ? `<li><span>Last Date to Apply:</span> <span>${data.importantDates.applyLast}</span></li>` : ''}
                            ${data.importantDates.admitCard ? `<li><span>Admit Card Out:</span> <span>${data.importantDates.admitCard}</span></li>` : ''}
                            ${data.importantDates.examDate ? `<li><span>Exam Date:</span> <span>${data.importantDates.examDate}</span></li>` : ''}
                            ${data.importantDates.resultDate ? `<li><span>Result Declared:</span> <span>${data.importantDates.resultDate}</span></li>` : ''}
                        </ul>
                    </div>
                ` : ''}

                <!-- Fees Box -->
                ${hasFees ? `
                    <div class="det-info-box">
                        <h4>Application Fee</h4>
                        <ul class="det-box-list">
                            <li><span>General / OBC / EWS:</span> <span>${data.appFee.genObcEws || data.appFee.genObc || 'N/A'}</span></li>
                            <li><span>SC / ST / PH:</span> <span>${data.appFee.scStPh || 'N/A'}</span></li>
                            <li><span>Female (All Category):</span> <span>${data.appFee.female || 'N/A'}</span></li>
                        </ul>
                        <div style="font-size:10px; color:var(--text-tertiary); margin-top:10px; font-weight:600; line-height:1.3;">
                            <strong>Mode:</strong> ${data.appFee.paymentMode || 'Netbanking/Card'}
                        </div>
                    </div>
                ` : ''}
            </div>

            <!-- Age Limit -->
            ${hasAge ? `
                <div class="det-info-box" style="margin-bottom: 24px;">
                    <h4>Age Limit Criteria</h4>
                    <ul class="det-box-list">
                        <li><span>Minimum Age:</span> <span>${data.ageLimit.min || 'N/A'}</span></li>
                        <li><span>Maximum Age:</span> <span>${data.ageLimit.max || 'N/A'}</span></li>
                    </ul>
                    p style="font-size:11.5px; color:var(--text-secondary); margin-top:8px; font-weight:500;">
                        💡 <strong>Note:</strong> ${data.ageLimit.note}
                    </p>
                </div>
            ` : ''}

            <!-- Vacancy eligibility table -->
            ${data.eligibility ? `
                <div class="det-section-title">Vacancy Details & Eligibility</div>
                <div class="det-table-wrapper">
                    <table class="det-table">
                        <thead>
                            <tr>
                                <th>Post Name</th>
                                <th>Total Seats</th>
                                <th>Eligibility Criteria</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>${data.postName || 'Notification'}</strong></td>
                                <td><span style="color:var(--accent); font-weight:700;">${data.totalVacancy || 'Refer PDF'}</span></td>
                                <td>${data.eligibility}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            ` : ''}

            <!-- Actions Panel -->
            <div class="det-actions">
                <h4 class="det-action-title">Candidate Corner - Direct Links</h4>
                <div class="det-button-group">
                    ${data.links && data.links.apply ? `
                        <button class="det-btn det-btn-primary" id="det-action-apply">
                            📝 Apply Online / Registration
                        </button>
                    ` : ''}
                    ${data.links && data.links.download ? `
                        <button class="det-btn det-btn-primary" id="det-action-download">
                            🎫 Download Admit Card
                        </button>
                    ` : ''}
                    
                    <button class="det-btn det-btn-bookmark ${isSaved ? 'saved' : ''}" id="det-action-bookmark">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                        <span>${isSaved ? 'Saved to Bookmarks' : 'Save Notification'}</span>
                    </button>
                    <button class="det-btn det-btn-secondary" id="det-action-share">
                        🔗 Share Notification
                    </button>
                    
                    ${data.links && data.links.notification ? `
                        <button class="det-btn det-btn-secondary det-btn-action-small" id="det-action-pdf">
                            📄 Download official PDF
                        </button>
                    ` : ''}
                    ${data.links && data.links.official ? `
                        <button class="det-btn det-btn-secondary det-btn-action-small" id="det-action-web">
                            🌐 Go to Agency Web
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    } else if (type === 'corporate') {
        html = `
            <div class="det-header">
                <div style="display:flex; align-items:center; gap: 15px; margin-bottom:14px;">
                    <div class="company-logo" style="background-color: ${data.logoBg}; width:50px; height:50px; font-size:18px;">
                        ${data.logoText}
                    </div>
                    <div>
                        <h2 class="det-title" style="margin-bottom:0; font-size:20px;">${data.title}</h2>
                        <span class="corp-company-name" style="font-size:14.5px;">${data.company}</span>
                    </div>
                </div>
                <div class="det-meta-strip">
                    <span class="det-meta-pill">📍 Location: ${data.location}</span>
                    <span class="det-meta-pill">💼 Type: ${data.jobType}</span>
                    <span class="det-meta-pill">🎓 Exp Required: ${data.experience}</span>
                    <span class="det-meta-pill">💰 CTC: ${data.salary}</span>
                </div>
            </div>

            <div class="det-section-title">Job Description & Specifications</div>
            <div class="det-markdown">
                ${parseMarkdown(data.description)}
            </div>

            <div class="det-section-title" style="margin-top:20px;">Required Stack</div>
            <div class="corp-skills-list" style="margin-bottom:30px;">
                ${data.tags ? data.tags.map(t => `<span class="skill-tag" style="font-size:12px; padding:4px 10px;">${t}</span>`).join('') : ''}
            </div>

            <!-- Actions Panel -->
            <div class="det-actions">
                <h4 class="det-action-title">Candidate Actions</h4>
                <div class="det-button-group">
                    <button class="det-btn det-btn-primary" id="det-action-apply">
                        🚀 Apply Now (Upload Resume)
                    </button>
                    
                    <button class="det-btn det-btn-bookmark ${isSaved ? 'saved' : ''}" id="det-action-bookmark">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                        <span>${isSaved ? 'Saved to Bookmarks' : 'Save Job Posting'}</span>
                    </button>
                    <button class="det-btn det-btn-secondary" id="det-action-share">
                        🔗 Share Job Link
                    </button>
                    
                    ${data.officialSite ? `
                        <button class="det-btn det-btn-secondary" style="grid-column: span 2;" id="det-action-web">
                            🌐 Go to Company Careers Website
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }

    detailsInnerContent.innerHTML = html;
    jobDetailsModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Event Bindings for inside the overlay
    const applyBtn = document.getElementById('det-action-apply') || document.getElementById('det-action-download');
    const bmkBtn = document.getElementById('det-action-bookmark');
    const shareBtn = document.getElementById('det-action-share');
    const pdfBtn = document.getElementById('det-action-pdf');
    const webBtn = document.getElementById('det-action-web');

    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            const destUrl = data.links ? (data.links.apply || data.links.download || '#') : data.applyLink;
            const actLabel = type === 'corporate' ? "Submitting application profile..." : "Redirecting to Government Application portal...";
            handleMockAction(actLabel, destUrl);
        });
    }

    if (bmkBtn) {
        bmkBtn.addEventListener('click', () => {
            toggleBookmark(itemId);
            const checkSaved = state.bookmarks.some(b => b.id === itemId);
            if (checkSaved) {
                bmkBtn.classList.add('saved');
                bmkBtn.querySelector('span').textContent = 'Saved to Bookmarks';
            } else {
                bmkBtn.classList.remove('saved');
                bmkBtn.querySelector('span').textContent = type === 'corporate' ? 'Save Job Posting' : 'Save Notification';
            }
        });
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            const shareText = `Check out this posting: ${data.title}! URL: ${window.location.origin}${window.location.pathname}#job-${data.id}`;
            navigator.clipboard.writeText(shareText).then(() => {
                showToast("Link copied to clipboard!");
            }).catch(() => {
                showToast("Failed to copy link", "error");
            });
        });
    }

    if (pdfBtn) {
        pdfBtn.addEventListener('click', () => {
            handleMockAction("Downloading Official notification PDF from government server...", data.links.notification);
        });
    }

    if (webBtn) {
        webBtn.addEventListener('click', () => {
            const target = data.links ? data.links.official : data.officialSite;
            handleMockAction("Opening official web portal...", target);
        });
    }
}

function closeDetails() {
    jobDetailsModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ==========================================================================
// MOCK ACTIONS HANDLER (Exam redirect / PDF downloading overlay simulations)
// ==========================================================================
function handleMockAction(actionText, redirectUrl) {
    mockApplyModal.classList.add('active');
    mockLoader.style.display = 'flex';
    mockSuccess.style.display = 'none';
    mockLoaderText.textContent = actionText;

    setTimeout(() => {
        mockLoader.style.display = 'none';
        mockSuccess.style.display = 'flex';
        mockSuccessDesc.textContent = `Completed! Target URL: ${redirectUrl}`;
        
        mockCloseBtn.onclick = () => {
            mockApplyModal.classList.remove('active');
            if (redirectUrl && redirectUrl !== '#') {
                window.open(redirectUrl, '_blank');
            }
        };
    }, 1800);
}

// ==========================================================================
// BOOKMARK STATE CONTROLLER
// ==========================================================================
function loadBookmarks() {
    const data = localStorage.getItem('sarkari_bookmarks');
    if (data) {
        state.bookmarks = JSON.parse(data);
    }
    updateBookmarkBadge();
}

function updateBookmarkBadge() {
    bookmarkCount.textContent = state.bookmarks.length;
    if (state.bookmarks.length > 0) {
        bookmarkCount.style.display = 'flex';
    } else {
        bookmarkCount.style.display = 'none';
    }
}

function toggleBookmark(itemId) {
    const index = state.bookmarks.findIndex(b => b.id === itemId);
    const match = findItemById(itemId);
    if (!match) return;

    if (index === -1) {
        state.bookmarks.push({
            id: match.data.id,
            title: match.data.title,
            agency: match.data.agency || match.data.company,
            type: match.type
        });
        showToast("Saved to bookmarks");
    } else {
        state.bookmarks.splice(index, 1);
        showToast("Removed from bookmarks");
    }

    localStorage.setItem('sarkari_bookmarks', JSON.stringify(state.bookmarks));
    updateBookmarkBadge();
    renderBookmarksDrawer();
    
    if (state.activeView === 'corp-hub') {
        renderCorpHub();
    }
}

function renderBookmarksDrawer() {
    if (state.bookmarks.length === 0) {
        bookmarksListContainer.innerHTML = `
            <p class="empty-state">No saved notifications yet. Bookmark items to view them here.</p>
        `;
        return;
    }

    bookmarksListContainer.innerHTML = state.bookmarks.map(bm => {
        let displayType = 'Job';
        if (bm.type === 'gov-res') displayType = 'Result';
        if (bm.type === 'gov-admit') displayType = 'Admit Card';
        if (bm.type === 'gov-ak') displayType = 'Answer Key';
        if (bm.type === 'gov-sy') displayType = 'Syllabus';
        if (bm.type === 'gov-ad') displayType = 'Admission';
        if (bm.type === 'corporate') displayType = 'Private';

        return `
            <div class="bookmark-item" data-id="${bm.id}">
                <div class="bookmark-item-title-group">
                    <span class="bookmark-item-type">${displayType}</span>
                    <div class="bookmark-item-name">${bm.title}</div>
                </div>
                <button class="remove-bookmark-btn" data-id="${bm.id}" title="Remove Bookmark">&times;</button>
            </div>
        `;
    }).join('');

    bookmarksListContainer.querySelectorAll('.bookmark-item').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target.closest('.remove-bookmark-btn')) return;
            bookmarksDrawer.classList.remove('active');
            showDetails(el.getAttribute('data-id'));
        });
    });

    bookmarksListContainer.querySelectorAll('.remove-bookmark-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(btn.getAttribute('data-id'));
            
            const openModal = document.getElementById('det-action-bookmark');
            if (openModal) {
                openModal.classList.remove('saved');
            }
        });
    });
}

// ==========================================================================
// THEME SWITCHER CONTROLLER (Dark / Light Theme)
// ==========================================================================
function initTheme() {
    const savedTheme = localStorage.getItem('sarkari_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (savedTheme === 'dark') {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('sarkari_theme', newTheme);

    if (newTheme === 'dark') {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
        showToast("Dark Mode Enabled");
    } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
        showToast("Light Mode Enabled");
    }
}

// ==========================================================================
// ADMIN CONTROL PANEL LOGIC
// ==========================================================================
function renderAdminDirectory() {
    const listContainer = document.getElementById('admin-dir-list');
    if (!listContainer) return;

    const query = adminState.search.toLowerCase();
    let allItems = [];

    // Gather all government items
    Object.keys(DB.government).forEach(cat => {
        DB.government[cat].forEach(item => {
            allItems.push({ ...item, dbCategory: cat, isGov: true });
        });
    });

    // Gather all corporate items
    DB.corporate.forEach(item => {
        allItems.push({ ...item, dbCategory: 'corporate', isGov: false });
    });

    // Filter by group tab
    if (adminState.group === 'government') {
        allItems = allItems.filter(i => i.isGov);
    } else if (adminState.group === 'corporate') {
        allItems = allItems.filter(i => !i.isGov);
    }

    // Filter by search query
    if (query) {
        allItems = allItems.filter(i => 
            i.title.toLowerCase().includes(query) || 
            (i.agency && i.agency.toLowerCase().includes(query)) ||
            (i.company && i.company.toLowerCase().includes(query))
        );
    }

    if (allItems.length === 0) {
        listContainer.innerHTML = '<p class="empty-state">No entries found</p>';
        return;
    }

    listContainer.innerHTML = allItems.map(item => {
        let catLabel = item.dbCategory;
        if (catLabel === 'latestJobs') catLabel = 'Gov: Job';
        if (catLabel === 'admitCards') catLabel = 'Gov: Admit';
        if (catLabel === 'results') catLabel = 'Gov: Result';
        if (catLabel === 'answerKeys') catLabel = 'Gov: Key';
        if (catLabel === 'syllabus') catLabel = 'Gov: Syllabus';
        if (catLabel === 'admission') catLabel = 'Gov: Admission';
        if (catLabel === 'corporate') catLabel = 'Corporate';

        return `
            <div class="admin-dir-item">
                <div class="admin-dir-item-info">
                    <span class="admin-dir-item-cat">${catLabel}</span>
                    <span class="admin-dir-item-title">${item.title}</span>
                </div>
                <div class="admin-dir-item-actions">
                    <button class="admin-dir-btn admin-dir-btn-edit" data-id="${item.id}" title="Edit Entry">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="admin-dir-btn admin-dir-btn-delete" data-id="${item.id}" title="Delete Entry">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    // Bind Edit/Delete buttons
    listContainer.querySelectorAll('.admin-dir-btn-edit').forEach(btn => {
        btn.addEventListener('click', () => {
            populateFormForEdit(btn.getAttribute('data-id'));
        });
    });

    listContainer.querySelectorAll('.admin-dir-btn-delete').forEach(btn => {
        btn.addEventListener('click', () => {
            if (confirm("Are you sure you want to delete this posting?")) {
                deleteEntry(btn.getAttribute('data-id'));
            }
        });
    });
}

function deleteEntry(id) {
    const match = findItemById(id);
    if (!match) return;

    const { type } = match;
    
    if (type.startsWith('gov-')) {
        let cat = '';
        if (type === 'gov-job') cat = 'latestJobs';
        if (type === 'gov-admit') cat = 'admitCards';
        if (type === 'gov-res') cat = 'results';
        if (type === 'gov-ak') cat = 'answerKeys';
        if (type === 'gov-sy') cat = 'syllabus';
        if (type === 'gov-ad') cat = 'admission';

        DB.government[cat] = DB.government[cat].filter(i => i.id !== id);
    } else {
        DB.corporate = DB.corporate.filter(i => i.id !== id);
    }

    localStorage.setItem('portal_db', JSON.stringify(DB));
    showToast("Entry deleted successfully");
    
    renderGovHub();
    renderCorpHub();
    renderAdminDirectory();
    renderTrending();
}

function populateFormForEdit(id) {
    const match = findItemById(id);
    if (!match) return;

    const { data, type } = match;
    
    document.getElementById('entry-id').value = data.id;
    document.getElementById('entry-title').value = data.title;
    
    document.getElementById('form-action-title').textContent = "Edit Posting";
    
    const catSelect = document.getElementById('entry-category');
    
    if (type === 'corporate') {
        catSelect.value = 'corporate';
        toggleFormFields('corporate');
        
        document.getElementById('corp-company').value = data.company || '';
        document.getElementById('corp-logo-text').value = data.logoText || '';
        document.getElementById('corp-logo-bg').value = data.logoBg || '#4f46e5';
        document.getElementById('corp-location').value = data.location || '';
        document.getElementById('corp-type').value = data.jobType || 'Full-Time';
        document.getElementById('corp-salary').value = data.salary || '';
        document.getElementById('corp-experience').value = data.experience || '';
        document.getElementById('corp-tags').value = data.tags ? data.tags.join(', ') : '';
        document.getElementById('corp-short-info').value = data.shortInfo || '';
        document.getElementById('corp-description').value = data.description || '';
        document.getElementById('corp-link-apply').value = data.applyLink || '';
        document.getElementById('corp-link-web').value = data.officialSite || '';
    } else {
        let catVal = '';
        if (type === 'gov-job') catVal = 'latestJobs';
        if (type === 'gov-admit') catVal = 'admitCards';
        if (type === 'gov-res') catVal = 'results';
        if (type === 'gov-ak') catVal = 'answerKeys';
        if (type === 'gov-sy') catVal = 'syllabus';
        if (type === 'gov-ad') catVal = 'admission';

        catSelect.value = catVal;
        toggleFormFields(catVal);

        document.getElementById('gov-agency').value = data.agency || '';
        document.getElementById('gov-postname').value = data.postName || '';
        document.getElementById('gov-vacancies').value = data.totalVacancy || '';

        // Dates
        document.getElementById('gov-date-start').value = data.importantDates ? (data.importantDates.applyStart || '') : '';
        document.getElementById('gov-date-last').value = data.importantDates ? (data.importantDates.applyLast || data.importantDates.applyLastDate || '') : '';
        document.getElementById('gov-date-exam').value = data.importantDates ? (data.importantDates.examDate || '') : '';
        document.getElementById('gov-date-admit').value = data.importantDates ? (data.importantDates.admitCard || data.importantDates.admitCardAvailable || '') : '';
        document.getElementById('gov-date-result').value = data.importantDates ? (data.importantDates.resultDate || '') : '';

        // Fees
        document.getElementById('gov-fee-gen').value = data.appFee ? (data.appFee.genObcEws || data.appFee.genObc || '') : '';
        document.getElementById('gov-fee-scst').value = data.appFee ? (data.appFee.scStPh || '') : '';
        document.getElementById('gov-fee-female').value = data.appFee ? (data.appFee.female || '') : '';
        document.getElementById('gov-fee-mode').value = data.appFee ? (data.appFee.paymentMode || '') : '';

        // Age Limit
        document.getElementById('gov-age-min').value = data.ageLimit ? (data.ageLimit.min || '') : '';
        document.getElementById('gov-age-max').value = data.ageLimit ? (data.ageLimit.max || '') : '';
        document.getElementById('gov-age-note').value = data.ageLimit ? (data.ageLimit.note || '') : '';

        // Eligibility & Links
        document.getElementById('gov-eligibility').value = data.eligibility || '';
        document.getElementById('gov-link-apply').value = data.links ? (data.links.apply || data.links.download || '') : '';
        document.getElementById('gov-link-pdf').value = data.links ? (data.links.notification || '') : '';
        document.getElementById('gov-link-web').value = data.links ? (data.links.official || '') : '';
    }
    
    // Smooth scroll to form Editor on mobile view
    document.querySelector('.admin-form-panel').scrollIntoView({ behavior: 'smooth' });
}

function toggleFormFields(category) {
    const govFields = document.getElementById('admin-gov-fields');
    const corpFields = document.getElementById('admin-corp-fields');
    
    if (category === 'corporate') {
        govFields.style.display = 'none';
        corpFields.style.display = 'flex';
        
        // Add required elements
        document.getElementById('corp-company').required = true;
        document.getElementById('corp-logo-text').required = true;
        document.getElementById('corp-location').required = true;
        document.getElementById('corp-short-info').required = true;
        document.getElementById('corp-description').required = true;
        document.getElementById('corp-link-apply').required = true;
        
        // Remove Govt required
        document.getElementById('gov-agency').required = false;
    } else {
        govFields.style.display = 'flex';
        corpFields.style.display = 'none';
        
        // Add Govt required
        document.getElementById('gov-agency').required = true;

        // Remove Corp required
        document.getElementById('corp-company').required = false;
        document.getElementById('corp-logo-text').required = false;
        document.getElementById('corp-location').required = false;
        document.getElementById('corp-short-info').required = false;
        document.getElementById('corp-description').required = false;
        document.getElementById('corp-link-apply').required = false;
    }
}

function saveFormEntry(e) {
    e.preventDefault();

    const idInput = document.getElementById('entry-id').value;
    const catSelect = document.getElementById('entry-category').value;
    const title = document.getElementById('entry-title').value;

    let isEdit = !!idInput;
    let itemId = isEdit ? idInput : (catSelect === 'corporate' ? `corp-job-${Date.now()}` : `gov-${catSelect.slice(0,3)}-${Date.now()}`);

    if (catSelect === 'corporate') {
        const company = document.getElementById('corp-company').value;
        const logoText = document.getElementById('corp-logo-text').value;
        const logoBg = document.getElementById('corp-logo-bg').value;
        const location = document.getElementById('corp-location').value;
        const jobType = document.getElementById('corp-type').value;
        const salary = document.getElementById('corp-salary').value || 'N/A';
        const experience = document.getElementById('corp-experience').value || 'Fresher';
        const tagsInput = document.getElementById('corp-tags').value;
        const tags = tagsInput ? tagsInput.split(',').map(s => s.trim()).filter(Boolean) : [];
        const shortInfo = document.getElementById('corp-short-info').value;
        const description = document.getElementById('corp-description').value;
        const applyLink = document.getElementById('corp-link-apply').value;
        const officialSite = document.getElementById('corp-link-web').value;

        const newEntry = {
            id: itemId,
            title,
            company,
            logoText,
            logoBg,
            location,
            jobType,
            salary,
            experience,
            tags,
            shortInfo,
            description,
            applyLink,
            officialSite
        };

        if (isEdit) {
            const idx = DB.corporate.findIndex(i => i.id === itemId);
            if (idx !== -1) {
                DB.corporate[idx] = newEntry;
            } else {
                DB.corporate.unshift(newEntry);
            }
        } else {
            DB.corporate.unshift(newEntry);
        }
    } else {
        const agency = document.getElementById('gov-agency').value;
        const postName = document.getElementById('gov-postname').value;
        const totalVacancy = document.getElementById('gov-vacancies').value;
        
        // Dates
        const applyStart = document.getElementById('gov-date-start').value;
        const applyLast = document.getElementById('gov-date-last').value;
        const examDate = document.getElementById('gov-date-exam').value;
        const admitCard = document.getElementById('gov-date-admit').value;
        const resultDate = document.getElementById('gov-date-result').value;

        // Fees
        const genObcEws = document.getElementById('gov-fee-gen').value;
        const scStPh = document.getElementById('gov-fee-scst').value;
        const female = document.getElementById('gov-fee-female').value;
        const paymentMode = document.getElementById('gov-fee-mode').value;

        // Age
        const min = document.getElementById('gov-age-min').value;
        const max = document.getElementById('gov-age-max').value;
        const note = document.getElementById('gov-age-note').value;

        // Eligibility & Links
        const eligibility = document.getElementById('gov-eligibility').value;
        const apply = document.getElementById('gov-link-apply').value;
        const notification = document.getElementById('gov-link-pdf').value;
        const official = document.getElementById('gov-link-web').value;

        // Construct dates
        let importantDates = null;
        if (applyStart || applyLast || examDate || admitCard || resultDate) {
            importantDates = {};
            if (applyStart) importantDates.applyStart = applyStart;
            if (applyLast) importantDates.applyLast = applyLast;
            if (examDate) importantDates.examDate = examDate;
            if (admitCard) {
                importantDates.admitCard = admitCard;
                importantDates.admitCardAvailable = admitCard;
            }
            if (resultDate) importantDates.resultDate = resultDate;
        }

        // Construct fees
        let appFee = null;
        if (genObcEws || scStPh || female || paymentMode) {
            appFee = {};
            if (genObcEws) {
                appFee.genObcEws = genObcEws;
                appFee.genObc = genObcEws;
            }
            if (scStPh) appFee.scStPh = scStPh;
            if (female) appFee.female = female;
            if (paymentMode) appFee.paymentMode = paymentMode;
        }

        // Construct age
        let ageLimit = null;
        if (min || max || note) {
            ageLimit = {};
            if (min) ageLimit.min = min;
            if (max) ageLimit.max = max;
            if (note) ageLimit.note = note;
        }

        // Links
        let links = null;
        if (apply || notification || official) {
            links = {};
            if (apply) {
                links.apply = apply;
                links.download = apply;
            }
            if (notification) links.notification = notification;
            if (official) links.official = official;
        }

        const newEntry = {
            id: itemId,
            title,
            agency,
            postName,
            totalVacancy,
            postDate: new Date().toISOString().split('T')[0],
            shortInfo: eligibility,
            importantDates,
            appFee,
            ageLimit,
            eligibility,
            links
        };

        if (isEdit) {
            let found = false;
            Object.keys(DB.government).forEach(cat => {
                const idx = DB.government[cat].findIndex(i => i.id === itemId);
                if (idx !== -1) {
                    if (cat === catSelect) {
                        DB.government[cat][idx] = newEntry;
                    } else {
                        DB.government[cat].splice(idx, 1);
                        DB.government[catSelect].unshift(newEntry);
                    }
                    found = true;
                }
            });
            if (!found) {
                DB.government[catSelect].unshift(newEntry);
            }
        } else {
            DB.government[catSelect].unshift(newEntry);
        }
    }

    localStorage.setItem('portal_db', JSON.stringify(DB));
    showToast(isEdit ? "Entry updated successfully" : "New entry added successfully");
    
    renderGovHub();
    renderCorpHub();
    renderAdminDirectory();
    renderTrending();
    resetForm();
}

function resetForm() {
    document.getElementById('admin-job-form').reset();
    document.getElementById('entry-id').value = '';
    document.getElementById('form-action-title').textContent = "Create New Posting";
    toggleFormFields(document.getElementById('entry-category').value);
}

function exportDatabaseFile() {
    const fileContent = `// Mock database for the Government and Corporate Job Portal
const PORTAL_DATA = ${JSON.stringify(DB, null, 2)};
export default PORTAL_DATA;
`;

    const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jobs_data.js';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("jobs_data.js compiled and downloaded!");
}

// ==========================================================================
// CORE INITIALIZATION & EVENT BINDINGS
// ==========================================================================
function bindEvents() {
    // 1. Navigation Links
    Object.keys(navLinks).forEach(viewId => {
        navLinks[viewId].addEventListener('click', () => {
            switchView(viewId);
        });
    });

    logoHome.addEventListener('click', () => {
        switchView('gov-hub');
    });

    // Toggle Bookmarks Drawer
    bookmarkToggleBtn.addEventListener('click', () => {
        bookmarksDrawer.classList.toggle('active');
    });

    closeDrawerBtn.addEventListener('click', () => {
        bookmarksDrawer.classList.remove('active');
    });

    drawerBackdrop.addEventListener('click', () => {
        bookmarksDrawer.classList.remove('active');
    });

    // Close Details Modal
    closeDetailsBtn.addEventListener('click', closeDetails);
    modalBackdrop.addEventListener('click', closeDetails);

    // Escape Key mapping
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDetails();
            bookmarksDrawer.classList.remove('active');
            mockApplyModal.classList.remove('active');
        }
    });

    // Unified Search Input (Dynamic for Gov/Corp Hub filters)
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (state.searchQuery) {
            clearSearchBtn.style.display = 'block';
        } else {
            clearSearchBtn.style.display = 'none';
        }
        
        renderGovHub();
        renderCorpHub();
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        state.searchQuery = '';
        clearSearchBtn.style.display = 'none';
        renderGovHub();
        renderCorpHub();
        searchInput.focus();
    });

    // Theme Switch
    themeToggleBtn.addEventListener('click', toggleTheme);

    // --- Admin Event Bindings ---
    const entryCategorySelect = document.getElementById('entry-category');
    if (entryCategorySelect) {
        entryCategorySelect.addEventListener('change', (e) => {
            toggleFormFields(e.target.value);
        });
    }

    const adminForm = document.getElementById('admin-job-form');
    if (adminForm) {
        adminForm.addEventListener('submit', saveFormEntry);
    }

    const resetFormBtn = document.getElementById('reset-form-btn');
    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', resetForm);
    }

    const exportBtn = document.getElementById('export-db-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportDatabaseFile);
    }

    const adminSearchInput = document.getElementById('admin-dir-search');
    if (adminSearchInput) {
        adminSearchInput.addEventListener('input', (e) => {
            adminState.search = e.target.value;
            renderAdminDirectory();
        });
    }

    document.querySelectorAll('.dir-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.dir-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            adminState.group = btn.getAttribute('data-group');
            renderAdminDirectory();
        });
    });
}

// Start
document.addEventListener('DOMContentLoaded', () => {
    loadDatabase(); // Start dynamic DB state
    initTheme();
    loadBookmarks();
    bindEvents();
    
    // Populate dynamic lists
    renderTrending();
    renderGovHub();
    setupCorporateFilters();
    renderCorpHub();
    renderBookmarksDrawer();

    // Check deep link hash
    const hash = window.location.hash;
    if (hash && hash.startsWith('#job-')) {
        const itemId = hash.slice(5);
        showDetails(itemId);
    }
});


const ADMIN_USERNAME="admin";
const ADMIN_PASSWORD="Pandey@123";
const adminModal=document.getElementById("admin-login-modal");
const navAdmin=document.getElementById("nav-admin");
if(navAdmin){
navAdmin.addEventListener("click",function(e){
 if(sessionStorage.getItem("adminLoggedIn")==="true") return;
 e.preventDefault();
 adminModal.style.display="flex";
});
document.getElementById("admin-cancel-btn").onclick=()=>adminModal.style.display="none";
document.getElementById("admin-login-btn").onclick=()=>{
 const u=document.getElementById("admin-user").value;
 const p=document.getElementById("admin-pass").value;
 if(u===ADMIN_USERNAME&&p===ADMIN_PASSWORD){
   sessionStorage.setItem("adminLoggedIn","true");
   adminModal.style.display="none";
   switchView("admin-portal");
 }else{
 document.getElementById("admin-login-error").textContent="Invalid username or password";
 }
};
}
const _oldSwitch=switchView;
switchView=function(v){
 if(v==="admin-portal" && sessionStorage.getItem("adminLoggedIn")!=="true"){
   adminModal.style.display="flex"; return;
 }
 return _oldSwitch(v);
};
