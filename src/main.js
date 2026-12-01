import { geographyAttribution, globalStory, stories, topics } from './stories.js';

const topicFilters = document.querySelector('#topic-filters');
const mapView = document.querySelector('#map-view');
const mapViewport = document.querySelector('#map-viewport');
const mapStage = document.querySelector('#map-stage');
const listView = document.querySelector('#list-view');
const mapMarkers = document.querySelector('#map-markers');
const locationList = document.querySelector('#location-list');
const storyPanel = document.querySelector('#story-panel');
const globalButton = document.querySelector('#global-button');
const viewControls = [...document.querySelectorAll('[data-view]')];
const mapControls = [...document.querySelectorAll('[data-map-control]')];
const mapInstruction = document.querySelector('#map-instruction');
const locationCount = document.querySelector('#location-count');
const atlasStatus = document.querySelector('#atlas-status');

const allTopics = { id: 'all', label: 'All topics' };
const filters = [allTopics, ...topics.filter(({ id }) => id !== 'climate')];
const topicLabels = new Map(topics.map(({ id, label }) => [id, label]));
const storyById = new Map([...stories, globalStory].map(story => [story.id, story]));
const closeIcon = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" stroke-linecap="round"/></svg>';
const arrowIcon = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const mapAspect = 1000 / 430;
const zoomIncrement = 1.4;
const maxZoom = 5;
const mobileViewport = window.matchMedia('(max-width: 720px)');

let activeTopic = 'all';
let selectedId;
let view = 'map';
let scale;
let mapInitialized = false;
let drag;

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function storyLabel(story) {
  return `${story.location} — ${topicLabels.get(story.topic) ?? story.topic}`;
}

function filteredStories() {
  return activeTopic === 'all' ? stories : stories.filter(story => story.topic === activeTopic);
}

function markerMarkup(story) {
  const x = (story.lon + 180) / 3.6;
  const y = (85 - story.lat) / 1.45;
  const position = x > 91 ? ' marker-at-east' : x < 9 ? ' marker-at-west' : '';
  return `
    <div class="marker-anchor${position}" style="--x: ${x}%; --y: ${y}%">
      <button class="map-marker" type="button" data-story="${escapeHTML(story.id)}"
        aria-label="${escapeHTML(storyLabel(story))}" aria-pressed="false" aria-controls="story-panel"></button>
      <span class="marker-core" aria-hidden="true"></span>
      <span class="marker-label" aria-hidden="true">${escapeHTML(story.location)}</span>
    </div>`;
}

function sizeMarkerTargets() {
  const buttons = [...mapMarkers.querySelectorAll('.map-marker')];
  const hitboxes = buttons.map(button => button.getBoundingClientRect());
  for (const [index, button] of buttons.entries()) {
    const { x, y, width } = hitboxes[index];
    const radius = width / 2;
    const nearest = Math.min(...hitboxes
      .filter((_, other) => index !== other)
      .map(box => Math.hypot(box.x - x, box.y - y)));
    // Keep each neighboring marker's center outside this button's hit area.
    button.style.setProperty('--hit-radius', nearest > radius ? '50%' : `${Math.max(0, nearest - 1)}px`);
  }
}

function currentMapCenter() {
  return {
    x: (mapViewport.scrollLeft + mapViewport.clientWidth / 2 - mapStage.offsetLeft) / mapStage.offsetWidth,
    y: (mapViewport.scrollTop + mapViewport.clientHeight / 2 - mapStage.offsetTop) / mapStage.offsetHeight,
  };
}

function fitWidth() {
  const { clientWidth, clientHeight } = mapViewport;
  return Math.min(clientWidth - 18, (clientHeight - 24) * mapAspect);
}

function defaultScale() {
  return mobileViewport.matches ? Math.min(maxZoom, Math.max(1, mapViewport.clientHeight * .86 * mapAspect / fitWidth())) : 1;
}

function renderMap(center = mapInitialized ? currentMapCenter() : { x: .52, y: .5 }) {
  if (!mapViewport.clientWidth || !mapViewport.clientHeight) return;
  const zoom = scale ?? defaultScale();
  mapStage.style.setProperty('--map-width', `${Math.round(fitWidth() * zoom)}px`);
  mapViewport.scrollLeft = mapStage.offsetLeft + mapStage.offsetWidth * center.x - mapViewport.clientWidth / 2;
  mapViewport.scrollTop = mapStage.offsetTop + mapStage.offsetHeight * center.y - mapViewport.clientHeight / 2;
  const canPan = mapViewport.scrollWidth > mapViewport.clientWidth || mapViewport.scrollHeight > mapViewport.clientHeight;
  mapViewport.toggleAttribute('data-pannable', canPan);
  for (const control of mapControls) {
    const action = control.dataset.mapControl;
    control.disabled = action === 'out' && zoom === 1 || action === 'in' && zoom === maxZoom;
  }
  mapInitialized = true;
  sizeMarkerTargets();
  renderInstruction();
}

