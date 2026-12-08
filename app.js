const careerMarkup = `
  <section class="career" id="experience"><div class="eyebrow">Experience</div><h2>Places &amp; collaborations.</h2><div class="timeline">
    <article><div><h3>Graphic Designer — Digitain</h3><p>TOTO marketing · Gaming campaign design</p></div></article>
    <article><div><h3>Retention Hub &amp; IGTRM</h3><p>Creative concepts and formats for social media, presentations and international expos.</p></div></article>
    <article><div><h3>Asoghik Printing House</h3><p>Print &amp; graphic design</p></div></article>
    <article><div><h3>Artgroup Construction and Engineering</h3><p>Junior Architect</p></div></article>
    <article><div><h3>Emerging Talents Milan</h3><p>Visual communication and event projects including Versace and Armenia–Italy.</p></div></article>
  </div></section>
  <section class="career" id="education"><div class="eyebrow">Education</div><h2>Design foundations.</h2><div class="timeline">
    <article><div><h3>Master’s degree in Visual Design and Marketing</h3><p>Raffles Milano, Design Institute</p></div><span>2021–2022</span></article>
    <article><div><h3>Bachelor’s degree in Product Design</h3><p>Raffles Milano, Design Institute</p></div><span>2018–2021</span></article>
  </div></section>`;

let tree;
const content = document.querySelector('#content');
const imageUrl = name => name.startsWith('http') ? name : `assets/${name}`;
const shapes = [
  `<svg viewBox="-24 -24 348 348" fill="none"><g stroke="currentColor" stroke-width="1.4">${Array.from({length:16},(_,i)=>`<rect x="${50+i*3.3}" y="${49+i*3.4}" width="150" height="150" rx="${i*2}" transform="rotate(-25 150 150)"/>`).join('')}</g></svg>`,
  `<svg viewBox="-24 -24 348 348" fill="none"><g stroke="currentColor">${Array.from({length:20},(_,i)=>`<ellipse cx="150" cy="${55+i*9}" rx="${40+Math.sin(i*.18)*64}" ry="28"/>`).join('')}</g></svg>`,
  `<svg viewBox="-24 -24 348 348" fill="none"><g stroke="currentColor">${Array.from({length:22},(_,i)=>`<path d="M 30 ${80+i*5} C 80 ${-30+i*6},200 ${330-i*6},270 ${80+i*5}"/>`).join('')}</g></svg>`
];

const lineSymbol = (draw, count = 15, stroke = 1.35) =>
  `<svg viewBox="-24 -24 348 348" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="${stroke}">${Array.from({length: count}, (_, i) => draw(i)).join('')}</g></svg>`;

const categorySymbols = {
  gaming: lineSymbol(i => `<rect x="${43+i*6}" y="${66+i*4}" width="${214-i*12}" height="${168-i*8}" rx="14"/>`, 16),
  industrial: shapes[1],
  visual: lineSymbol(i => {
    const points = Array.from({length: 12}, (_, j) => {
      const angle = j * Math.PI / 6 + i * .055;
      const radius = (25 + i * 6) * (j % 2 ? .69 : 1);
      return `${150 + radius * Math.cos(angle)},${150 + radius * Math.sin(angle)}`;
    });
    return `<polygon points="${points.join(' ')}"/>`;
  }),
  'gaming/slots': shapes[0],
  'gaming/action': `<svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-linejoin="round"><g stroke-width="2.4">${Array.from({length:8},(_,i)=>`<path transform="translate(0 ${i*2})" opacity="${1-i*.1}" d="M90 85 Q70 84 59 112 L34 190 Q25 224 55 213 L97 177 H203 L245 213 Q275 224 266 190 L241 112 Q230 84 210 85 Z"/>`).join('')}<path stroke-width="5" d="M83 127h32m-16-16v32"/><g class="pad-buttons" fill="currentColor"><circle cx="197" cy="128" r="6"/><circle cx="216" cy="111" r="6"/></g></g></svg>`,
  'gaming/visuals': lineSymbol(i => {
    const points = Array.from({length: 121}, (_, j) => {
      const t = j * Math.PI / 60;
      const radius = 79 + 24 * Math.cos(3 * t + i * .24);
      return `${150 + radius * Math.cos(t)} ${150 + radius * Math.sin(t) * (.36 + i * .045)}`;
    });
    return `<polygon points="${points.join(' ')}" transform="rotate(${i * 5 - 35} 150 150)"/>`;
  }, 15, 1.85),
  'visual/exhibition': lineSymbol(i => `<path d="M${39+i*7} 254 V${152-i*7} A${111-i*7} ${111-i*7} 0 0 1 ${261-i*7} ${152-i*7} V254"/>`, 14),
  'visual/design': lineSymbol(i => {
    const points = Array.from({length: 100}, (_, j) => {
      const angle = j * Math.PI / 50;
      const radius = (34 + i * 5.5) * (1 + .23 * Math.cos(angle * 5 + i * .19));
      return `${150 + radius * Math.cos(angle)},${150 + radius * Math.sin(angle)}`;
    });
    return `<polygon points="${points.join(' ')}"/>`;
  }),
  'visual/web': `<svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
    <g stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
      <path opacity=".36" d="M81 70h151v151H81z M91 80h151v151H91z M101 90h151v151H101z"/>
      <path d="M57 53h151v151H57z M57 77h151 M68 65h4m5 0h4m5 0h4"/>
      <path d="M69 89h127v49H69z M69 149h37v40H69z M114 149h37v40h-37z M159 149h37v40h-37z"/>
      <path opacity=".58" d="m69 129 30-25 21 16 25-18 51 28 M77 174h21m-21 6h15m30-6h21m-21 6h15m30-6h21m-21 6h15"/>
    </g>
  </svg>`
};

