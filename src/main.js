import './styles/main.css';
import { HomeView, REFLECTION_PREP_MESSAGE } from './components/HomeView.js';

const appRoot = document.querySelector('#app');

if (appRoot) {
  appRoot.innerHTML = HomeView();

  const startButton = appRoot.querySelector('#start-reflection-btn');
  const statusContainer = appRoot.querySelector('#reflection-status');

  if (startButton && statusContainer) {
    startButton.addEventListener('click', () => {
      const isAlreadyVisible = statusContainer.classList.contains('is-visible');

      if (!isAlreadyVisible) {
        statusContainer.textContent = REFLECTION_PREP_MESSAGE;
        statusContainer.classList.add('is-visible');
        return;
      }

      statusContainer.classList.remove('is-reannounced');
      void statusContainer.offsetWidth;
      statusContainer.classList.add('is-reannounced');
    });
  }
}