function renderInstruction() {
  let message = 'Select a dot to read a story.';
  let hint = '';
  if (activeTopic === 'climate') message = 'Climate findings cover studies around the world.';
  else if (view === 'list') message = 'Select a location to read its story.';
  else if (mapViewport.hasAttribute('data-pannable')) hint = mobileViewport.matches ? 'Swipe to pan.' : 'Drag to pan.';
  mapInstruction.innerHTML = `<span class="legend-dot" aria-hidden="true"></span><span>${message} ${hint}</span>`;
}

function listMarkup(story) {
  return `
    <li>
      <button type="button" class="location-button" data-story="${escapeHTML(story.id)}"
        aria-label="${escapeHTML(storyLabel(story))}" aria-pressed="false" aria-controls="story-panel">
        <span class="list-indicator" aria-hidden="true"></span>
        <span>
          <strong>${escapeHTML(story.location)}</strong>
          <small>${escapeHTML(topicLabels.get(story.topic))}</small>
        </span>
        ${arrowIcon}
      </button>
    </li>`;
}

function renderLocations() {
  const currentStories = filteredStories();
  mapMarkers.innerHTML = currentStories.map(markerMarkup).join('');
  locationList.innerHTML = currentStories.length
    ? [...currentStories].sort((first, second) => first.location.localeCompare(second.location)).map(listMarkup).join('')
    : '<li class="list-empty">The climate findings are available in the global story.</li>';

  const count = currentStories.length;
  locationCount.textContent = `${count} ${count === 1 ? 'location' : 'locations'}`;
  renderView();
}

function renderView() {
  mapView.hidden = view !== 'map';
  listView.hidden = view !== 'list';
  for (const control of viewControls) {
    control.setAttribute('aria-pressed', String(control.dataset.view === view));
  }

  mapView.classList.toggle('climate-view', activeTopic === 'climate');
  if (view === 'map') renderMap();
  else renderInstruction();
}

function renderStory() {
  const story = storyById.get(selectedId);

  for (const button of document.querySelectorAll('[data-story]')) {
    button.setAttribute('aria-pressed', String(button.dataset.story === selectedId));
  }
  globalButton.setAttribute('aria-pressed', String(selectedId === globalStory.id));
  storyPanel.hidden = !story;
  if (!story) {
    storyPanel.replaceChildren();
    return;
  }

  const label = topicLabels.get(story.topic) ?? story.topic;
  const population = story.population && !/^slide\b/i.test(story.population)
    ? `<p class="story-scope">${escapeHTML(story.population)}</p>`
    : '';
  const interpretation = story.interpretation
    ? `<div class="story-interpretation"><h4>Why it matters</h4><p>${escapeHTML(story.interpretation)}</p></div>`
    : '';

  storyPanel.innerHTML = `
    <div class="story-content">
      <div class="story-top">
        <h3 id="story-heading">${escapeHTML(story.location)}</h3>
        <button class="close-story" type="button" aria-label="Close story">${closeIcon}</button>
      </div>
      <p class="story-region">${escapeHTML(story.region)} · ${escapeHTML(label)}</p>
      <div class="story-metric">
        <strong>${escapeHTML(story.metric)}</strong>
        <span>${escapeHTML(story.metricLabel)}</span>
      </div>
      <div class="story-finding">
        <h4>${escapeHTML(story.headline)}</h4>
        <p>${escapeHTML(story.context)}</p>
      </div>
      ${interpretation}
      <div class="story-detail">
        ${population}
        <a class="story-source-link" href="#source-${escapeHTML(story.id)}">View source ${arrowIcon}</a>
      </div>
    </div>`;
}

function sourceMarkup(story) {
  const slidesLabel = /^\d+$/.test(story.slides) ? 'Lecture slide' : 'Lecture slides';
  const label = topicLabels.get(story.topic) ?? story.topic;
  const study = story.sourceUrl
    ? `<a href="${escapeHTML(story.sourceUrl)}">${escapeHTML(story.source)}</a>`
    : escapeHTML(story.source);
  const note = story.sourceNote || (/^slide\b/i.test(story.population || '') ? story.population : '');
  return `
    <li class="source-entry" id="source-${escapeHTML(story.id)}" tabindex="-1">
      <h3>${escapeHTML(story.location)} <small>${escapeHTML(label)}</small></h3>
      <p>${slidesLabel} ${escapeHTML(story.slides)}${study ? ` · ${study}` : ''}</p>
      ${note ? `<p class="source-note">${escapeHTML(note)}</p>` : ''}
    </li>`;
}