const collectionCaptions = {
  gaming: 'Playable slots & campaign design',
  industrial: 'Product, lighting & furniture design',
  visual: 'Exhibitions, graphics & digital design',
  'gaming/slots': 'Three playable slot games',
  'gaming/action': 'Racing and platform adventures',
  'gaming/visuals': 'Gaming campaigns & event graphics',
  'visual/exhibition': 'Exhibition photography from Milan',
  'visual/design': 'Posters, branding & visual campaigns',
  'visual/web': 'Web concepts & interactive projects'
};

const headlineWord = (word, category) => `
  <button class="spiral-word ${category}" type="button">
    <span>${word}</span>
    <svg aria-hidden="true"><path class="spiral-glow"/><path class="spiral-line"/><circle r="2.5"/></svg>
  </button>`;
const backLink = path => `<a class="back-link" href="#${path.slice(0, -1).join('/')}">← Back</a>`;


const escapeText = value => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

function renderVideoGroup(title, videos) {
  return `<section class="project-media-group">
    <h2>${title}</h2>
    <div class="project-video-grid">${videos.map(video => {
      const label = escapeText(video.title);
      return `<article class="project-video">
        <div class="project-video-preview">
          <button type="button" data-video-id="${video.id}" data-video-start="${video.start}"
            data-video-title="${label}" aria-label="Play ${label}">
            <img src="${imageUrl(video.cover)}" loading="lazy" alt="">
            <span aria-hidden="true">▶</span>
          </button>
        </div>
        <a href="${escapeText(video.url)}" target="_blank" rel="noreferrer">
          ${label}<small>Watch on YouTube ↗</small>
        </a>
      </article>`;
    }).join('')}</div>
  </section>`;
}

function renderProjectMedia(node) {
  const { links, shorts, films, posts } = node.media;
  return `<div class="project-media">
    <div class="project-social-links" aria-label="Channel profiles">
      ${links.map(link => `<a class="external" href="${link.url}" target="_blank" rel="noreferrer">${link.title} ↗</a>`).join('')}
    </div>
    <img class="project-channel-banner" src="${imageUrl(node.banner || node.cover)}" alt="Black and white artwork of historical figures gathered around a table">
    ${renderVideoGroup('YouTube Shorts', shorts)}
    ${renderVideoGroup('Longer videos', films)}
    <section class="project-media-group">
      <h2>Instagram</h2>
      <div class="project-instagram-grid">${posts.map((post, i) =>
        `<a href="${post.url}" target="_blank" rel="noreferrer" aria-label="Open Instagram post ${i + 1}">
          <img src="${imageUrl(post.cover)}" loading="lazy" alt="">
          <span aria-hidden="true">↗</span>
        </a>`
      ).join('')}</div>
    </section>
  </div>`;
}

