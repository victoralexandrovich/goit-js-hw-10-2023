import axios from 'axios';

axios.defaults.baseURL = 'https://api.thecatapi.com/v1';

export function fetchBreeds() {
  return axios
    .get('/breeds', {
      headers: {
        'x-api-key': process.env.CAT_API_KEY,
      },
    })
    .then(response => response.data);
}

export function fetchCatByBreed(breedId) {
  return axios
    .get('/images/search', {
      params: {
        breed_ids: breedId,
      },
      headers: {
        'x-api-key': process.env.CAT_API_KEY,
      },
    })
    .then(response => response.data);
}
