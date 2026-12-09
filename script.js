const form = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const subjectError = document.querySelector('#subject-error');
const messageError = document.querySelector('#message-error');
if (form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const subject = document.querySelector('#subject').value.trim();
    const message = document.querySelector('#message').value.trim();
    if (name === '' || email === '' || subject === '' || message === '') {
      formMessage.textContent = 'Please fill in all fields.';
      if (name === '') {
        nameError.textContent = 'Please enter your name.';
      } else {
        nameError.textContent = '';
      }
      if (email === '') {
        emailError.textContent = 'Please enter your email.';
      } else {
        emailError.textContent = '';
      }
      if (subject === '') {
        subjectError.textContent = 'Please enter a subject.';
      } else {
        subjectError.textContent = '';
      }
      if (message === '') {
        messageError.textContent = 'Please enter a message.';
      } else {
        messageError.textContent = '';
      }
      formMessage.style.color = 'red';
    } else if (!email.includes('@')) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.style.color = 'red';
      emailError.textContent = 'Please enter a valid email address.';
      nameError.textContent = '';
      subjectError.textContent = '';
      messageError.textContent = '';
    } else {
      formMessage.textContent = 'Thanks, ' + name + '! Your message was sent.';
      formMessage.style.color = 'green';
      nameError.textContent = '';
      emailError.textContent = '';
      subjectError.textContent = '';
      messageError.textContent = '';
      form.reset();
    }
  });
  document.querySelector('#name').addEventListener('input', function() {
    formMessage.textContent = '';
    nameError.textContent = '';
  });
  document.querySelector('#email').addEventListener('input', function() {
    formMessage.textContent = '';
    emailError.textContent = '';
  });
  document.querySelector('#subject').addEventListener('input', function() {
    formMessage.textContent = '';
    subjectError.textContent = '';
  });
  document.querySelector('#message').addEventListener('input', function() {
    formMessage.textContent = '';
    messageError.textContent = '';
  });
}
const changeBtn = document.getElementById('change-btn');
const pictureGallery = document.getElementById('picture-gallery');
if (changeBtn) {
  changeBtn.addEventListener('click', function() {
    if (pictureGallery.hidden) {
      pictureGallery.hidden = false;
      changeBtn.textContent = 'Show Less Pictures';
    } else {
      pictureGallery.hidden = true;
      changeBtn.textContent = 'Show More Pictures';
    }
  });
}
const apiResult = document.getElementById('api-result');
if (apiResult) {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then(function(response) {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(function(data) {
      const firstThree = data.slice(0, 3);
      apiResult.textContent = '';
    firstThree.forEach(function(post) {
      const title = document.createElement('h3');
      title.textContent = post.title;
      const body = document.createElement('p');
      body.textContent = post.body;
      apiResult.appendChild(title);
      apiResult.appendChild(body);
    });
    })
    .catch(function() {
    apiResult.textContent = 'Could not load data. Please try again later.';
    });
}