content.addEventListener('click', event => {
  const button = event.target.closest('[data-video-id]');
  if (!button) return;
  const { videoId, videoStart, videoTitle } = button.dataset;
  const params = new URLSearchParams({ autoplay: '1', playsinline: '1' });
  if (Number(videoStart)) params.set('start', videoStart);
  const player = document.createElement('iframe');
  player.src = `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
  player.title = videoTitle;
  player.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  button.replaceWith(player);
  player.focus();
});

function renderAbout() {
  content.innerHTML = `${backLink(['about'])}<section class="about"><div class="eyebrow">About the designer</div><h1>Armen<br>Hovhannisyan.</h1><p>I’m a multidisciplinary designer based in Yerevan. My practice moves between CAD models, interactive prototypes and communication design. I studied product and visual design at Raffles Milano in Milan, Italy’s design capital.</p><p>I’ve worked with international brands and organizations including Versace, Puma Yerevan, and the UN and EU offices in Armenia. My work has been shown in Milan and at ICE London, ICE Barcelona, SBC Summit Lisbon, and SBC Summit São Paulo.</p><p>For Retention Hub and IGTRM, I developed concepts and formats for social campaigns, presentations and exhibitions. At Digitain, I created graphics for TOTO gaming campaigns. I like integrating AI into my workflow to work faster and explore more ideas. My toolkit includes Photoshop, Illustrator, Figma, Adobe After Effects, and Premiere Pro.</p><div class="skills">${['Graphic design','Product design','3D & motion','SMM','Event graphics','UI / UX'].map(s=>`<span>${s}</span>`).join('')}</div><a class="external" href="https://www.behance.net/hovanisssyan_design" target="_blank" rel="noreferrer">Connect on Behance ↗</a></section>${careerMarkup}`;
}

function render() {
  if (!tree) return;
  const path = location.hash.slice(1).split('/').filter(Boolean);
  if (path[0] === 'gaming' && path[1] === 'city-of-ash') {
    location.replace('#gaming/action/city-of-ash');
    return;
  }
  document.body.dataset.category = Object.hasOwn(tree, path[0]) ? path[0] : '';
  if (path[0] === 'contacts') {
    content.innerHTML = `${backLink(path)}<section class="about contacts">
      <div class="eyebrow">Get in touch</div>
      <h1>Contacts.</h1>
      <address>
        <div><span>Email</span><a href="mailto:hovanissian.design@gmail.com">hovanissian.design@gmail.com</a></div>
        <div><span>Phone</span><a href="tel:+37477344713">+374 77 344 713</a></div>
        <div><span>Address</span><p>Arzumanyan 16/3<br>Yerevan 0099, Armenia</p></div>
      </address>
    </section>`;
    window.scrollTo(0, 0);
    return;
  }
  if (path[0] === 'about') {
    renderAbout();
    window.scrollTo(0, 0);
    return;
  }

  let node = { children: tree };
  let crumb = '<a href="#">Index</a>';
  let found = true;
  path.forEach((key, i) => {
    if (!node.children?.[key]) { found = false; return; }
    node = node.children[key];
    crumb += `<span> / </span><a href="#${path.slice(0, i + 1).join('/')}">${node.name}</a>`;
  });
  if (!found) { location.hash = ''; return; }

  const home = path.length === 0;
  let html = home
    ? `<section class="hero"><div class="eyebrow">Independent perspectives / connected disciplines</div><h1 class="spiral-headline" aria-label="Design Repeat Evolve">${headlineWord('DESIGN', 'gaming')}${headlineWord('REPEAT', 'visual')}${headlineWord('EVOLVE', 'industrial')}</h1><div class="intro"><p>I’m Armen Hovhannisyan, a creative designer and prototyper based in Yerevan. I design playable worlds, physical objects and visual campaigns.</p><span class="index">SELECTED PROJECTS &nbsp; ↓</span></div></section>`
    : `<div class="crumb">${backLink(path)}${crumb}</div><section class="page-head"><div class="eyebrow">${node.children ? 'Explore the collection' : 'Selected project'}</div><h1>${node.name}</h1><p>${node.desc || ''}</p></section>`;

  if (home) {
    const features = [
      ['gaming/action/rustline','Rustline GP','Playable racing prototype','rustline-gp-netlify/menu.webp'],
      ['visual/design/wwcf','WWCF History Channel','History videos and social storytelling','assets/wwcf-cover.jpg'],
      ['gaming/visuals','Gaming Visuals','Campaign artwork, presentations and expo visuals','assets/toto-campaign-15.png.webp']
    ];
    html += '<section class="selected"><h2>Selected projects</h2><div>' + features.map(([route,title,detail,src]) =>
      `<a href="#${route}"><img src="${src}" alt="" loading="lazy"><h3>${title}</h3><p>${detail}</p></a>`
    ).join('') + '</div></section><h2>Collections</h2>';
  }
  if (node.children) {
    html += '<div class="branches">' + Object.entries(node.children).map(([key, project], i) => {
      const image = project.cover || project.images?.[0];
      const route = [...path, key].join('/');
      const symbol = categorySymbols[project.cardSymbol || route];
      const visual = symbol
        ? `<div class="art ${home ? '' : 'project-art'}">${symbol}</div>`
        : image
            ? `<img src="${imageUrl(image)}" alt="${project.name}" loading="lazy">`
            : `<div class="art project-art">${shapes[i % shapes.length]}</div>`;
      const caption = collectionCaptions[route] || project.desc;
      return `<a class="branch ${home ? key : 'project'}" href="#${[...path, key].join('/')}"><span class="number">0${i + 1} / ${project.children ? 'COLLECTION' : 'PROJECT'}</span>${visual}<div class="branch-copy"><h2>${project.name}</h2><div class="caption">${caption}</div></div><span class="arrow">↗</span></a>`;
    }).join('') + '</div>';
  } else if (node.media) {
    html += renderProjectMedia(node);
  } else {
    if (node.url) {
      const action = node.url.includes('netlify') ? 'Open live project' : 'Open exact Behance project';
      html += `<a class="external" href="${node.url}" target="_blank" rel="noreferrer">${action} ↗</a>`;
    }
    if (node.prototype) {
      html += `<section class="project-prototype">
        <div class="project-prototype-head">
          <h2>Interactive prototype</h2>
          <a class="external" href="${escapeText(node.prototype.url)}" target="_blank" rel="noreferrer">Open in Figma ↗</a>
        </div>
        <iframe title="${escapeText(node.name)} interactive Figma prototype"
          src="${escapeText(node.prototype.embed)}" loading="lazy" allowfullscreen
          sandbox="allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>
      </section>`;
    }
    if (node.url?.includes('netlify')) {
      html += `<iframe class="live-preview" title="${node.name} live preview" src="${node.embed || node.url}" loading="lazy" allowfullscreen></iframe>`;
    } else if (!node.images?.length && !node.url) {
      html += '<p class="note">Project images will appear here when added.</p>';
    }
    html += `<div class="gallery${node.fullArtwork ? ' project-artwork' : ''}">` + (node.images || []).map((name, i) => `<button data-image="${imageUrl(name)}" aria-label="Expand ${node.name} image ${i + 1}"><img src="${imageUrl(name)}" loading="lazy" alt="${node.name} — image ${i + 1}"></button>`).join('') + '</div>';
  }

  content.innerHTML = html + (home ? careerMarkup : '');
  if (home) mountHeadlineSpirals(content.querySelector('.spiral-headline'));
  content.querySelectorAll('.branch .art svg').forEach(svg => {
    const bounds = svg.querySelector('g').getBBox();
    const side = Math.max(bounds.width, bounds.height) * (home ? 1.18 : 1.04);
    if (!side) return;
    svg.setAttribute('viewBox', `${bounds.x + (bounds.width - side) / 2} ${bounds.y + (bounds.height - side) / 2} ${side} ${side}`);
  });
  document.querySelectorAll('[data-image]').forEach(button => button.onclick = () => {
    document.querySelector('dialog img').src = button.dataset.image;
    document.querySelector('dialog').showModal();
  });
  window.scrollTo(0, 0);
}

fetch('projects.json').then(response => response.json()).then(data => { tree = data; render(); });
window.addEventListener('hashchange', render);

const theme = document.querySelector('#theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.querySelector('span').textContent = dark ? 'Light mode' : 'Dark mode';
  theme.setAttribute('aria-pressed', String(dark));
  try { localStorage.setItem('portfolio-theme-v3', dark ? 'dark' : 'light'); } catch {}
}
setTheme(document.documentElement.classList.contains('dark'));
theme.onclick = () => setTheme(!document.documentElement.classList.contains('dark'));
document.querySelector('dialog button').onclick = () => document.querySelector('dialog').close();
