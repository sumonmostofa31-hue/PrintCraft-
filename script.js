const toggleButton = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
const year = document.getElementById('year');

const customForm = document.getElementById('custom-form');
const designImageInput = document.getElementById('design-image');
const designTextInput = document.getElementById('design-text');
const textColorInput = document.getElementById('text-color');
const shirtColorInput = document.getElementById('shirt-color');
const sizeInput = document.getElementById('size');
const quantityInput = document.getElementById('quantity');
const previewImage = document.getElementById('preview-image');
const previewText = document.getElementById('preview-text');
const previewSize = document.getElementById('preview-size');
const previewQuantity = document.getElementById('preview-quantity');
const shirtBody = document.getElementById('shirt-body');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (toggleButton && nav) {
  toggleButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggleButton.setAttribute('aria-expanded', 'false');
    });
  });
}

function updatePreview() {
  const text = designTextInput.value.trim() || 'Your Design';
  previewText.textContent = text;
  previewText.style.color = textColorInput.value;
  previewSize.textContent = sizeInput.value;
  previewQuantity.textContent = quantityInput.value;
  shirtBody.style.background = shirtColorInput.value;
}

designTextInput.addEventListener('input', updatePreview);
textColorInput.addEventListener('input', updatePreview);
shirtColorInput.addEventListener('change', updatePreview);
sizeInput.addEventListener('change', updatePreview);
quantityInput.addEventListener('input', updatePreview);

designImageInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    previewImage.src = reader.result;
    previewImage.style.display = 'block';
  };
  reader.readAsDataURL(file);
});

if (customForm) {
  customForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you! We will contact you with a quote for your custom apparel order.');
  });
}

updatePreview();
