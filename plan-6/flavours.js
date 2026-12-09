const feature = document.querySelector('.hero-section[data-flavour]');
const choices = [...feature.querySelectorAll('[data-flavour-choice]')];
const product = feature.querySelector('.hero-device');
const decoration = feature.querySelector('.hero-props');
const name = feature.querySelector('[data-current-flavour]');

for (const choice of choices) {
  choice.addEventListener('click', () => {
    feature.dataset.flavour = choice.dataset.flavourChoice;
    product.src = choice.querySelector('img').src;
    decoration.src = choice.dataset.props;
    name.textContent = choice.dataset.flavourName;

    for (const button of choices) {
      button.setAttribute('aria-pressed', String(button === choice));
    }
  });
}
