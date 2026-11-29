const form = document.querySelector('#contact-form');
const formMessage = document.querySelcetor('#form-message');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const subject = document.querySelector('#subject').value.trim();
  const message = document.querySelector('#message').value.trim();
  If (name === '' || email === '' || subject === '' || message === '') {
    formMessage.textContent = 'Please fill in all fields.'; 
    formMessage.style.color = 'red';
  } else if (!email.includes('@')) {
    formMessage.textContent = 'Please enter a valid email address.';
    formMessage.style.color = 'red';
  } else {
    formMessage.textContent = 'Thanks, ' + name+ '! Your message was sent.';
    formMessage.style.color = 'green';
    form.resert();
  }
});
document.querySelector('#name').addEventListener('input', fuction() {
  formMessage.textContent = '';
});
