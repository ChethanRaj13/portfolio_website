(function() {
	const root = document.documentElement;
	const navToggle = document.querySelector('.nav-toggle');
	const navLinks = document.querySelector('.nav-links');
	const themeToggle = document.querySelector('.theme-toggle');
	const yearEl = document.getElementById('year');

	// Persisted theme
	const savedTheme = localStorage.getItem('theme');
	if (savedTheme === 'dark') {
		root.classList.add('dark');
		themeToggle.textContent = '🌞';
	} else {
		root.classList.remove('dark');
		themeToggle.textContent = '🌙';
	}

	// Theme toggle
	themeToggle.addEventListener('click', () => {
		const isDark = root.classList.toggle('dark');
		localStorage.setItem('theme', isDark ? 'dark' : 'light');
		themeToggle.textContent = isDark ? '🌞' : '🌙';
	});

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
})(); 