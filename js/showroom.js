const lampTrack = document.getElementById('featuredTrack');
const fixedLamps = [...document.querySelectorAll('.showroom-lamps .showroom-pendant')];
const pointerCanHover = matchMedia('(hover: hover)');
let pointerX = null;
let activeLamp;

function updateFixedLamp() {
  const hoveredCard = pointerCanHover.matches && pointerX !== null && lampTrack.querySelector('.featured-card:hover');
  const focusedCard = lampTrack.querySelector('.featured-card:has(:focus-visible)');
  const activeCard = hoveredCard || focusedCard;
  let nextLamp;
  if (activeCard) {
    const card = activeCard.getBoundingClientRect();
    const targetX = hoveredCard ? pointerX : card.left + card.width / 2;
    let closestDistance = Infinity;
    for (const lamp of fixedLamps) {
      const bounds = lamp.getBoundingClientRect();
      if (!bounds.width) continue;
      const distance = Math.abs(targetX - bounds.left - bounds.width / 2);
      if (distance >= closestDistance) continue;
      closestDistance = distance;
      nextLamp = lamp;
    }
  }
  if (activeLamp === nextLamp) return;
  activeLamp?.removeAttribute('data-lit');
  nextLamp?.setAttribute('data-lit', '');
  activeLamp = nextLamp;
}

if (lampTrack && fixedLamps.length) {
  lampTrack.addEventListener('pointermove', event => {
    pointerX = event.clientX;
    updateFixedLamp();
  });
  lampTrack.addEventListener('pointerleave', () => {
    pointerX = null;
    updateFixedLamp();
  });
  lampTrack.addEventListener('focusin', updateFixedLamp);
  lampTrack.addEventListener('focusout', () => requestAnimationFrame(updateFixedLamp));
  lampTrack.addEventListener('scroll', updateFixedLamp, { passive: true });
  window.addEventListener('resize', updateFixedLamp);
}
