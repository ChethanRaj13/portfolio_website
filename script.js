(function() {
	const root = document.documentElement;
	const navToggle = document.querySelector('.nav-toggle');
	const navLinks = document.querySelector('.nav-links');
	const themeToggle = document.querySelector('.theme-toggle');
	const projectsSection = document.getElementById('projects');
	const projectsTrack = document.getElementById('projects-track');
	const certsTrack = document.getElementById('certs-track');
	const yearEl = document.getElementById('year');

	// Persisted theme (guard if button missing)
	const savedTheme = localStorage.getItem('theme');
	if (savedTheme === 'dark') {
		root.classList.add('dark');
	} else {
		root.classList.remove('dark');
	}
	if (themeToggle) {
		themeToggle.textContent = savedTheme === 'dark' ? '🌞' : '🌙';
		// Theme toggle
		themeToggle.addEventListener('click', () => {
			const isDark = root.classList.toggle('dark');
			localStorage.setItem('theme', isDark ? 'dark' : 'light');
			themeToggle.textContent = isDark ? '🌞' : '🌙';
		});
	}

	// Mobile nav toggle
	navToggle.addEventListener('click', () => {
		const expanded = navToggle.getAttribute('aria-expanded') === 'true';
		navToggle.setAttribute('aria-expanded', String(!expanded));
		navLinks.classList.toggle('open');
	});

	// Close nav on link click (mobile)
	navLinks.addEventListener('click', (e) => {
		if (e.target.matches('.nav-link')) {
			navLinks.classList.remove('open');
			navToggle.setAttribute('aria-expanded', 'false');
		}
	});

	// Smooth scrolling
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function(e) {
			const targetId = this.getAttribute('href');
			if (targetId.length > 1) {
				e.preventDefault();
				document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
			}
		});
	});

	// Active section highlighting
	const sections = [...document.querySelectorAll('section[id]')];
	const navMap = new Map([...document.querySelectorAll('.nav-link')].map(a => [a.getAttribute('href'), a]));
	const observer = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			const link = navMap.get(`#${entry.target.id}`);
			if (!link) return;
			if (entry.isIntersecting) {
				document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
				link.classList.add('active');
			}
		});
	}, { rootMargin: '-48% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] });
	sections.forEach(s => observer.observe(s));

	// Year
	if (yearEl) yearEl.textContent = String(new Date().getFullYear());

	// Projects: Fetch from GitHub and render horizontally scrollable cards
	async function fetchGithubRepos(username) {
		const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`;
		const res = await fetch(url, { headers: { 'Accept': 'application/vnd.github+json' } });
		if (!res.ok) throw new Error('Failed to load GitHub repositories');
		return res.json();
	}




	function createProjectCard(repo) {
		const article = document.createElement('article');
		article.className = 'project-card';
		const img = document.createElement('img');
		img.alt = 'Project screenshot';
		img.src = `https://opengraph.githubassets.com/1/${repo.owner.login}/${repo.name}`;
		const content = document.createElement('div');
		content.className = 'project-content';
		const h3 = document.createElement('h3');
		h3.textContent = repo.name;
		const p = document.createElement('p');
		p.textContent = repo.description || 'No description provided.';
		const tags = document.createElement('div');
		tags.className = 'tags';
		if (repo.language) {
			const lang = document.createElement('span');
			lang.textContent = repo.language;
			tags.appendChild(lang);
		}
		const actions = document.createElement('div');
		actions.className = 'actions';
		const viewBtn = document.createElement('a');
		viewBtn.className = 'btn secondary';
		viewBtn.href = repo.html_url;
		viewBtn.target = '_blank';
		viewBtn.rel = 'noopener noreferrer';
		viewBtn.textContent = 'View on GitHub';
		actions.appendChild(viewBtn);
		if (repo.homepage) {
			const liveBtn = document.createElement('a');
			liveBtn.className = 'btn primary';
			liveBtn.href = repo.homepage.startsWith('http') ? repo.homepage : `https://${repo.homepage}`;
			liveBtn.target = '_blank';
			liveBtn.rel = 'noopener noreferrer';
			liveBtn.textContent = 'Live Demo';
			actions.appendChild(liveBtn);
		}

		content.appendChild(h3);
		content.appendChild(p);
		content.appendChild(tags);
		content.appendChild(actions);
		article.appendChild(img);
		article.appendChild(content);
		return article;
	}

	// Certificates: load from certificates.json and render
	async function fetchCertificates() {
		try {
			const res = await fetch('certificates.json', { cache: 'no-store' });
			if (!res.ok) return [];
			return res.json();
		} catch (_) { return []; }
	}

	function createCertificateCard(cert) {
		const article = document.createElement('article');
		article.className = 'project-card';
		const img = document.createElement('img');
		img.alt = cert.title || 'Certificate badge';
		img.src = cert.image;
		img.addEventListener('error', () => {
			const title = (cert.title || 'Badge').slice(0, 40);
			const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="400" height="200" viewBox="0 0 800 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3f4f6"/><stop offset="100%" stop-color="#e5e7eb"/></linearGradient></defs><rect width="800" height="200" fill="url(#g)"/><g fill="#111827" font-family="Inter, Arial, sans-serif" text-anchor="middle"><text x="400" y="100" font-size="42" font-weight="700">Certificate</text><text x="400" y="160" font-size="28">${title.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text></g></svg>`;
			img.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
		});
		const content = document.createElement('div');
		content.className = 'project-content';
		const h3 = document.createElement('h3');
		h3.textContent = cert.title || 'Certificate';
		const p = document.createElement('p');
		p.textContent = cert.issuer || 'Google Skill Boost';
		const actions = document.createElement('div');
		actions.className = 'actions';
		if (cert.url) {
			const viewBtn = document.createElement('a');
			viewBtn.className = 'btn secondary';
			viewBtn.href = cert.url;
			viewBtn.target = '_blank';
			viewBtn.rel = 'noopener noreferrer';
			viewBtn.textContent = 'View Badge';
			actions.appendChild(viewBtn);
		}
		content.appendChild(h3);
		content.appendChild(p);
		content.appendChild(actions);
		article.appendChild(img);
		article.appendChild(content);
		return article;
	}

	async function initCertificates() {
		if (!certsTrack) return;
		certsTrack.innerHTML = '';
		const items = await fetchCertificates();
		for (const cert of items) {
			certsTrack.appendChild(createCertificateCard(cert));
		}
		if (items.length) {
			const hint = document.querySelector('#certificates .projects-hint');
			if (hint) hint.style.display = 'none';
		}

		const prev = document.querySelector('.certs-prev');
		const next = document.querySelector('.certs-next');
		const scrollAmount = () => Math.max(certsTrack.clientWidth * 0.9, 280);
		if (prev && next) {
			prev.addEventListener('click', () => {
				certsTrack.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
			});
			next.addEventListener('click', () => {
				certsTrack.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
			});
		}
	}

	async function initProjects() {
		if (!projectsSection || !projectsTrack) return;
		const username = projectsSection.getAttribute('data-github-username');
		if (!username || username === 'YOUR_GITHUB_USERNAME') return;
		projectsTrack.innerHTML = '';
		try {
			const repos = await fetchGithubRepos(username);
			const filtered = repos
				.filter(r => !r.fork)
				.sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
				.slice(0, 30);
			for (const repo of filtered) {
				projectsTrack.appendChild(createProjectCard(repo));
			}
			const hint = document.querySelector('.projects-hint');
			if (hint) hint.style.display = 'none';
		} catch (err) {
			const errorMsg = document.createElement('p');
			errorMsg.textContent = 'Unable to load GitHub projects right now.';
			projectsTrack.appendChild(errorMsg);
		}

		const prev = document.querySelector('.carousel-prev');
		const next = document.querySelector('.carousel-next');
		const scrollAmount = () => Math.max(projectsTrack.clientWidth * 0.9, 280);
		if (prev && next) {
			prev.addEventListener('click', () => {
				projectsTrack.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
			});
			next.addEventListener('click', () => {
				projectsTrack.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
			});
		}
	}

	initProjects();
	initCertificates();
})(); 