document.addEventListener('DOMContentLoaded', function(){
	// year
	const yearEl = document.getElementById('year');
	if(yearEl) yearEl.textContent = new Date().getFullYear();

	// smooth scroll for internal links (compatible con Bootstrap collapse)
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click', function(e){
			const href = this.getAttribute('href');
			if(!href || href === '#') return;
			const target = document.querySelector(href);
			if(target){
				e.preventDefault();
				target.scrollIntoView({behavior:'smooth', block:'start'});
				// close any open bootstrap collapse (navbar)
				const bsCollapse = document.querySelector('.navbar-collapse.show');
				if(bsCollapse){
					const collapseInstance = bootstrap.Collapse.getInstance(bsCollapse);
					if(collapseInstance) collapseInstance.hide();
				}
			}
		});
	});

	// form handling with Bootstrap validation classes
	const form = document.getElementById('contactForm');
	const formMsg = document.getElementById('formMsg');

	function setFieldError(fieldEl, message){
		if(!fieldEl) return;
		fieldEl.classList.add('is-invalid');
		fieldEl.classList.remove('is-valid');
		const feedback = document.querySelector('.invalid-feedback[data-for="'+fieldEl.id+'"]');
		if(feedback) feedback.textContent = message;
	}
	function clearFieldState(fieldEl){
		if(!fieldEl) return;
		fieldEl.classList.remove('is-invalid','is-valid');
		const feedback = document.querySelector('.invalid-feedback[data-for="'+fieldEl.id+'"]');
		if(feedback) feedback.textContent = '';
	}

	if(form){
		form.addEventListener('submit', function(e){
			e.preventDefault();
			formMsg.textContent = '';
			// limpiar estados
			Array.from(form.elements).forEach(el=>{
				if(el.tagName && (el.tagName.toLowerCase()==='input' || el.tagName.toLowerCase()==='textarea')) clearFieldState(el);
			});

			const name = form.name.value.trim();
			const email = form.email.value.trim();
			const phone = form.phone.value.trim();
			const message = form.message.value.trim();

			let ok = true;
			if(!name){ setFieldError(form.name,'El nombre es requerido'); ok=false; } else form.name.classList.add('is-valid');
			if(!email){ setFieldError(form.email,'El email es requerido'); ok=false; }
			else if(!/^\S+@\S+\.\S+$/.test(email)){ setFieldError(form.email,'Email no válido'); ok=false; } else form.email.classList.add('is-valid');
			if(!message){ setFieldError(form.message,'Escribe un mensaje'); ok=false; } else form.message.classList.add('is-valid');

			if(!ok){
				formMsg.textContent = 'Por favor corrige los errores y vuelve a intentar.';
				formMsg.classList.remove('text-success');
				formMsg.classList.add('text-danger');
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
				Array.from(form.elements).forEach(el=>{
					if(el.tagName && (el.tagName.toLowerCase()==='input' || el.tagName.toLowerCase()==='textarea')) clearFieldState(el);
				});
				formMsg.textContent = 'Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.';
				formMsg.classList.remove('text-danger');
				formMsg.classList.add('text-success');
			}, 1100);
		});
	}
});
