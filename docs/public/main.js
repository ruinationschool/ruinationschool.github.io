// DocFX fills #toc asynchronously, so decorate draft system links as they appear.
function addDraftIcons() {
  const toc = document.getElementById('toc');
  if (!toc) return;
  const decorate = () => {
    toc.querySelectorAll('a[href]:not(.draft-icon-checked)').forEach(link => {
      link.classList.add('draft-icon-checked');
      const url = new URL(link.getAttribute('href'), document.baseURI);
      const match = url.pathname.match(/\/docs\/drafts\/(indicatorscape|rpgscape)\.html$/);
      const anchor = url.hash.slice(1);
      if (!match || !/^[a-z0-9-]+$/.test(anchor)) return;
      const icon = document.createElement('img');
      icon.className = 'draft-system-icon';
      icon.alt = '';
      icon.width = 20;
      icon.height = 20;
      icon.src = new URL(`../../img/icon-${match[1]}-${anchor}.svg`, url).href;
      icon.onerror = () => icon.remove();
      link.prepend(icon);
    });
  };
  new MutationObserver(decorate).observe(toc, { childList: true, subtree: true });
  decorate();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addDraftIcons, { once: true });
} else {
  addDraftIcons();
}

export default {
  defaultTheme: 'dark'
}