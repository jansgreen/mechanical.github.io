document.addEventListener('DOMContentLoaded', function(){
	// year
	const yearEl = document.getElementById('year');
	if(yearEl) yearEl.textContent = new Date().getFullYear();

	// mobile nav toggle
	const navToggle = document.querySelector('.nav-toggle');
	const nav = document.querySelector('.nav');
	if(navToggle && nav){
		navToggle.addEventListener('click', ()=> nav.classList.toggle('open'));
	}

	// smooth scroll for internal links
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click', function(e){
			const target = document.querySelector(this.getAttribute('href'));
			if(target){
				e.preventDefault();
				target.scrollIntoView({behavior:'smooth', block:'start'});
				// close mobile nav if open
				if(nav && nav.classList.contains('open')) nav.classList.remove('open');
			}
		});
	});

	// form handling
	const form = document.getElementById('contactForm');
	const formMsg = document.getElementById('formMsg');

	function showError(fieldName, message){
		const el = document.querySelector('.error[data-for="'+fieldName+'"]');
		if(el) el.textContent = message;
	}
	function clearErrors(){
		document.querySelectorAll('.error').forEach(e=>e.textContent='');
	}

	if(form){
		form.addEventListener('submit', function(e){
			e.preventDefault();
			clearErrors();
			formMsg.textContent = '';

			const name = form.name.value.trim();
			const email = form.email.value.trim();
			const phone = form.phone.value.trim();
			const message = form.message.value.trim();

			let ok = true;
			if(!name){ showError('name','El nombre es requerido'); ok=false; }
			if(!email){ showError('email','El email es requerido'); ok=false; }
			else if(!/^\S+@\S+\.\S+$/.test(email)){ showError('email','Email no válido'); ok=false; }
			if(!message){ showError('message','Escribe un mensaje'); ok=false; }

			if(!ok){
				formMsg.textContent = 'Por favor corrige los errores y vuelve a intentar.';
				return;
			}

			// Simular envío
			const submitBtn = form.querySelector('.submit-btn');
			const oldText = submitBtn.textContent;
			submitBtn.disabled = true;
			submitBtn.textContent = 'Enviando...';

			setTimeout(()=>{
				submitBtn.disabled = false;
				submitBtn.textContent = oldText;
				form.reset();
				formMsg.textContent = 'Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.';
			}, 1000);
		});
	}
});
