import './style.css';
import { router } from './router.js';

window.router = router;

function getActiveRoute() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const cleanPath = hash === 'home' || hash === '' ? '/' : `/${hash}`;
    history.replaceState(null, '', cleanPath);
  }
  const current = path || hash;
  if (current === 'video' || current === 'video_design') return 'video';
  if (current === 'web' || current === 'web_dev') return 'web';
  return 'home';
}

window.addEventListener('resize', []);
window.addEventListener('input', []);
window.addEventListener('popstate', () => router.navigate(getActiveRoute()));
document.addEventListener('DOMContentLoaded', () => router.navigate(getActiveRoute()));