function chooseStory(id, trigger, keyboard = false) {
  selectedId = id;
  const triggerBox = trigger?.getBoundingClientRect();
  if (id) {
    storyPanel.classList.toggle('story-on-left', id !== globalStory.id && triggerBox?.x + triggerBox?.width / 2 > window.innerWidth / 2);
  }
  renderStory();
  const story = storyById.get(id);
  atlasStatus.textContent = story ? `Showing ${storyLabel(story)}.` : 'Story closed.';
  if (story && keyboard) storyPanel.querySelector('.close-story').focus({ preventScroll: true });
}

function chooseTopic(id, trigger, keyboard = false) {
  activeTopic = id;
  for (const button of topicFilters.querySelectorAll('[data-topic]')) {
    button.setAttribute('aria-pressed', String(button.dataset.topic === activeTopic));
  }
  renderLocations();
  chooseStory(id === 'climate' ? globalStory.id : filteredStories().find(story => story.id === selectedId)?.id, trigger, keyboard);
  if (view === 'map' && id !== 'all' && id !== 'climate') {
    const viewport = mapViewport.getBoundingClientRect();
    const hasVisibleMarker = [...mapMarkers.querySelectorAll('.map-marker')].some(button => {
      const { x, y, width, height } = button.getBoundingClientRect();
      return x + width / 2 > viewport.left && x + width / 2 < viewport.right
        && y + height / 2 > viewport.top && y + height / 2 < viewport.bottom;
    });
    if (!hasVisibleMarker) {
      scale = 1;
      renderMap({ x: .5, y: .5 });
    }
  }
}

topicFilters.innerHTML = filters.map(({ id, label }) => `
  <button type="button" data-topic="${escapeHTML(id)}" aria-pressed="${id === activeTopic}" aria-controls="map-view list-view story-panel">
    ${escapeHTML(label)}
  </button>`).join('');

topicFilters.addEventListener('click', event => {
  const button = event.target.closest('[data-topic]');
  if (button) chooseTopic(button.dataset.topic);
});

globalButton.addEventListener('click', event => {
  chooseTopic('climate', globalButton, event.detail === 0);
});

for (const control of viewControls) {
  control.addEventListener('click', () => {
    view = control.dataset.view;
    renderView();
  });
}

for (const container of [mapMarkers, locationList]) {
  container.addEventListener('click', event => {
    const button = event.target.closest('[data-story]');
    if (button) chooseStory(button.dataset.story, button, event.detail === 0);
  });
}

function closeStory() {
  const previousId = selectedId;
  const activeView = view === 'map' ? mapMarkers : locationList;
  const selectionControl = [...activeView.querySelectorAll('[data-story]')].find(button => button.dataset.story === previousId);
  chooseStory(undefined);
  (selectionControl ?? globalButton).focus({ preventScroll: true });
}

storyPanel.addEventListener('click', event => {
  if (event.target.closest('.close-story')) closeStory();
  const link = event.target.closest('.story-source-link');
  if (!link) return;
  const source = document.getElementById(link.hash.slice(1));
  if (!source) return;
  event.preventDefault();
  document.querySelector('.source-archive').open = true;
  chooseStory(undefined);
  window.location.hash = link.hash;
  source.focus({ preventScroll: true });
});

document.querySelector('#explore').addEventListener('keydown', event => {
  if (event.key === 'Escape' && selectedId) closeStory();
});

for (const control of mapControls) {
  control.addEventListener('click', () => {
    const action = control.dataset.mapControl;
    const zoom = scale ?? defaultScale();
    if (action === 'fit') {
      scale = 1;
      renderMap({ x: .5, y: .5 });
      atlasStatus.textContent = 'Showing the whole world.';
      return;
    }

    scale = action === 'in' ? Math.min(maxZoom, zoom * zoomIncrement) : Math.max(1, zoom / zoomIncrement);
    renderMap();
    atlasStatus.textContent = `Map zoom ${Math.round(scale * 100)} percent.`;
  });
}

mapViewport.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('button')
    || !mapViewport.hasAttribute('data-pannable')) return;
  drag = { x: event.clientX + mapViewport.scrollLeft, y: event.clientY + mapViewport.scrollTop };
  mapViewport.setPointerCapture(event.pointerId);
});

mapViewport.addEventListener('pointermove', event => {
  if (!drag) return;
  mapViewport.classList.add('is-dragging');
  mapViewport.scrollLeft = drag.x - event.clientX;
  mapViewport.scrollTop = drag.y - event.clientY;
});

mapViewport.addEventListener('lostpointercapture', () => {
  drag = undefined;
  mapViewport.classList.remove('is-dragging');
});

document.querySelector('#map-attribution').textContent = geographyAttribution;
document.querySelector('#source-list').innerHTML = [...stories, globalStory].map(sourceMarkup).join('');
new ResizeObserver(() => renderMap()).observe(mapViewport);
renderLocations();
renderStory();
