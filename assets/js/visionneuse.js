const dialog = document.querySelector('.visionneuse');
const scene = dialog.querySelector('.visionneuse__scene');
const infos = dialog.querySelector('.visionneuse__infos');
const boutonPrec = dialog.querySelector('.visionneuse__prec');
const boutonSuiv = dialog.querySelector('.visionneuse__suiv');

let images = [];
let index = 0;
let ouvertDepuisLaPage = false;

const afficher = i => {
  index = (i + images.length) % images.length;
  images.forEach((image, n) => { image.hidden = n !== index; });
};

const ouvrir = travail => {
  const contenu = travail.querySelector('.travail__contenu').content.cloneNode(true);
  images = [...contenu.querySelectorAll('img')];
  scene.replaceChildren(...images);
  infos.replaceChildren(contenu.querySelector('.travail__infos'));
  boutonPrec.hidden = boutonSuiv.hidden = images.length < 2;
  afficher(0);
  if (!dialog.open) dialog.showModal();
};

const synchroniser = () => {
  const slug = location.hash.slice(1);
  const travail = slug && [...document.querySelectorAll('.travail')].find(t => t.dataset.slug === slug);
  if (travail) ouvrir(travail);
  else if (dialog.open) dialog.close();
};

const fermer = () => {
  if (ouvertDepuisLaPage) {
    history.back();
    return;
  }
  history.replaceState(null, '', location.pathname + location.search);
  dialog.close();
};

dialog.addEventListener('close', () => { ouvertDepuisLaPage = false; });

document.querySelectorAll('.travail__lien').forEach(lien => {
  lien.addEventListener('click', () => { ouvertDepuisLaPage = true; });
});

dialog.querySelector('.visionneuse__fermer').addEventListener('click', fermer);
boutonPrec.addEventListener('click', () => afficher(index - 1));
boutonSuiv.addEventListener('click', () => afficher(index + 1));

dialog.addEventListener('cancel', event => {
  event.preventDefault();
  fermer();
});

dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const cadre = dialog.getBoundingClientRect();
  const dedans = event.clientX >= cadre.left && event.clientX <= cadre.right
    && event.clientY >= cadre.top && event.clientY <= cadre.bottom;
  if (!dedans) fermer();
});

dialog.addEventListener('keydown', event => {
  if (images.length < 2) return;
  if (event.key === 'ArrowLeft') afficher(index - 1);
  if (event.key === 'ArrowRight') afficher(index + 1);
});

let departX = null;
scene.addEventListener('touchstart', event => { departX = event.touches[0].clientX; }, { passive: true });
scene.addEventListener('touchend', event => {
  if (departX === null || images.length < 2) return;
  const ecart = event.changedTouches[0].clientX - departX;
  if (Math.abs(ecart) >= 50) afficher(index + (ecart < 0 ? 1 : -1));
  departX = null;
});

window.addEventListener('hashchange', synchroniser);
synchroniser();
