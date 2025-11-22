const COUNTRY_MAP = {
    'united states': ['united states', 'usa', 'us', 'america', 'united states of america'],
    'canada': ['canada', 'ca'],
    'united kingdom': ['united kingdom', 'uk', 'great britain', 'england', 'scotland', 'wales'],
    'germany': ['germany', 'de'],
    'france': ['france', 'fr'],
    'netherlands': ['netherlands', 'holland', 'nl'],
    'australia': ['australia', 'au'],
    'new zealand': ['new zealand', 'nz'],
    'india': ['india', 'in'],
    'singapore': ['singapore', 'sg'],
    'united arab emirates': ['united arab emirates', 'uae'],
    'south africa': ['south africa', 'za'],
    'nigeria': ['nigeria', 'ng'],
    'kenya': ['kenya', 'ke'],
    'brazil': ['brazil', 'br'],
    'argentina': ['argentina', 'ar'],
    'mexico': ['mexico', 'mx'],
    'japan': ['japan', 'jp'],
    'south korea': ['south korea', 'republic of korea', 'kr'],
    'spain': ['spain', 'es'],
    'italy': ['italy', 'it'],
    'ireland': ['ireland', 'ie'],
    'sweden': ['sweden', 'se'],
    'switzerland': ['switzerland', 'ch'],
    'denmark': ['denmark', 'dk'],
    'norway': ['norway', 'no'],
    'finland': ['finland', 'fi'],
    'portugal': ['portugal', 'pt'],
    'poland': ['poland', 'pl'],
    'czech republic': ['czech republic', 'czechia', 'cz'],
    'belgium': ['belgium', 'be'],
    'austria': ['austria', 'at'],
    'hungary': ['hungary', 'hu'],
    'romania': ['romania', 'ro'],
    'greece': ['greece', 'gr'],
    'turkey': ['turkey', 'tr'],
    'israel': ['israel', 'il'],
    'china': ['china', 'cn'],
    'hong kong': ['hong kong', 'hk'],
    'taiwan': ['taiwan', 'tw'],
    'philippines': ['philippines', 'ph'],
    'malaysia': ['malaysia', 'my'],
    'indonesia': ['indonesia', 'id'],
    'vietnam': ['vietnam', 'vn'],
    'thailand': ['thailand', 'th'],
    'chile': ['chile', 'cl'],
    'peru': ['peru', 'pe'],
    'colombia': ['colombia', 'co'],
    'uruguay': ['uruguay', 'uy'],
    'remote': ['remote', 'work from home', 'wfh', 'anywhere']
};

class JobBoard {
    constructor() {
        this.jobs = [];
        this.filteredJobs = [];
        this.currentPage = 1;
        this.apiKey = this.getApiKey();
        this.apiUrl = 'https://jsearch.p.rapidapi.com/search';
        
        this.initializeEventListeners();
    }

    getApiKey() {
        if (typeof config !== 'undefined' && config.apiKey && 
            config.apiKey !== 'YOUR_API_KEY_HERE' && 
            config.apiKey !== null && 
            config.apiKey.trim() !== '') {
            return config.apiKey;
        }
        
        const storedKey = localStorage.getItem('jsearch_api_key');
        if (storedKey && storedKey.trim() !== '') {
            return storedKey;
        }
        
        return null;
    }

    initializeEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
        const clearFiltersBtn = document.getElementById('clearFilters');
        
        searchBtn.addEventListener('click', () => this.handleSearch());
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
        
        document.getElementById('locationFilter').addEventListener('input', () => this.applyFilters());
        document.getElementById('jobTypeFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('salaryFilter').addEventListener('input', () => this.applyFilters());
        document.getElementById('sortBy').addEventListener('change', () => this.applyFilters());
        

        clearFiltersBtn.addEventListener('click', () => this.clearFilters());
    }

    async handleSearch() {
        const searchInput = document.getElementById('searchInput');
        const query = searchInput.value.trim();
        
        if (!query) {
            this.showError('Please enter a search term');
            return;
        }
        
        const savedKey = localStorage.getItem('jsearch_api_key');
        if (savedKey) {
            this.apiKey = savedKey;
        }
        
        if (!this.apiKey || this.apiKey === 'YOUR_API_KEY_HERE' || this.apiKey.trim() === '') {
            this.showError('API key not configured. Please set your RapidAPI key in config.js file.');
            return;
        }
        
        this.showLoading();
        this.hideError();
        
        try {
            await this.fetchJobs(query);
            this.applyFilters();
        } catch (error) {
            this.showError(`Failed to fetch jobs: ${error.message}`);
            this.hideLoading();
        }
    }

