// -----------------------------------------------------------------------------
// APP ENTRY — registers shared custom elements and wires up generic,
// declarative interactions. Imported as a module by every page:
//   <script type="module" src="../js/app.js"></script>
// -----------------------------------------------------------------------------
import './components/AppHeader.js';
import './components/AppBottomNav.js';
import { initInteractions } from './utils/interactions.js';

document.addEventListener('DOMContentLoaded', () => {
  initInteractions(document);
});
