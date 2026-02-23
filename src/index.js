import { App } from './components/App';

document.addEventListener('DOMContentLoaded', function () {
    const app = new App();
    document.body.appendChild(app.$rootElement);
});