    async fetchJobs(query) {
        const location = document.getElementById('locationFilter').value.trim();
        const jobType = document.getElementById('jobTypeFilter').value;
        
        let searchQuery = query;
        if (location) {
            searchQuery += ` in ${location}`;
        }
        
        const params = new URLSearchParams({
            query: searchQuery,
            page: this.currentPage.toString(),
            num_pages: '1'
        });
        
        if (jobType) {
            params.append('employment_types', jobType);
        }
        
        const url = `${this.apiUrl}?${params.toString()}`;
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': this.apiKey,
                'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
            }
        });
        
        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                const errorText = await response.text();
                throw new Error(`Invalid API key (${response.status}). Check your config.js file.`);
            } else if (response.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later or upgrade your RapidAPI plan.');
            } else {
                const errorText = await response.text().catch(() => '');
                throw new Error(`API error (${response.status}): ${response.statusText}. ${errorText.substring(0, 100)}`);
            }
        }
        
        const data = await response.json();
        
        if (data.status === 'ERROR' || !data.data) {
            throw new Error(data.message || 'Failed to fetch jobs');
        }
        
        this.jobs = data.data || [];
        this.hideLoading();
        
        if (this.jobs.length === 0) {
            this.showError('No jobs found. Try different search terms.');
        }
    }

    applyFilters() {
        if (this.jobs.length === 0) {
            return;
        }
        
        const locationInput = document.getElementById('locationFilter').value.trim();
        const normalizedLocation = locationInput.toLowerCase();
        const jobType = document.getElementById('jobTypeFilter').value;
        const minSalary = parseInt(document.getElementById('salaryFilter').value) || 0;
        const sortBy = document.getElementById('sortBy').value;
        

        this.filteredJobs = this.jobs.filter(job => {

            if (normalizedLocation) {
                const jobLocation = `${(job.job_city || '').toLowerCase()} ${(job.job_state || '').toLowerCase()} ${(job.job_country || '').toLowerCase()}`.trim();
                const jobCountry = (job.job_country || '').toLowerCase();
                const countryAliases = COUNTRY_MAP[normalizedLocation] || [];
                const matchesCountryName = jobLocation.includes(normalizedLocation);
                const matchesCountryAlias = countryAliases.some(alias => jobLocation.includes(alias) || jobCountry === alias);
                
                const matchesCountryCode = countryAliases.some(alias => alias.length === 2 && jobCountry === alias);

                if (!matchesCountryName && !matchesCountryAlias && !matchesCountryCode) {
                    return false;
                }
            }
            

            if (jobType) {
                const employmentTypes = job.job_employment_type || '';
                if (!employmentTypes.includes(jobType)) {
                    return false;
                }
            }
            

            if (minSalary > 0) {
                const jobMinSalary = this.extractSalary(job.job_min_salary || job.job_max_salary);
                if (jobMinSalary < minSalary) {
                    return false;
                }
            }
            
            return true;
        });
        
        this.sortJobs(sortBy);
        
        this.displayJobs();
    }

    extractSalary(salaryString) {
        if (!salaryString) return 0;
        
        const match = salaryString.toString().match(/\d+/);
        return match ? parseInt(match[0]) : 0;
    }

    sortJobs(sortBy) {
        switch (sortBy) {
            case 'date':
                this.filteredJobs.sort((a, b) => {
                    const dateA = new Date(a.job_posted_at_datetime_utc || 0);
                    const dateB = new Date(b.job_posted_at_datetime_utc || 0);
                    return dateB - dateA; 
                });
                break;
                
            case 'salary-desc':
                this.filteredJobs.sort((a, b) => {
                    const salaryA = this.extractSalary(a.job_max_salary || a.job_min_salary);
                    const salaryB = this.extractSalary(b.job_max_salary || b.job_min_salary);
                    return salaryB - salaryA;
                });
                break;
                
            case 'salary-asc':
                this.filteredJobs.sort((a, b) => {
                    const salaryA = this.extractSalary(a.job_min_salary || a.job_max_salary);
                    const salaryB = this.extractSalary(b.job_min_salary || b.job_max_salary);
                    return salaryA - salaryB;
                });
                break;
                
            case 'relevance':
            default:

                break;
        }
    }

    displayJobs() {
        const jobList = document.getElementById('jobList');
        const resultsHeader = document.getElementById('resultsHeader');
        const resultsCount = document.getElementById('resultsCount');
        
        if (this.filteredJobs.length === 0) {
            jobList.innerHTML = `
                <div class="welcome-message">
                    <h2>No jobs found</h2>
                    <p>Try adjusting your filters or search terms.</p>
                </div>
            `;
            resultsHeader.classList.add('hidden');
            return;
        }
        
        resultsCount.textContent = `${this.filteredJobs.length} job${this.filteredJobs.length !== 1 ? 's' : ''} found`;
        resultsHeader.classList.remove('hidden');
        
        jobList.innerHTML = this.filteredJobs.map(job => this.createJobCard(job)).join('');
    }

    createJobCard(job) {
        const location = this.formatLocation(job);
        const salary = this.formatSalary(job);
        const jobType = job.job_employment_type || 'Not specified';
        const postedDate = this.formatDate(job.job_posted_at_datetime_utc);
        const description = this.truncateText(job.job_description || 'No description available', 200);
        
        return `
            <div class="job-card">
                <div class="job-header">
                    <div>
                        <h3 class="job-title">${this.escapeHtml(job.job_title || 'Untitled')}</h3>
                        <p class="job-company">${this.escapeHtml(job.employer_name || 'Company not specified')}</p>
                    </div>
                    <div class="job-location">
                        📍 ${this.escapeHtml(location)}
                    </div>
                </div>
                
                <div class="job-meta">
                    <div class="meta-item">
                        <strong>Type:</strong> ${this.escapeHtml(jobType)}
                    </div>
                    <div class="meta-item">
                        <strong>Posted:</strong> ${postedDate}
                    </div>
                    ${job.job_apply_link ? `
                    <div class="meta-item">
                        <strong>Apply:</strong> <a href="${job.job_apply_link}" target="_blank" rel="noopener noreferrer">View Details</a>
                    </div>
                    ` : ''}
                </div>
                
                <div class="job-description">
                    ${this.escapeHtml(description)}
                </div>
                
                <div class="job-footer">
                    ${salary ? `<div class="job-salary">${salary}</div>` : '<div></div>'}
                    ${job.job_apply_link ? `
                        <a href="${job.job_apply_link}" target="_blank" rel="noopener noreferrer" class="job-apply">
                            Apply Now
                        </a>
                    ` : ''}
                </div>
            </div>
        `;
    }

    formatLocation(job) {
        const parts = [];
        if (job.job_city) parts.push(job.job_city);
        if (job.job_state) parts.push(job.job_state);
        if (job.job_country) parts.push(job.job_country);
        
        if (parts.length === 0) {
            return job.job_is_remote ? 'Remote' : 'Location not specified';
        }
        
        const location = parts.join(', ');
        return job.job_is_remote ? `${location} (Remote)` : location;
    }

    formatSalary(job) {
        if (job.job_max_salary && job.job_min_salary) {
            return `$${this.formatNumber(job.job_min_salary)} - $${this.formatNumber(job.job_max_salary)}`;
        } else if (job.job_max_salary) {
            return `Up to $${this.formatNumber(job.job_max_salary)}`;
        } else if (job.job_min_salary) {
            return `From $${this.formatNumber(job.job_min_salary)}`;
        }
        return null;
    }

    formatNumber(num) {
        if (!num) return '0';
        return parseInt(num).toLocaleString();
    }

    formatDate(dateString) {
        if (!dateString) return 'Date not available';
        
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
        return date.toLocaleDateString();
    }

    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength).trim() + '...';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    clearFilters() {
        document.getElementById('searchInput').value = '';
        document.getElementById('locationFilter').value = '';
        document.getElementById('jobTypeFilter').value = '';
        document.getElementById('salaryFilter').value = '';
        document.getElementById('sortBy').value = 'relevance';
        
        this.jobs = [];
        this.filteredJobs = [];
        
        const jobList = document.getElementById('jobList');
        const resultsHeader = document.getElementById('resultsHeader');
        
        jobList.innerHTML = `
            <div class="welcome-message">
                <h2>Welcome to Developer Job Board</h2>
                <p>Start by searching for jobs using the search bar above. You can filter by location, job type, and salary range.</p>
                <p>Try searching for: "software engineer", "web developer", "data scientist", or any other developer role!</p>
            </div>
        `;
        resultsHeader.classList.add('hidden');
        this.hideError();
    }

    showLoading() {
        document.getElementById('loadingIndicator').classList.remove('hidden');
    }

    hideLoading() {
        document.getElementById('loadingIndicator').classList.add('hidden');
    }

    showError(message) {
        const errorDiv = document.getElementById('errorMessage');
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
    }

    hideError() {
        document.getElementById('errorMessage').classList.add('hidden');
    }
}


class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        this.init();
    }

    init() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.updateThemeIcon();
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        this.updateThemeIcon();
        
        document.body.style.transition = 'background 0.5s ease, color 0.5s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
    }

    updateThemeIcon() {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = this.currentTheme === 'dark' ? '🌙' : '☀️';
        }
    }
}


document.addEventListener('DOMContentLoaded', () => {
    populateCountryOptions();
    const themeManager = new ThemeManager();
    const jobBoard = new JobBoard();
    
    if (!jobBoard.apiKey || jobBoard.apiKey === 'YOUR_API_KEY_HERE') {
        console.log('API key not configured');
    }
});

function populateCountryOptions() {
    const datalist = document.getElementById('locationOptions');
    if (!datalist) return;

    const fragment = document.createDocumentFragment();
    const countryNames = Object.keys(COUNTRY_MAP);

    countryNames
        .map(name => name.replace(/\b\w/g, char => char.toUpperCase()))
        .sort()
        .forEach(name => {
            const option = document.createElement('option');
            option.value = name;
            fragment.appendChild(option);
        });

    datalist.innerHTML = '';
    datalist.appendChild(fragment);
}

