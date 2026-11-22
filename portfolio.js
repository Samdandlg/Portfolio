(() => {
  const select = document.querySelector('#language');
  const valid = ['en', 'ja', 'mn'];
  function apply(language) {
    const lang = valid.includes(language) ? language : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en]').forEach(element => {
      element.innerHTML = element.getAttribute(`data-${lang}`) || element.dataset.en;
    });
    select.value = lang;
    select.setAttribute('aria-label', {en:'Language',ja:'言語',mn:'Хэл'}[lang]);
    document.querySelector('nav').setAttribute('aria-label', {en:'Primary navigation',ja:'メインナビゲーション',mn:'Үндсэн навигаци'}[lang]);
    const name = lang === 'ja' ? 'ツェンドスレン サムダンデレグ' : 'Tse Samdandeleg';
    const titles = {en:['Software & IT','Experience & Activities'],ja:['ソフトウェア・IT','経験・活動'],mn:['Програм хангамж / IT','Туршлага / Үйл ажиллагаа']};
    const isExperience = /\/experience(?:\.html)?\/?$/.test(location.pathname);
    document.title = `${name} | ${titles[lang][isExperience ? 1 : 0]}`;
    const descriptions = {
      en: 'Tse Samdandeleg — web and mobile projects, practical IT support, and international experience.',
      ja: 'ツェンドスレン サムダンデレグ — Web・モバイル制作、ITサポート、国際的な活動経験。',
      mn: 'Tse Samdandeleg — вэб, мобайл төсөл, компьютерийн дэмжлэг болон олон улсын туршлага.'
    };
    document.querySelector('meta[name="description"]').content = descriptions[lang];
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = descriptions[lang];
    document.querySelectorAll('.image-link').forEach(link => {
      const image = link.querySelector('img');
      const project = link.closest('article').querySelector('h3').textContent;
      image.alt = `${project} — ${{en:'application screenshot',ja:'アプリのスクリーンショット',mn:'аппын дэлгэцийн зураг'}[lang]}`;
      link.setAttribute('aria-label', `${project} — ${{en:'open full screenshot in a new tab',ja:'スクリーンショットを新しいタブで開く',mn:'зургийг шинэ цонхонд бүтнээр нээх'}[lang]}`);
    });
    try { localStorage.setItem('portfolio-language', lang); } catch {}
  }
  let saved = 'en';
  try { saved = localStorage.getItem('portfolio-language') || 'en'; } catch {}
  select.addEventListener('change', () => apply(select.value));
  apply(saved);
})();
