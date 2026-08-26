
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const currentPage = location.pathname.split('/').pop() || 'index.html';
$$('.nav-links a, .mobile-menu a').forEach(link => {
	if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
});

if ('IntersectionObserver' in window) {
	const observer = new IntersectionObserver(entries => entries.forEach(entry => {
		if (entry.isIntersecting) entry.target.classList.add('visible');
	}), { threshold: .12 });
	$$('.reveal, .skill').forEach(element => observer.observe(element));
} else {
	$$('.reveal, .skill').forEach(element => element.classList.add('visible'));
}

const menu = $('#menuBtn');
const mobile = $('#mobileMenu');
menu?.addEventListener('click', () => {
	const isOpen = mobile.classList.toggle('open');
	menu.setAttribute('aria-expanded', String(isOpen));
});
$$('#mobileMenu a').forEach(link => link.addEventListener('click', () => {
	mobile.classList.remove('open');
	menu?.setAttribute('aria-expanded', 'false');
}));

const theme = $('#themeBtn');
theme?.addEventListener('click', () => {
	document.body.classList.toggle('dark-mode');
	const mode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
	localStorage.setItem('theme', mode);
	theme.setAttribute('aria-pressed', String(mode === 'dark'));
});
if (localStorage.getItem('theme') === 'dark') {
	document.body.classList.add('dark-mode');
	theme?.setAttribute('aria-pressed', 'true');
}

const form = $('.contact-form');
form?.addEventListener('submit', event => {
	event.preventDefault();
	const status = $('.form-status');
	const submitButton = form.querySelector('button[type="submit"]');
	if (!window.emailjs) {
		if (status) status.textContent = 'Email service is unavailable. Please try again shortly.';
		return;
	}

	if (status) status.textContent = 'Sending your message…';
	if (submitButton) {
		submitButton.disabled = true;
		submitButton.textContent = 'Sending…';
	}

	window.emailjs.sendForm('service_t65kmad', 'template_0f4scdf', form, {
		publicKey: '2hBPBxokUZGDw0QVC'
	}).then(() => {
		if (status) status.textContent = 'Thanks — your message has been sent successfully.';
		form.reset();
	}).catch(() => {
		if (status) status.textContent = 'Sorry, your message could not be sent. Please try again or email me directly.';
	}).finally(() => {
		if (submitButton) {
			submitButton.disabled = false;
			submitButton.textContent = 'Prepare message ↗';
		}
	});
});

const caseStudyPages = [
	{ href: 'inflation-purchasing-power.html', label: 'Inflation and Purchasing Power' },
	{ href: 'financial-performance-dashboard.html', label: 'Financial Performance Dashboard' },
	{ href: 'regression-study.html', label: 'Regression Study' },
	{ href: 'economic-data-explorer.html', label: 'Economic Data Explorer' }
];
$$('.case-study-grid .card').forEach((card, index) => {
	const caseStudy = caseStudyPages[index];
	if (!caseStudy) return;
	const openCaseStudy = () => {
		location.href = caseStudy.href;
	};
	card.classList.add('case-study-card');
	card.setAttribute('role', 'link');
	card.setAttribute('tabindex', '0');
	card.setAttribute('aria-label', `Open the ${caseStudy.label} case study`);
	card.addEventListener('click', openCaseStudy);
	card.addEventListener('keydown', event => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			openCaseStudy();
		}
	});
});

const progress = $('.progress span');
const updateProgress = () => {
	if (!progress) return;
	const height = document.documentElement.scrollHeight - innerHeight;
	progress.style.width = height > 0 ? `${scrollY / height * 100}%` : '0%';
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();
