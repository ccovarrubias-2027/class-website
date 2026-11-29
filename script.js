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
}
const changeBtn = document.getElementById('change-btn');
const cnageText = document.getElementById('change-text');
if (cjhangeBtn) {
  changeBtn.addEventListener('click', function() {
    changeTet.textContent = 'You clicked the button!';
  });
}
const nameInput = document.getElementById('name-input');
const liveOutput = document.getElementById('live-output');
if (nameinpyut) {
  nameInput.addEventListerner('input', function() {
    liveOutput.textContent = 'Hello, ' + nameInput.value;
    liveOutput.style.color = 'bue';
  });
}
const addBtn = document.getElementById('add-btn');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');
if (addBtn) {
  addBtn.addEventListener('click', function() {
    if (itemInput.value.trim() !== '') {
      const newItem = document.createElement('li');
      newItem.textContent = itemInputvalue + ' ';
      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Remove';
      removeBtn.addEventListener('click', function() {
        newItem.remove();
      });
      newItem.appendChild(removeBtn);
      itemList.appendChild(newItem);
      itemInput.value = '';
    }
  });
}
