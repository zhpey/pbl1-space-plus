import { renderLife, setupLife } from './life.js';
import { renderFiction, setupFiction } from './fiction.js';
import { renderLabs, setupLabs } from './labs.js';

const chapters = document.querySelector('#chapters');
chapters.innerHTML = renderLife() + renderFiction() + renderLabs();
setupLife(chapters);
setupFiction(chapters);
setupLabs(chapters);

const chapter = document.getElementById(location.hash.slice(1));
if (chapter?.closest('#chapters')) chapter.scrollIntoView();
