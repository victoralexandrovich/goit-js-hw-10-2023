## GoIT JS Homework 10 - Async API Requests & Cat Breed Finder (JS)
JavaScript homework assignment for the GoIT course (Module 10). Topic: asynchronous HTTP requests, working with public REST APIs (`The Cat API`), `axios`, error handling, and UI loading states.
**What was done:**
- Set up the project using `parcel-project-template` and replaced the `src` folder with the task files
- Integrated `axios` for HTTP communication, configuring the global base URL and setting up `x-api-key` headers for authenticated requests
- **Breed Collection:** Implemented the `fetchBreeds()` function to fetch cat breeds from the API and dynamically populate the `breed-select` dropdown element
- **Cat Information:** Implemented the `fetchCatByBreed(breedId)` function to retrieve detailed information and photos for a selected cat breed
- **Loading & Error States:** Designed smooth UI state management showing a loading indicator (`loader`) during active HTTP requests and handling network errors gracefully using an error message component (`error`)
- Code formatted with Prettier
- Repository updated on GitHub following Git best practices, live page deployed via GitHub Pages

============================================================================

## Домашнє завдання 10 GoIT JS — Асинхронні запити до API та пошук котів (JS)
Практичне завдання з курсу JavaScript від GoIT (Модуль 10). Тема: асинхронні HTTP-запити, робота з публічним REST API (`The Cat API`), бібліотекою `axios`, обробка помилок та стани завантаження інтерфейсу.
**Що зроблено:**
- Налаштовано проєкт на основі `parcel-project-template` з повною заміною папки `src` на файли завдання
- Інтегровано бібліотеку `axios` для виконання HTTP-запитів, налаштовано базову URL-адресу та глобальний заголовок `x-api-key` для безпечної передачі ключа доступу
- **Колекція порід:** Створено функцію `fetchBreeds()`, яка отримує масив порід котів з API та динамічно заповнює випадаючий список `breed-select`
- **Інформація про кота:** Створено функцію `fetchCatByBreed(breedId)`, яка завантажує світлину та детальний опис (назву, темперамент, опис) обраної породи кота
- **Стани завантаження та помилки:** Реалізовано показування/приховування індикатора завантаження (`loader`) під час виконання запитів та обробку мережевих помилок із виведенням повідомлення (`error`)
- Код відформатовано за допомогою Prettier
- Зміни зафіксовані в репозиторії GitHub згідно з правилами використання Git, робоча сторінка розгорнута через GitHub Pages
