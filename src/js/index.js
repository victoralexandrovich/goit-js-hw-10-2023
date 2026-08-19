import { fetchBreeds, fetchCatByBreed } from './cat-api';

const breedSelect = document.querySelector('.breed-select');
const loader = document.querySelector('.loader');
const error = document.querySelector('.error');
const catInfo = document.querySelector('.cat-info');

hideLoader();
hideError();
hideCatInfo();
hideSelect();

fetchBreeds()
  .then(breeds => {
    const optionsMarkup = breeds
      .map(({ id, name }) => `<option value="${id}">${name}</option>`)
      .join('');

    breedSelect.innerHTML = optionsMarkup;
    showSelect();
  })
  .catch(() => {
    showError();
  })
  .finally(() => {
    hideLoader();
  });

breedSelect.addEventListener('change', onBreedSelectChange);

function onBreedSelectChange(event) {
  const breedId = event.target.value;

  hideError();
  hideCatInfo();
  showLoader();

  fetchCatByBreed(breedId)
    .then(data => {
      renderCatInfo(data[0]);
      showCatInfo();
    })
    .catch(() => {
      showError();
    })
    .finally(() => {
      hideLoader();
    });
}

function renderCatInfo(cat) {
  const { url, breeds } = cat;
  const [breedInfo] = breeds;
  const { name, description, temperament } = breedInfo;

  catInfo.innerHTML = `
    <img src="${url}" alt="${name}" />
    <div class="cat-info__content">
      <h2 class="cat-info__title">${name}</h2>
      <p class="cat-info__description">${description}</p>
      <p class="cat-info__temperament"><span>Temperament:</span> ${temperament}</p>
    </div>
  `;
}

function showLoader() {
  loader.classList.remove('is-hidden');
}

function hideLoader() {
  loader.classList.add('is-hidden');
}

function showError() {
  error.classList.remove('is-hidden');
}

function hideError() {
  error.classList.add('is-hidden');
}

function showCatInfo() {
  catInfo.classList.add('is-shown');
}

function hideCatInfo() {
  catInfo.classList.remove('is-shown');
}

function showSelect() {
  breedSelect.classList.remove('is-hidden');
}

function hideSelect() {
  breedSelect.classList.add('is-hidden');
}
