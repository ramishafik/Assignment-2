// simple client-side behaviors
document.addEventListener('DOMContentLoaded', function() {
const contactForm = document.getElementById('contact-form');
if (contactForm) {
contactForm.addEventListener('submit', function(e){
// let server handle; this is just UX
const submitBtn = contactForm.querySelector('button[type=submit]');
submitBtn.disabled = true;
submitBtn.textContent = 'Sending...';
setTimeout(()=>{
submitBtn.disabled = false;
submitBtn.textContent = 'Send Message';
}, 1200);
});
}
});
