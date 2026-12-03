import { renderOrigins, setupOrigins } from './origins.js';
import { renderEarth, setupEarth } from './earth.js';
import { renderFuture, setupFuture } from './future.js';

const chapters = document.querySelector('#chapters');
chapters.innerHTML = renderOrigins() + renderEarth() + renderFuture();
setupOrigins(chapters);
setupEarth(chapters);
setupFuture(chapters);

const chapter = document.getElementById(location.hash.slice(1));
if (chapter?.closest('#chapters')) chapter.scrollIntoView();
