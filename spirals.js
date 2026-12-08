function mountHeadlineSpirals(heading) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const words = [...heading.querySelectorAll('.spiral-word')].map((button, index) => ({
    button,
    label: button.querySelector('span'),
    svg: button.querySelector('svg'),
    paths: button.querySelectorAll('path'),
    tip: button.querySelector('circle'),
    index,
    reveal: 0,
    elapsed: 0,
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    hovered: false,
    pinned: false
  }));

  let frame = 0;
  let lastTime = 0;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  for (const word of words) {
    const { button } = word;
    function point(event) {
      if (event.pointerType === 'touch') return;
      const box = button.getBoundingClientRect();
      word.hovered = true;
      word.targetX = (event.clientX - box.left) / box.width - .5;
      word.targetY = (event.clientY - box.top) / box.height - .5;
      schedule();
    }
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('pointerenter', point);
    button.addEventListener('pointermove', point);
    button.addEventListener('pointerleave', () => {
      word.hovered = false;
      schedule();
    });
    button.addEventListener('click', () => {
      const pinned = !word.pinned;
      for (const other of words) other.pinned = false;
      word.pinned = pinned;
      if (!word.hovered) word.targetX = word.targetY = 0;
      schedule();
    });
    button.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      word.pinned = word.hovered = false;
      schedule();
    });
    button.addEventListener('blur', () => {
      if (word.hovered) return;
      word.pinned = false;
      schedule();
    });
  }

  function draw(word) {
    const { button, label, svg, index, reveal, elapsed } = word;
    const width = button.clientWidth;
    const height = button.clientHeight;
    const reverse = index === 1;
    const direction = reverse ? -1 : 1;
    const gutter = label.offsetLeft;
    const available = Math.max(0, width - label.offsetWidth - gutter - 4);
    const slide = reverse ? available * reveal : 0;
    if (reverse) label.style.transform = `translateX(${slide}px)`;

    const ink = reverse ? Math.max(0, (reveal - .28) / .72) : reveal;
    svg.style.visibility = ink ? 'visible' : 'hidden';
    if (!ink) return;

    // Mirror the whole path for REPEAT, including its starting point at the R.
    const anchorX = reverse ? gutter + slide + 3 : gutter + label.offsetWidth - 7;
    const anchorY = height * .56;
    const room = Math.max(1, reverse ? anchorX : width - anchorX);
    const open = motion.matches ? 1 : 1 - Math.exp(-elapsed * .58);
    const cx = anchorX + direction * room * .52
      + Math.sin(elapsed * 1.12) * room * .045 + word.x * room * .16;
    const cy = height * (.5 + Math.sin(elapsed * .89) * .09 + word.y * .12);
    const rx = room * (.25 + .15 * open);
    const ry = height * (.24 + .16 * open);
    const phase = elapsed * [1.72, 1.32, 1.51][index];
    const arc = Math.PI * 2 * [2.1, 1.3, 1.65][index] * (.8 + .2 * open);
    const lead = Math.min(1, ink / .18);
    const drawn = Math.max(0, (ink - .18) / .82);

    let tipX = anchorX + (cx - anchorX) * lead;
    let tipY = anchorY + (cy - anchorY) * lead;
    const middle = (anchorX + tipX) / 2;
    let path = `M${anchorX},${anchorY} C${middle},${anchorY} ${middle},${tipY} ${tipX},${tipY}`;

    for (let i = 1; i <= Math.ceil(drawn * 144); i++) {
      const step = Math.min(i / 144, drawn);
      const angle = phase + arc * step;
      const ripple = 1 + .07 * Math.sin(step * Math.PI * 3 - elapsed * 2);
      const petal = index === 2 ? .8 + .2 * Math.cos(angle * 5 - elapsed * .55) : 1;
      const radius = step * ripple * petal;
      tipX = cx + direction * (reverse ? Math.sin(angle) : Math.cos(angle)) * rx * radius;
      tipY = cy + Math.sin(angle * (reverse ? 2 : 1)) * ry * radius;
      path += ` L${tipX.toFixed(1)},${tipY.toFixed(1)}`;
    }

    for (const line of word.paths) line.setAttribute('d', path);
    word.tip.setAttribute('cx', tipX);
    word.tip.setAttribute('cy', tipY);
  }

  function update(time) {
    frame = 0;
    if (!heading.isConnected) return;
    const dt = lastTime ? Math.min(.05, (time - lastTime) / 1000) : .016;
    lastTime = time;
    const reduced = motion.matches;
    let moving = false;

    for (const word of words) {
      const active = word.hovered || word.pinned;
      const target = Number(active);
      const ease = reduced ? 1 : 1 - Math.exp(-dt * (active ? 6 : 8));
      word.button.setAttribute('aria-pressed', String(word.pinned));
      word.button.toggleAttribute('data-active', active);
      word.reveal += (target - word.reveal) * ease;
      if (Math.abs(target - word.reveal) < .002) word.reveal = target;
      if (!word.reveal || reduced) word.elapsed = 0;
      else word.elapsed += dt * (active ? 1 : word.reveal);
      word.x += ((active && !reduced ? word.targetX : 0) - word.x) * ease;
      word.y += ((active && !reduced ? word.targetY : 0) - word.y) * ease;
      draw(word);
      moving ||= !reduced && (active || word.reveal > 0);
    }

    if (moving) schedule();
    else lastTime = 0;
  }
}
