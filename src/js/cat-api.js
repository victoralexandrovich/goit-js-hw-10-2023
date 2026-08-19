import axios from 'axios';

axios.defaults.baseURL = 'https://api.thecatapi.com/v1';
axios.defaults.headers.common['x-api-key'] = process.env.CAT_API_KEY;

export function fetchBreeds() {
  return axios.get('/breeds').then(response => response.data);
}

export function fetchCatByBreed(breedId) {
  return axios
    .get('/images/search', {
      params: {
        breed_ids: breedId,
      },
    })
    .then(response => response.data);
}
