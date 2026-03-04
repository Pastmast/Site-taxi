(function () {
	const nav = document.querySelector('.header__nav');
	const burger = document.querySelector('.header__burger');
	const navLinks = document.querySelectorAll('.header__link');

	if (nav && burger) {
		burger.addEventListener('click', () => {
			const expanded = burger.getAttribute('aria-expanded') === 'true';
			burger.setAttribute('aria-expanded', String(!expanded));
			nav.classList.toggle('is-open', !expanded);
		});

		navLinks.forEach((link) => {
			link.addEventListener('click', () => {
				burger.setAttribute('aria-expanded', 'false');
				nav.classList.remove('is-open');
			});
		});
	}

	const yearNode = document.getElementById('year');
	if (yearNode) {
		yearNode.textContent = String(new Date().getFullYear());
	}

	const revealItems = document.querySelectorAll('.reveal');
	if ('IntersectionObserver' in window && revealItems.length) {
		const observer = new IntersectionObserver(
			(entries, obs) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						obs.unobserve(entry.target);
					}
				});
			},
			{
				threshold: 0.12,
				rootMargin: '0px 0px -6% 0px',
			},
		);

		revealItems.forEach((item) => observer.observe(item));
	} else {
		revealItems.forEach((item) => item.classList.add('is-visible'));
	}
})();
