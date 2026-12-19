import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Menu, X, Zap, Instagram, Send } from 'lucide-react';

const nav = [
  ['SPORT', '#sport'], ['MEDIA', '#media'], ['COFFEE', '#coffee'],
  ['COMMUNITY', '#community'], ['PARTNERS', '#partners']
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <header className="header">
        <a className="brand" href="#" aria-label="Молния — главная"><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#sport">БЛИЖАЙШИЕ СТАРТЫ <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero">
        <div className="hero-topline"><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><span className="live"><i /> ДВИЖЕНИЕ НЕ ОСТАНАВЛИВАЕТСЯ</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow">СПОРТ. ЛЮДИ. ГОРОД.</p>
          <h1>МЫ СОЗДАЁМ<br /><span>ДВИЖЕНИЕ</span><b>↗</b></h1>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=2000&q=85" alt="Бегуны на спортивном забеге" />
          <div className="image-shade" />
          <div className="hero-sticker"><span>БЕГИ</span><Zap size={27} fill="currentColor" /><span>С НАМИ</span></div>
          <div className="hero-caption"><span>01 / 05</span><span>КАЖДЫЙ ШАГ — ЧАСТЬ БОЛЬШЕГО</span></div>
        </div>
        <div className="hero-bottom"><p>Объединяем людей через спорт,<br />создаём события и вдохновляем<br />город двигаться вперёд.</p><a href="#about" className="round-link"><ArrowDownRight /></a><span className="vertical-note">SCROLL TO EXPLORE</span></div>
      </section>

      <section className="ticker" aria-label="Наши направления"><div>RUN TOGETHER <span>✳</span> FEEL THE ENERGY <span>✳</span> BE PART OF IT <span>✳</span> RUN TOGETHER <span>✳</span> FEEL THE ENERGY <span>✳</span></div></section>

      <section className="intro section" id="about">
        <div className="section-kicker"><span>01 — О НАС</span><span>НЕ ПРОСТО СПОРТ</span></div>
        <div className="intro-grid"><h2>СИЛА<br />В <em>ЕДИНСТВЕ.</em></h2><div className="intro-copy"><p>«Молния» — это больше, чем спортивные старты. Это люди, которые поддерживают друг друга, открывают новые возможности и меняют город к лучшему.</p><a className="text-link" href="#community">ПОЗНАКОМИТЬСЯ С НАМИ <ArrowUpRight size={17} /></a></div></div>
      </section>

      <section className="sport section" id="sport">
        <div className="section-kicker"><span>02 — SPORT</span><span>ВЫХОДИ НА СТАРТ</span></div>
        <div className="sport-panel">
          <img src="https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=1800&q=85" alt="Спортсмены бегут по трассе" />
          <div className="sport-overlay" />
          <div className="sport-content"><span className="tag">ТВОЙ СЛЕДУЮЩИЙ ШАГ</span><h2>ТВОЯ<br /><em>ДИСТАНЦИЯ.</em></h2><p>Забеги, спортивные события и новые личные рекорды. Выбирай старт и становись частью движения.</p><a className="lime-button" href="https://molniya26.ru/" target="_blank" rel="noreferrer">СМОТРЕТЬ СОБЫТИЯ <ArrowUpRight size={17} /></a></div>
          <span className="sport-number">01</span>
        </div>
        <div className="feature-row"><div><strong>СТАРТЫ</strong><span>События для разных уровней подготовки</span></div><div><strong>РЕЗУЛЬТАТЫ</strong><span>История выступлений и достижения</span></div><div><strong>СООБЩЕСТВО</strong><span>Люди, которые бегут рядом</span></div></div>
        <div className="sport-details">
          <div className="sport-details-heading">
            <div><span className="tag">АРХИВ СЕЗОНА</span><h3>СЕЗОН <em>2026</em></h3></div>
            <a className="text-link" href="https://www.molniya26.ru/race" target="_blank" rel="noreferrer">ВСЕ СОРЕВНОВАНИЯ <ArrowUpRight size={17} /></a>
          </div>
          <div className="race-list">
            <a className="race-item" href="https://www.molniya26.ru/race" target="_blank" rel="noreferrer"><span className="race-date">12 / 04 / 2026</span><span className="race-name">Пробег «День космонавтики»</span><span className="race-type">ЛЕГКОАТЛЕТИЧЕСКИЙ ПРОБЕГ</span><ArrowUpRight /></a>
            <a className="race-item" href="https://www.molniya26.ru/race" target="_blank" rel="noreferrer"><span className="race-date">04 / 07 / 2026</span><span className="race-name">Ночной забег «Сумеречные огни»</span><span className="race-type">НОЧНОЙ ЗАБЕГ</span><ArrowUpRight /></a>
            <a className="race-item" href="https://www.molniya26.ru/reshetnev_halfmarathon" target="_blank" rel="noreferrer"><span className="race-date">08 / 11 / 2026</span><span className="race-name">Полумарафон имени М. Ф. Решетнёва</span><span className="race-type">ПОЛУМАРАФОН · ЖЕЛЕЗНОГОРСК</span><ArrowUpRight /></a>
          </div>
          <div className="sport-extra-links">
            <a href="https://molniya26.ru/online" target="_blank" rel="noreferrer"><strong>ОНЛАЙН-ЗАБЕГИ</strong><span>Выбирай место и время самостоятельно <ArrowUpRight size={15}/></span></a>
            <a href="https://www.molniya26.ru/race" target="_blank" rel="noreferrer"><strong>ПОДТЯГИВАНИЕ</strong><span>Кубок Железногорска и этапы соревнований <ArrowUpRight size={15}/></span></a>
          </div>
          <p className="sport-archive-note">Даты выше относятся к сезону 2026 года и приведены как архив. Информация о следующем сезоне появится после официального объявления организаторов.</p>
        </div>
      </section>

      <section className="departments section">
        <div className="section-kicker"><span>03 — НАШ МИР</span><span>БОЛЬШЕ, ЧЕМ ФИНИШ</span></div>
        <div className="department-grid">
          <a className="department media-card" id="media" href="https://molniya26.ru/journalmolniya" target="_blank" rel="noreferrer"><span className="department-index">01 / STORIES</span><div><h3>MEDIA<span>↗</span></h3><p>Истории, эмоции и моменты, которые хочется сохранить.</p></div></a>
          <a className="department coffee-card" id="coffee" href="https://vk.ru/molniya26cafe" target="_blank" rel="noreferrer"><span className="department-index">02 / COFFEE</span><div><h3>COFFEE<span>↗</span></h3><p>Место встретиться, выдохнуть и зарядиться энергией.</p></div></a>
          <a className="department community-card" id="community" href="https://vk.ru/molniya26dobro" target="_blank" rel="noreferrer"><span className="department-index">03 / PEOPLE</span><div><h3>COMMUNITY<span>↗</span></h3><p>Волонтёры и люди, благодаря которым всё возможно.</p></div></a>
          <a className="department partners-card" id="partners" href="https://molniya26.ru/nko" target="_blank" rel="noreferrer"><span className="department-index">04 / TOGETHER</span><div><h3>PARTNERS<span>↗</span></h3><p>Объединяем усилия и создаём проекты вместе.</p></div></a>
        </div>
      </section>

      <section className="closing">
        <div className="closing-mark"><Zap size={34} fill="currentColor" /></div><p>ГОРОД ДВИЖЕТСЯ,<br />КОГДА ДВИЖЕМСЯ <em>МЫ.</em></p><a href="https://molniya26.ru/" target="_blank" rel="noreferrer" className="lime-button">ПРИСОЕДИНИТЬСЯ <ArrowUpRight size={17} /></a>
      </section>
      <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><Zap size={17} fill="currentColor" /></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК, КРАСНОЯРСКИЙ КРАЙ</span><div className="socials"><a href="https://vk.ru/molniya26" aria-label="ВКонтакте"><span>VK</span></a><a href="https://molniya26.ru/" aria-label="Официальный сайт"><ArrowUpRight size={17}/></a></div><small>© МОЛНИЯ · DIGITAL PLATFORM</small></footer>
    </main>
  );
}

export default App;