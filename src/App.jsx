import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import DemoParticipantPage from './DemoParticipantPage';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, BookOpen, CalendarDays, Camera, Menu, Play, Trophy, Users, X, Zap } from 'lucide-react';

const seasons = [
  {year:'2026', events:[['12 апреля','Пробег «День космонавтики»','Ежегодный легкоатлетический пробег'],['4 июля','Ночной забег «Сумеречные огни»','Ночной забег в Железногорске'],['8 ноября','Полумарафон имени М. Ф. Решетнёва','Дистанции 3, 10 и 21,1 км']]},
  {year:'2025', events:[['13 апреля','Пробег «День космонавтики»','Ежегодный легкоатлетический пробег'],['25 мая','«Беги как Молния»','Забег к 10-летию АНО ФСО «Молния»'],['5 июля','Ночной забег «Сумеречные огни»','Ночной забег в Железногорске'],['3 августа','Часовой бег','Проверка выносливости за 60 минут'],['9 ноября','Полумарафон имени М. Ф. Решетнёва','Традиционный городской старт']]},
  {year:'2024', events:[['14 апреля','Пробег «День космонавтики»','Ежегодный легкоатлетический пробег'],['6 июля','Ночной забег «Сумеречные огни»','Ночной забег в Железногорске'],['4 августа','Часовой бег','Проверка выносливости за 60 минут'],['10 ноября','Полумарафон памяти М. Ф. Решетнёва','Традиционный городской старт']]},
  {year:'2023', events:[['16 апреля','Пробег «День космонавтики»','Открой свой космос'],['1 июля','Ночной забег «Сумеречные огни»','Сумерки над озером'],['6 августа','Часовой бег','А сколько ты сможешь пробежать за час?'],['12 ноября','Полумарафон памяти М. Ф. Решетнёва','Седьмой спутник в коллекцию']]},
  {year:'2022', events:[['10 апреля','Пробег «День космонавтики»','Ежегодный легкоатлетический пробег'],['2 июля','Ночной забег «Сумеречные огни»','Ночной старт'],['7 августа','Часовой бег','Проверка выносливости'],['13 ноября','Полумарафон памяти М. Ф. Решетнёва','Традиционный городской старт']]},
  {year:'2021', events:[['25 апреля','Пробег «День космонавтики»','Ежегодный легкоатлетический пробег'],['3 июля','Ночной забег «Сумеречные огни»','Ночной старт'],['1 августа','Часовой бег','Проверка выносливости'],['14 ноября','Полумарафон памяти М. Ф. Решетнёва','Забег по закрытому городу']]},
  {year:'2020', events:[['1–9 августа','Часовой бег — онлайн','Онлайн-формат'],['7–8 ноября','Полумарафон памяти М. Ф. Решетнёва','Онлайн-формат'],['25 апреля 2021','Пробег «День космонавтики»','Перенесён на 2021 год']]},
  {year:'2019', events:[['14 апреля','Пробег «День космонавтики»','Ежегодный легкоатлетический пробег'],['6 июля','Забег «Купальская ночь»','Первый ночной забег в Железногорске'],['10 ноября','Полумарафон памяти М. Ф. Решетнёва','Забег снежных йети']]},
  {year:'2018', events:[['15 апреля','Пробег «День космонавтики»','Ежегодный легкоатлетический пробег'],['В течение сезона','Гонка «Испытание Сибирью»','Партнёрский проект в посёлке Подгорном'],['11 ноября','Полумарафон памяти М. Ф. Решетнёва','Ежегодный полумарафон по улицам города']]}
];

function App() {
  const path = window.location.pathname.split('/').filter(Boolean).join('/');
  if (path === 'register') return <RegistrationPage />;
  if (path === 'demo') return <DemoParticipantPage />;
  if (path === 'organizer') return <OrganizerPage />;
  if (path === 'sport') return <SportPage />;
  if (path === 'media') return <MediaPage />;
  if (path === 'partners') return <PartnersPage />;
  if (path === 'people' || path === 'community') return <PeoplePage />;
  if (path === 'coffee') return <CoffeePage />;
  return <HomePage />;
}

function SportPage() {
  const [archiveQuery, setArchiveQuery] = useState('');
  const normalizedArchiveQuery = archiveQuery.trim().toLocaleLowerCase('ru');
  const filteredSeasons = seasons.map(season => ({
    ...season,
    events: season.events.filter(event => [season.year, ...event].join(' ').toLocaleLowerCase('ru').includes(normalizedArchiveQuery))
  })).filter(season => season.events.length > 0);

  return <main className="sport-page">
    <header className="header"><a className="brand" href="/"><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><nav className="nav"><a href="/">ГЛАВНАЯ</a><a href="#calendar">КАЛЕНДАРЬ</a><a href="#archive">АРХИВ</a><a href="#pullup">ПОДТЯГИВАНИЕ</a></nav><a className="header-cta" href="/register">РЕГИСТРАЦИЯ <ArrowUpRight size={15}/></a></header>
    <section className="sport-hero-page"><a className="back-link" href="/"><ArrowLeft size={16}/> НА ГЛАВНУЮ</a><div className="sport-page-kicker">МОЛНИЯ / SPORT / ЖЕЛЕЗНОГОРСК</div><h1>ВЫХОДИ<br/><em>НА СТАРТ.</em></h1><p>Беговые события, спортивные проекты и люди, которые двигаются вперёд вместе.</p><div className="sport-page-photo"><img src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=2000&q=85" alt="Участники бегового старта"/><span>КАЖДЫЙ СТАРТ — НОВАЯ ИСТОРИЯ</span></div></section>
    <section className="sport-page-facts"><div><CalendarDays/><strong>ЕЖЕГОДНО</strong><span>Календарь городских стартов</span></div><div><Users/><strong>ДЛЯ ВСЕХ</strong><span>Любительский спорт и сообщество</span></div><div><Trophy/><strong>С 2018 ГОДА</strong><span>История соревнований в архиве</span></div></section>
    <section className="sport-page-section" id="calendar"><div className="sport-page-heading"><span>01 / КАЛЕНДАРЬ</span><h2>СЕЗОН <em>2027</em></h2><p>Новые даты и условия участия опубликуем после официального объявления организаторов.</p></div><div className="next-start-card"><div><span className="tag">СЛЕДИТЕ ЗА ОБНОВЛЕНИЯМИ</span><h3>СЛЕДУЮЩИЙ СТАРТ<br/>УЖЕ НА ГОРИЗОНТЕ.</h3><p>Вернитесь сюда, чтобы узнать дату, дистанции, положение и условия регистрации.</p></div><a href="https://vk.ru/molniya26" target="_blank" rel="noreferrer" className="lime-button">НОВОСТИ ОРГАНИЗАТОРА <ArrowUpRight size={16}/></a></div></section>
    <section className="sport-page-section archive-section" id="archive"><div className="sport-page-heading"><span>02 / ИСТОРИЯ</span><h2>АРХИВ <em>СТАРТОВ.</em></h2><p>События собраны по опубликованному календарю соревнований «Молнии». Результаты и положения добавляются к карточкам по мере переноса подтверждённых документов.</p></div><div className="sport-archive-tools"><label htmlFor="sport-archive-search">НАЙТИ СОБЫТИЕ В АРХИВЕ</label><input id="sport-archive-search" type="search" value={archiveQuery} onChange={event => setArchiveQuery(event.target.value)} placeholder="Например: День космонавтики, 2024, ночной забег"/><span>{filteredSeasons.reduce((total, season) => total + season.events.length, 0)} из {seasons.reduce((total, season) => total + season.events.length, 0)} событий</span></div>{filteredSeasons.length ? filteredSeasons.map(season=><details className="season-accordion" key={season.year} open={normalizedArchiveQuery ? true : season.year==='2026'}><summary><span>СЕЗОН {season.year}</span><span>{season.events.length} СОБЫТИЙ</span><b>+</b></summary><div className="season-events">{season.events.map((event,i)=><div className="season-event" key={i}><span>{event[0]}</span><div><strong>{event[1]}</strong><small>{event[2]}</small></div><span className="archive-label">АРХИВ</span></div>)}</div></details>) : <div className="sport-archive-empty">Ничего не найдено. Попробуйте изменить запрос.</div>}</section>
    <section className="sport-page-section"><div className="sport-page-heading"><span>03 / ОСОБЫЙ СТАРТ</span><h2>ПОЛУМАРАФОН<br/><em>РЕШЕТНЁВА.</em></h2><p>Традиционный забег в Железногорске, посвящённый Михаилу Фёдоровичу Решетнёву. В программе полумарафона представлены дистанции 3, 10 и 21,1 км.</p></div><div className="halfmarathon-panel"><div><span className="tag">ТРАДИЦИЯ · СПОРТ · КОСМОС</span><h3>СОБЕРИ<br/>СВОЮ КОЛЛЕКЦИЮ<br/><em>СПУТНИКОВ.</em></h3><p>С 2017 года медали финишёров рассказывают историю космических аппаратов, связанных с Железногорском и предприятием имени Решетнёва.</p><a className="lime-button" href="https://molniya26.ru/reshetnev_halfmarathon" target="_blank" rel="noreferrer">ПОЛОЖЕНИЕ И ПРОТОКОЛЫ <ArrowUpRight size={16}/></a></div><img src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85" alt="Беговой полумарафон"/></div></section>
    <section className="sport-page-section" id="pullup"><div className="sport-page-heading"><span>04 / СИЛА</span><h2>КУБОК ПО<br/><em>ПОДТЯГИВАНИЮ.</em></h2><p>Городской турнир проходит в три этапа: школьные соревнования, районные соревнования, городской финал и минимарафон. Участвовать могут мужчины и женщины. По опубликованным правилам для участия не требуются медицинские справки и стартовые взносы.</p><a className="text-link" href="https://molniya26.ru/race" target="_blank" rel="noreferrer">ПОДРОБНОСТИ У ОРГАНИЗАТОРОВ <ArrowUpRight size={16}/></a></div></section>
    <section className="sport-page-section online-section"><div className="sport-page-heading"><span>05 / БЕГАЙ ГДЕ УДОБНО</span><h2>ОНЛАЙН-<em>ЗАБЕГИ.</em></h2><p>Выбирай дистанцию, пробегай её в удобном месте и отправляй организаторам подтверждение результата. Для одного GPS-трека действует правило одной медали.</p><a className="lime-button" href="https://molniya26.ru/online" target="_blank" rel="noreferrer">ПРАВИЛА И ДОСТУПНЫЕ ДИСТАНЦИИ <ArrowUpRight size={16}/></a></div></section>
    <section className="sport-page-contact"><span className="tag">ЕСТЬ ВОПРОСЫ?</span><h2>УВИДИМСЯ<br/><em>НА СТАРТЕ.</em></h2><a href="tel:+79131779379">+7 913 177-93-79</a><a href="mailto:info@molniya26.ru">info@molniya26.ru</a><a href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">Новости и объявления ВКонтакте <ArrowUpRight size={16}/></a></section>
    <footer className="footer"><a className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><small>© МОЛНИЯ · SPORT</small></footer>
  </main>;
}


function MediaPage() {
  return <main className="media-page">
    <header className="header"><a className="brand" href="/"><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><nav className="nav"><a href="/">ГЛАВНАЯ</a><a href="/sport">SPORT</a><a href="#formats">ФОРМАТЫ</a><a href="#stories">ИСТОРИИ</a><a href="#archive">АРХИВ</a></nav><a className="header-cta" href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">ЧИТАТЬ В VK <ArrowUpRight size={15}/></a></header>
    <section className="media-hero">
      <a className="media-back" href="/"><ArrowLeft size={16}/> НА ГЛАВНУЮ</a>
      <div className="media-kicker">МОЛНИЯ / MEDIA / ЖУРНАЛ С 2015 ГОДА</div>
      <div className="media-hero-grid"><div><span className="media-eyebrow">СПОРТ — ЭТО НЕ ТОЛЬКО РЕЗУЛЬТАТ</span><h1>ЛЮДИ.<br/><em>ИСТОРИИ.</em><br/>ДВИЖЕНИЕ.</h1><p>Сохраняем моменты, рассказываем о людях и показываем спортивную жизнь города такой, какая она есть.</p><a className="media-primary" href="https://molniya26.ru/journalmolniya" target="_blank" rel="noreferrer">ОТКРЫТЬ ЖУРНАЛ <ArrowUpRight size={17}/></a></div><div className="media-hero-image"><img src="https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1400&q=85" alt="Фотография спортивного события"/><span>КАЖДЫЙ СТАРТ — ЧЬЯ-ТО ИСТОРИЯ</span></div></div>
      <div className="media-history-line"><span>25 МАЯ 2015</span><span>ПЕРВАЯ ПУБЛИКАЦИЯ ЖУРНАЛА</span><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span></div>
    </section>
    <section className="media-manifesto"><span>01 / ЗАЧЕМ МЫ РАССКАЗЫВАЕМ</span><h2>ЗА КАЖДЫМ<br/>РЕЗУЛЬТАТОМ — <em>ЧЕЛОВЕК.</em></h2><p>Журнал «Молния» — медийная часть спортивной жизни. Здесь встречаются анонсы и репортажи, фотографии с дистанции, разговоры с участниками и истории, которые хочется перечитать.</p></section>
    <section className="media-formats" id="formats"><div className="media-section-head"><div><span>02 / ФОРМАТЫ</span><h2>ЧТО БУДЕМ<br/><em>РАССКАЗЫВАТЬ.</em></h2></div><p>Разные форматы — один общий интерес: люди, спорт и жизнь вокруг него.</p></div><div className="media-format-grid">
      <article className="media-format-card format-news"><span>01 / НОВОСТИ</span><BookOpen size={27}/><h3>КОРОТКО<br/>О ГЛАВНОМ.</h3><p>Анонсы стартов, важные объявления и новости спортивных проектов.</p></article>
      <article className="media-format-card format-people"><span>02 / ЛЮДИ</span><Users size={27}/><h3>ТЕ, КТО<br/>ВДОХНОВЛЯЕТ.</h3><p>Истории участников, волонтёров, организаторов и тех, кто поддерживает движение.</p></article>
      <article className="media-format-card format-report"><span>03 / РЕПОРТАЖИ</span><Camera size={27}/><h3>БЫТЬ<br/>В МОМЕНТЕ.</h3><p>Атмосфера событий, кадры с дистанции и впечатления после финиша.</p></article>
      <article className="media-format-card format-video"><span>04 / ВИДЕО</span><Play size={27}/><h3>ДВИЖЕНИЕ<br/>В КАДРЕ.</h3><p>Видеоотчёты, специальные сюжеты и живые эмоции спортивных встреч.</p></article>
    </div></section>
    <section className="media-stories" id="stories">
      <div className="media-section-head"><div><span>03 / ИЗ АРХИВА ЖУРНАЛА</span><h2>ИСТОРИИ,<br/><em>КОТОРЫЕ ОСТАЛИСЬ.</em></h2></div><p>Несколько материалов из истории журнала. Открывай архив, чтобы читать оригинальные публикации.</p></div>
      <div className="media-stories-grid">
        <a className="media-story-card story-feature" href="https://molniya26.ru/journalmolniya" target="_blank" rel="noreferrer"><div className="media-story-image story-image-one"><span>МАРТ 2019 · ЧАЙНЫЕ БЕСЕДЫ</span></div><div className="media-story-copy"><span>01 / ИНТЕРВЬЮ</span><h3>ПАВЕЛ ЯКИМОВ</h3><p>Мастер спорта международного класса по зимнему триатлону — о своём пути в спорт, достижениях и планах.</p><b>ЧИТАТЬ В АРХИВЕ <ArrowUpRight size={15}/></b></div></a>
        <a className="media-story-card" href="https://molniya26.ru/journalmolniya" target="_blank" rel="noreferrer"><div className="media-story-image story-image-two"><span>ИЮЛЬ 2018 · ИСТОРИИ ЛЮДЕЙ</span></div><div className="media-story-copy"><span>02 / ПУТЕШЕСТВИЕ</span><h3>ПОКОРИТЕЛИ ЭЛЬБРУСА</h3><p>Ирина Белоглазова и Павел Крючков рассказывают о восхождении, непогоде и высоте 5460 метров.</p><b>ЧИТАТЬ В АРХИВЕ <ArrowUpRight size={15}/></b></div></a>
        <a className="media-story-card" href="https://molniya26.ru/journalmolniya" target="_blank" rel="noreferrer"><div className="media-story-image story-image-three"><span>АПРЕЛЬ 2018 · ЧАЙНЫЕ БЕСЕДЫ</span></div><div className="media-story-copy"><span>03 / СПОРТ</span><h3>ЛЮБОВЬ ЧЕРНЫХ</h3><p>Разговор с мастером спорта России по бобслею о соревнованиях, победах и жизни в спорте.</p><b>ЧИТАТЬ В АРХИВЕ <ArrowUpRight size={15}/></b></div></a>
      </div>
      <a className="media-stories-more" href="https://molniya26.ru/journalmolniya" target="_blank" rel="noreferrer">СМОТРЕТЬ ВСЕ МАТЕРИАЛЫ В СТАРОМ ЖУРНАЛЕ <ArrowUpRight size={16}/></a>
    </section>
    <section className="media-archive" id="archive"><div className="media-archive-copy"><span>03 / ИСТОРИЯ ПРОЕКТА</span><h2>АРХИВ,<br/><em>КОТОРЫЙ РАСТЁТ.</em></h2><p>Первая публикация журнала вышла 25 мая 2015 года. Сейчас архив материалов доступен в официальных сообществах и на прежнем сайте. Мы постепенно собираем его в единую цифровую библиотеку — без выдуманных дат и неподтверждённых историй.</p><div className="media-archive-actions"><a className="media-primary" href="https://molniya26.ru/journalmolniya" target="_blank" rel="noreferrer">ЖУРНАЛ НА СТАРОМ САЙТЕ <ArrowUpRight size={16}/></a><a className="media-secondary" href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">ПУБЛИКАЦИИ В VK <ArrowUpRight size={16}/></a></div></div><div className="media-archive-stamp"><BookOpen size={52}/><strong>С 2015</strong><span>СОХРАНЯЕМ ИСТОРИИ</span></div></section>
    <section className="media-contribute"><span>04 / БУДЬ ЧАСТЬЮ ИСТОРИИ</span><h2>ЕСТЬ ЧТО<br/><em>РАССКАЗАТЬ?</em></h2><p>Поделись историей своего старта, предложи тему для материала или отправь фотографии организаторам.</p><a href="mailto:info@molniya26.ru">НАПИСАТЬ РЕДАКЦИИ <ArrowUpRight size={17}/></a></section>
    <footer className="footer"><a className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><div className="socials"><a href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">VK</a><a href="mailto:info@molniya26.ru">EMAIL</a></div><small>© МОЛНИЯ · MEDIA</small></footer>
  </main>;
}


function PartnersPage() {
  return <main className="partners-page">
    <header className="header">
      <a className="brand" href="/"><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
      <nav className="nav"><a href="/">ГЛАВНАЯ</a><a href="/sport">SPORT</a><a href="/media">MEDIA</a><a href="#formats">ФОРМАТЫ</a><a href="#contact">КОНТАКТЫ</a></nav>
      <a className="header-cta" href="mailto:info@molniya26.ru?subject=Партнёрство%20с%20Молнией">ОБСУДИТЬ ПРОЕКТ <ArrowUpRight size={15}/></a>
    </header>
    <section className="partners-hero">
      <a className="partners-back" href="/"><ArrowLeft size={16}/> НА ГЛАВНУЮ</a>
      <div className="partners-kicker">МОЛНИЯ / PARTNERS / СОТРУДНИЧЕСТВО</div>
      <div className="partners-hero-grid">
        <div><span className="partners-eyebrow">КОГДА ИДЕИ ВСТРЕЧАЮТСЯ С ДВИЖЕНИЕМ</span><h1>СОЗДАЁМ<br/><em>ВОЗМОЖНОСТИ</em><br/>ВМЕСТЕ.</h1><p>Объединяем спорт, медиа и городские инициативы. Открыты к партнёрствам, которые помогают хорошим идеям становиться реальными событиями.</p><a className="partners-primary" href="mailto:info@molniya26.ru?subject=Партнёрство%20с%20Молнией">СТАТЬ ПАРТНЁРОМ <ArrowUpRight size={17}/></a></div>
        <div className="partners-visual"><div className="partners-orbit orbit-one"></div><div className="partners-orbit orbit-two"></div><div className="partners-bolt"><Zap size={116} fill="currentColor"/></div><span>PEOPLE · SPORT · MEDIA</span><small>ЖЕЛЕЗНОГОРСК</small></div>
      </div>
      <div className="partners-hero-foot"><span>АНО ФСО «МОЛНИЯ»</span><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><span>ИДЕИ → ДЕЙСТВИЯ</span></div>
    </section>
    <section className="partners-about">
      <div className="partners-section-label">01 / КТО МЫ</div>
      <div className="partners-about-grid"><h2>НЕ ПРОСТО<br/>СОБЫТИЯ.<br/><em>СООБЩЕСТВО.</em></h2><div><p className="partners-lead">«Молния» — автономная некоммерческая организация, которая развивает любительский спорт, создаёт спортивные события, рассказывает о жизни города и объединяет людей вокруг общих инициатив.</p><p>Мы работаем на пересечении спорта, медиа и общественной деятельности. В центре каждого проекта — участники, их истории и возможность сделать городскую жизнь активнее.</p><a className="partners-text-link" href="https://molniya26.ru/nko" target="_blank" rel="noreferrer">ОБ ОРГАНИЗАЦИИ И ДОКУМЕНТАХ <ArrowUpRight size={16}/></a></div></div>
    </section>
    <section className="partners-formats" id="formats">
      <div className="partners-section-head"><div><span>02 / НАПРАВЛЕНИЯ</span><h2>ГДЕ МОЖЕМ<br/><em>СОЕДИНИТЬСЯ.</em></h2></div><p>Не предлагаем готовый шаблон. Обсуждаем задачу и вместе подбираем формат, который будет полезен проекту и его участникам.</p></div>
      <div className="partners-cards">
        <article className="partners-card card-sport"><span>01 / СПОРТ</span><Trophy size={29}/><h3>ПОДДЕРЖАТЬ<br/>СТАРТ.</h3><p>Партнёрство спортивных событий: поддержка организации, инфраструктуры, участников и отдельных активностей.</p></article>
        <article className="partners-card card-project"><span>02 / ПРОЕКТЫ</span><Zap size={29}/><h3>СОЗДАТЬ<br/>ВМЕСТЕ.</h3><p>Совместные городские и социальные инициативы, специальные события и новые форматы взаимодействия.</p></article>
        <article className="partners-card card-media"><span>03 / МЕДИА</span><BookOpen size={29}/><h3>РАССКАЗАТЬ<br/>ИСТОРИЮ.</h3><p>Информационное партнёрство, материалы о проектах, интервью, репортажи и освещение событий.</p></article>
        <article className="partners-card card-community"><span>04 / СООБЩЕСТВО</span><Users size={29}/><h3>ВКЛЮЧИТЬ<br/>ЛЮДЕЙ.</h3><p>Волонтёрские и общественные инициативы, в которых важны участие, поддержка и общая цель.</p></article>
      </div>
    </section>
    <section className="partners-principles">
      <div><span>03 / ПРИНЦИП ПАРТНЁРСТВА</span><h2>НЕ ПРОСТО<br/><em>ЛОГОТИП РЯДОМ.</em></h2></div>
      <div className="partners-principle-list">
        <article><b>01</b><div><strong>Общая идея</strong><p>Начинаем с задачи и ценности проекта, а не с универсального пакета размещения.</p></div></article>
        <article><b>02</b><div><strong>Понятная роль</strong><p>Заранее определяем, какую поддержку оказывает каждая сторона и за что отвечает.</p></div></article>
        <article><b>03</b><div><strong>Реальный результат</strong><p>Согласуем формат, сроки и критерии проекта до старта. Не обещаем неподтверждённые охваты или показатели.</p></div></article>
      </div>
    </section>
    <section className="partners-process">
      <span>04 / С ЧЕГО НАЧАТЬ</span><h2>ЧЕТЫРЕ ШАГА<br/><em>К ОБЩЕМУ ДЕЛУ.</em></h2>
      <div className="partners-steps"><div><b>01</b><strong>ЗНАКОМИМСЯ</strong><p>Вы рассказываете о себе, своей идее и задаче.</p></div><div><b>02</b><strong>ОБСУЖДАЕМ</strong><p>Находим точки соприкосновения и подходящий формат.</p></div><div><b>03</b><strong>СОГЛАСУЕМ</strong><p>Фиксируем роли, сроки и необходимые ресурсы.</p></div><div><b>04</b><strong>ДЕЙСТВУЕМ</strong><p>Запускаем совместную работу и остаёмся на связи.</p></div></div>
    </section>
    <section className="partners-contact" id="contact">
      <div><span>05 / ОБСУДИМ ИДЕЮ</span><h2>ЕСТЬ ИДЕЯ?<br/><em>ДАВАЙТЕ ВСТРЕТИМСЯ.</em></h2><p>Напишите или позвоните. Расскажите, что хотите создать — обсудим, как «Молния» может стать частью проекта.</p></div>
      <div className="partners-contact-details"><a href="tel:+79131779379">+7 913 177-93-79 <ArrowUpRight size={16}/></a><a href="mailto:info@molniya26.ru?subject=Партнёрство%20с%20Молнией">info@molniya26.ru <ArrowUpRight size={16}/></a><a href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">МОЛНИЯ ВО ВКонтакте <ArrowUpRight size={16}/></a><a className="partners-mail-button" href="mailto:info@molniya26.ru?subject=Партнёрство%20с%20Молнией">НАПИСАТЬ О ПАРТНЁРСТВЕ <ArrowUpRight size={17}/></a></div>
    </section>
    <footer className="footer"><a className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><div className="socials"><a href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">VK</a><a href="mailto:info@molniya26.ru">EMAIL</a></div><small>© МОЛНИЯ · PARTNERS</small></footer>
  </main>;
}

function PeoplePage() {
  return <main className="people-page">
    <header className="header">
      <a className="brand" href="/"><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
      <nav className="nav"><a href="/">ГЛАВНАЯ</a><a href="/sport">SPORT</a><a href="/media">MEDIA</a><a href="#team">КОМАНДА</a><a href="#join">СТАТЬ ЧАСТЬЮ</a></nav>
      <a className="header-cta" href="https://dobro.ru/organizations/10001208/actions" target="_blank" rel="noreferrer">МЕРОПРИЯТИЯ НА ДОБРО.РУ <ArrowUpRight size={15}/></a>
    </header>
    <section className="people-hero">
      <a className="people-back" href="/"><ArrowLeft size={16}/> НА ГЛАВНУЮ</a>
      <div className="people-kicker">МОЛНИЯ / PEOPLE / ЛЮДИ И СООБЩЕСТВО</div>
      <div className="people-hero-grid">
        <div><span className="people-eyebrow">ЗА КАЖДЫМ СОБЫТИЕМ СТОЯТ ЛЮДИ</span><h1>В ЦЕНТРЕ<br/><em>ВСЕГДА</em><br/>ЧЕЛОВЕК.</h1><p>Те, кто выходит на старт. Кто встречает участников, помогает за кулисами, рассказывает истории и поддерживает движение. «Молния» начинается с людей.</p><a className="people-primary" href="#join">НАЙТИ СВОЁ МЕСТО <ArrowDownRight size={17}/></a></div>
        <div className="people-hero-image"><img src="https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=85" alt="Участники спортивного сообщества"/><span>ОДНА КОМАНДА. МНОГО ИСТОРИЙ.</span></div>
      </div>
      <div className="people-hero-foot"><span>АНО ФСО «МОЛНИЯ»</span><span>ЖЕЛЕЗНОГОРСК · С 2015 ГОДА</span><span>ЛЮДИ → ДВИЖЕНИЕ</span></div>
    </section>
    <section className="people-manifesto"><span>01 / НАШЕ СООБЩЕСТВО</span><h2>НЕ ВАЖНО,<br/>С ЧЕГО ТЫ <em>НАЧИНАЕШЬ.</em></h2><p>Можно впервые прийти на городской старт, поддержать друга на финише, стать волонтёром или предложить собственную идею. Здесь важны участие, открытость и желание делать что-то вместе.</p></section>
    <section className="people-team" id="team">
      <div className="people-section-head"><div><span>02 / КОМАНДА</span><h2>ЛЮДИ,<br/><em>КОТОРЫЕ СОЗДАЮТ.</em></h2></div><p>На официальном сайте «Молнии» представлены люди, отвечающие за развитие организации, проекты и журнал.</p></div>
      <div className="people-team-grid">
        <article><span>01 / РУКОВОДСТВО</span><div className="people-avatar"><Users size={34}/></div><h3>МИХАИЛ<br/>ПРУДКОВ</h3><p>Директор АНО ФСО «Молния», главный редактор журнала.</p></article>
        <article><span>02 / УПРАВЛЕНИЕ</span><div className="people-avatar avatar-blue"><Users size={34}/></div><h3>ИВАН<br/>КУЗОРО</h3><p>Исполнительный директор.</p></article>
        <article><span>03 / КРЕАТИВ</span><div className="people-avatar avatar-yellow"><Users size={34}/></div><h3>ИРИНА<br/>КУЗОРО</h3><p>Креативный директор.</p></article>
        <article><span>04 / РАЗВИТИЕ</span><div className="people-avatar avatar-purple"><Users size={34}/></div><h3>ЕВГЕНИЯ<br/>СТЕПАНОВА</h3><p>Директор по развитию, направление онлайн-забегов.</p></article>
      </div>
      <p className="people-team-note">Состав и должности приведены по информации официального сайта организации. По мере обновления данных этот раздел можно дополнить историями и портретами команды.</p>
      <a className="people-text-link" href="https://molniya26.ru/nko" target="_blank" rel="noreferrer">ОФИЦИАЛЬНАЯ ИНФОРМАЦИЯ ОБ ОРГАНИЗАЦИИ <ArrowUpRight size={16}/></a>
    </section>
    <section className="people-roles">
      <div className="people-section-head"><div><span>03 / КАК БЫТЬ ЧАСТЬЮ</span><h2>У КАЖДОГО<br/><em>СВОЯ РОЛЬ.</em></h2></div><p>Не обязательно быть профессиональным спортсменом или иметь специальный опыт. Можно присоединиться так, как тебе близко.</p></div>
      <div className="people-role-list">
        <article><b>01</b><div><h3>УЧАСТНИК</h3><p>Выходи на старт, пробуй новые дистанции, поддерживай других и создавай собственную спортивную историю.</p></div><a href="/sport">К СОБЫТИЯМ <ArrowUpRight size={16}/></a></article>
        <article><b>02</b><div><h3>ВОЛОНТЁР</h3><p>Помогай проводить события, встречать участников и делать городские проекты возможными.</p></div><a href="https://dobro.ru/organizations/10001208/actions" target="_blank" rel="noreferrer">ВЫБРАТЬ МЕРОПРИЯТИЕ <ArrowUpRight size={16}/></a></article>
        <article><b>03</b><div><h3>АВТОР ИЛИ ФОТОГРАФ</h3><p>Рассказывай о людях, снимай моменты и предлагай темы для журнала «Молния».</p></div><a href="/media">В MEDIA <ArrowUpRight size={16}/></a></article>
        <article><b>04</b><div><h3>ИНИЦИАТОР</h3><p>Приноси идеи и предлагай совместные проекты, которые могут быть полезны городу.</p></div><a href="/partners">К СОТРУДНИЧЕСТВУ <ArrowUpRight size={16}/></a></article>
      </div>
    </section>
    <section className="people-join" id="join"><span>04 / ПРИСОЕДИНЯЙСЯ</span><h2>ТВОЁ МЕСТО<br/><em>ЕСТЬ В КОМАНДЕ.</em></h2><p>Начни с того, что тебе интересно. Хочешь стать волонтёром? Выбирай мероприятие организации «Молния» на Добро.ру и записывайся там же. Доброчасы учитываются на платформе Добро.ру.</p><div><a className="people-primary" href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">СООБЩЕСТВО «МОЛНИЯ» <ArrowUpRight size={16}/></a><a className="people-secondary" href="https://dobro.ru/organizations/10001208/actions" target="_blank" rel="noreferrer">ВЫБРАТЬ МЕРОПРИЯТИЕ <ArrowUpRight size={16}/></a></div></section>
    <footer className="footer"><a className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><div className="socials"><a href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">VK</a><a href="mailto:info@molniya26.ru">EMAIL</a></div><small>© МОЛНИЯ · PEOPLE</small></footer>
  </main>;
}

function CoffeePage() {
  return <main className="coffee-page">
    <header className="header">
      <a className="brand" href="/"><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
      <nav className="nav"><a href="/">ГЛАВНАЯ</a><a href="/people">PEOPLE</a><a href="/sport">SPORT</a><a href="#about-coffee">О КОФЕЙНЕ</a><a href="#menu-info">МЕНЮ</a></nav>
      <a className="header-cta" href="https://vk.ru/molniya26cafe" target="_blank" rel="noreferrer">МЫ В VK <ArrowUpRight size={15}/></a>    </header>
    <section className="coffee-hero">
      <a className="coffee-back" href="/"><ArrowLeft size={16}/> НА ГЛАВНУЮ</a>
      <div className="coffee-kicker">МОЛНИЯ / COFFEE / МЕСТО ВСТРЕЧИ</div>
      <div className="coffee-hero-grid">
        <div><span className="coffee-eyebrow">ПАУЗА, КОТОРАЯ ЗАРЯЖАЕТ</span><h1>ЗДЕСЬ<br/>МОЖНО<br/><em>ВЫДОХНУТЬ.</em></h1><p>Кофейня «Молния» — часть нашего пространства. Место, где можно встретиться после тренировки, обсудить планы или просто сделать небольшую паузу в насыщенном дне.</p><a className="coffee-primary" href="https://vk.ru/molniya26cafe" target="_blank" rel="noreferrer">ЗАГЛЯНУТЬ В КОФЕЙНЮ <ArrowUpRight size={17}/></a></div>
        <div className="coffee-hero-image"><img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85" alt="Уютная кофейня и чашка кофе"/><span>COFFEE · PEOPLE · EVERYDAY</span></div>
      </div>
      <div className="coffee-hero-foot"><span>МОЛНИЯ COFFEE</span><span>ЖЕЛЕЗНОГОРСК</span><span>ЗАХОДИ НА КОФЕ</span></div>
    </section>
    <section className="coffee-about" id="about-coffee"><span>01 / НАШЕ МЕСТО</span><h2>НЕ ТОЛЬКО<br/><em>КОФЕ.</em></h2><p>У каждого движения должна быть своя точка притяжения. COFFEE — это место для коротких встреч и долгих разговоров, для восстановления после активности и новых знакомств. Часть большой истории «Молнии», которая объединяет спорт, людей и город.</p></section>
    <section className="coffee-moments"><div className="coffee-section-head"><div><span>02 / АТМОСФЕРА</span><h2>ЗАХОДИ<br/><em>ПО СВОЕМУ ПОВОДУ.</em></h2></div><p>Не обязательно ждать особого случая. Иногда достаточно свободной минуты и желания сменить ритм.</p></div><div className="coffee-moment-grid">
      <article className="coffee-moment moment-one"><span>01 / ПЕРЕД СТАРТОМ</span><h3>НАСТРОИТЬСЯ<br/>НА ДВИЖЕНИЕ.</h3><p>Заглянуть по пути, встретиться с командой и зарядиться на день.</p></article>
      <article className="coffee-moment moment-two"><span>02 / ПОСЛЕ ТРЕНИРОВКИ</span><h3>ПЕРЕВЕСТИ<br/>ДЫХАНИЕ.</h3><p>Немного замедлиться и поделиться впечатлениями.</p></article>
      <article className="coffee-moment moment-three"><span>03 / В ХОРОШЕЙ КОМПАНИИ</span><h3>ВСТРЕТИТЬСЯ<br/>И ПОГОВОРИТЬ.</h3><p>Планы, идеи, новости — всему найдётся место за чашкой кофе.</p></article>
    </div></section>
    <section className="coffee-menu" id="menu-info"><div><span>03 / МЕНЮ И НОВОСТИ</span><h2>ЧТО СЕГОДНЯ<br/><em>В НАШЕЙ КОФЕЙНЕ?</em></h2><p>Актуальное меню, стоимость, сезонные предложения и изменения в работе публикуем в официальном сообществе кофейни. Так информация всегда остаётся свежей — без устаревших цен на сайте.</p><a className="coffee-primary" href="https://vk.ru/molniya26cafe" target="_blank" rel="noreferrer">ОТКРЫТЬ МЕНЮ И НОВОСТИ <ArrowUpRight size={17}/></a></div><div className="coffee-menu-card"><div className="coffee-menu-icon"><Zap size={42} fill="currentColor"/></div><strong>COFFEE BY МОЛНИЯ</strong><span>МЕНЮ · АКЦИИ · ОБНОВЛЕНИЯ</span><small>В официальном сообществе ВКонтакте</small></div></section>
    <section className="coffee-contact"><span>04 / ДО ВСТРЕЧИ</span><h2>ЗАХОДИ.<br/><em>БУДЕМ РАДЫ.</em></h2><p>Следи за новостями кофейни, смотри актуальную информацию и фотографии в нашем сообществе.</p><a href="https://vk.ru/molniya26cafe" target="_blank" rel="noreferrer">КОФЕЙНЯ «МОЛНИЯ» ВО ВКонтакте <ArrowUpRight size={17}/></a></section>
    <footer className="footer"><a className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><div className="socials"><a href="https://vk.ru/molniya26cafe" target="_blank" rel="noreferrer">VK</a><a href="mailto:info@molniya26.ru">EMAIL</a></div><small>© МОЛНИЯ · COFFEE</small></footer>
  </main>;
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <header className="header">
        <a className="brand" href="/" aria-label="Молния — главная"><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="/sport" onClick={() => setMenuOpen(false)}>SPORT</a><a href="/media" onClick={() => setMenuOpen(false)}>MEDIA</a><a href="/coffee" onClick={() => setMenuOpen(false)}>COFFEE</a><a href="/people" onClick={() => setMenuOpen(false)}>PEOPLE</a><a href="/partners" onClick={() => setMenuOpen(false)}>PARTNERS</a>
        </nav>
        <a className="header-demo-cta" href="/demo">ДЕМО</a>
        <a className="header-cta" href="/register">ЛИЧНЫЙ КАБИНЕТ <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <section className="hero"><div className="hero-topline"><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><span className="live"><i /> ДВИЖЕНИЕ НЕ ОСТАНАВЛИВАЕТСЯ</span></div><div className="hero-title-wrap"><p className="eyebrow">СПОРТ · МЕДИА · ГОРОД · СООБЩЕСТВО</p><h1>ЭТО<br /><span>МОЛНИЯ</span><b>↗</b></h1></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=2000&q=85" alt="Бегуны на спортивном забеге" /><div className="image-shade" /><div className="hero-sticker"><span>БЕГИ</span><Zap size={27} fill="currentColor" /><span>С НАМИ</span></div><div className="hero-caption"><span>01 / 05</span><span>КАЖДЫЙ ШАГ — ЧАСТЬ БОЛЬШЕГО</span></div></div><div className="hero-bottom"><p>Городская платформа, которая объединяет людей, события, истории и инициативы Железногорска.</p><a href="#about" className="round-link"><ArrowDownRight /></a><span className="vertical-note">SCROLL TO EXPLORE</span></div></section>
      <section className="ticker" aria-label="Основные направления Молнии">
        <div className="ticker-track">
          <div className="ticker-group"><span>PEOPLE</span><i>✳</i><span>SPORT</span><i>✳</i><span>MEDIA</span><i>✳</i><span>COMMUNITY</span><i>✳</i><span>PEOPLE</span><i>✳</i><span>SPORT</span><i>✳</i><span>MEDIA</span><i>✳</i><span>COMMUNITY</span><i>✳</i></div>
          <div className="ticker-group" aria-hidden="true"><span>PEOPLE</span><i>✳</i><span>SPORT</span><i>✳</i><span>MEDIA</span><i>✳</i><span>COMMUNITY</span><i>✳</i><span>PEOPLE</span><i>✳</i><span>SPORT</span><i>✳</i><span>MEDIA</span><i>✳</i><span>COMMUNITY</span><i>✳</i></div>
        </div>
      </section>
      <section className="intro section" id="about"><div className="section-kicker"><span>01 — О НАС</span><span>НЕ ПРОСТО СПОРТ</span></div><div className="intro-grid"><h2>ГОРОД<br />В <em>ДВИЖЕНИИ.</em></h2><div className="intro-copy"><p>«Молния» — это больше, чем спортивные старты. Это люди, которые поддерживают друг друга, открывают новые возможности и меняют город к лучшему.</p><a className="text-link" href="#partners-content">ПОЗНАКОМИТЬСЯ С НАМИ <ArrowUpRight size={17} /></a></div></div></section>
      <section className="sport section" id="sport"><div className="section-kicker"><span>02 — SPORT</span><span>ВЫХОДИ НА СТАРТ</span></div><div className="sport-panel"><img src="https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=1800&q=85" alt="Спортсмены бегут по трассе" /><div className="sport-overlay" /><div className="sport-content"><span className="tag">ТВОЙ СЛЕДУЮЩИЙ ШАГ</span><h2>СПОРТ —<br /><em>ЧАСТЬ ИСТОРИИ.</em></h2><p>Календарь событий, информация об участии, история стартов и спортивные результаты — в одном месте.</p><a className="lime-button" href="/sport">ОТКРЫТЬ SPORT <ArrowUpRight size={17} /></a></div><span className="sport-number">01</span></div><div className="feature-row"><div><strong>СТАРТЫ</strong><span>События для разных уровней подготовки</span></div><div><strong>РЕЗУЛЬТАТЫ</strong><span>Протоколы и история выступлений</span></div><div><strong>СООБЩЕСТВО</strong><span>Люди, которые бегут рядом</span></div></div></section>
      <section className="departments section"><div className="section-kicker"><span>03 — НАШ МИР</span><span>БОЛЬШЕ, ЧЕМ ФИНИШ</span></div><div className="department-grid"><a className="department media-card" href="/media"><span className="department-index">01 / STORIES</span><div><h3>MEDIA<span>↗</span></h3><p>Истории, эмоции и моменты, которые хочется сохранить.</p></div></a><a className="department coffee-card" href="/coffee"><span className="department-index">02 / COFFEE</span><div><h3>COFFEE<span>↗</span></h3><p>Место встретиться, выдохнуть и зарядиться энергией.</p></div></a><a className="department community-card" href="/people"><span className="department-index">03 / PEOPLE</span><div><h3>COMMUNITY<span>↗</span></h3><p>Волонтёры и люди, благодаря которым всё возможно.</p></div></a><a className="department partners-card" href="#partners-content"><span className="department-index">04 / TOGETHER</span><div><h3>PARTNERS<span>↗</span></h3><p>Объединяем усилия и создаём проекты вместе.</p></div></a></div></section>
      <section className="content-section section" id="media-content"><div className="section-kicker"><span>04 — MEDIA</span><span>СПОРТИВНЫЙ ОНЛАЙН-ЖУРНАЛ</span></div><div className="content-intro"><div><span className="tag">ЧИТАЕТ ВЕСЬ ГОРОД</span><h2>ИСТОРИИ,<br/><em>КОТОРЫЕ ДВИЖУТ.</em></h2></div><p>Журнал «Молния» рассказывает о спортивной жизни Железногорска, Красноярска и ближайших городов: анонсы, репортажи, фотографии, видеоотчёты и истории участников.</p></div><div className="media-topics"><article><span>01 / ДАЙДЖЕСТ</span><h3>Спортивные новости</h3><p>Анонсы предстоящих событий и отчёты о прошедших соревнованиях.</p></article><article><span>02 / ЛЮДИ</span><h3>Истории участников</h3><p>Личный опыт, впечатления, достижения спортсменов и разговоры с интересными людьми.</p></article><article><span>03 / РЕПОРТАЖИ</span><h3>Фото и видео</h3><p>Материалы с места событий, фотоподборки, видео и специальные проекты.</p></article><article><span>04 / ИСТОРИЯ</span><h3>Журнал с 2015 года</h3><p>Первая публикация в сообществе вышла 25 мая 2015 года. История проекта и архив материалов будут собраны здесь.</p></article></div><a className="text-link" href="/media">ОТКРЫТЬ ОТДЕЛЬНУЮ СТРАНИЦУ MEDIA <ArrowUpRight size={17}/></a></section>
      <section className="content-section section" id="partners-content"><div className="section-kicker"><span>05 — PARTNERS</span><span>АНО ФСО «МОЛНИЯ»</span></div><div className="content-intro"><div><span className="tag">СПОРТ. ЛЮДИ. ГОРОД.</span><h2>ОБЪЕДИНЯЕМ<br/><em>ВОКРУГ ДВИЖЕНИЯ.</em></h2></div><p>«Молния» — автономная некоммерческая организация, которая развивает любительский спорт, создаёт спортивные события, освещает жизнь города и привлекает людей к совместным инициативам.</p></div><div className="partner-facts"><div><strong>МИССИЯ</strong><p>Объединять людей, которым близки здоровый образ жизни, совместное развитие, общение и самореализация.</p></div><div><strong>НАПРАВЛЕНИЯ</strong><p>Спортивные мероприятия, медийные проекты, волонтёрство и общественные инициативы.</p></div><div><strong>ГЕОГРАФИЯ</strong><p>Железногорск и ближайшие территории Красноярского края.</p></div><div><strong>ИСТОРИЯ</strong><p>Деятельность началась в 2015 году. Официальная регистрация организации состоялась 26 февраля 2018 года.</p></div></div><div className="partner-contact"><div><span className="tag">СОТРУДНИЧЕСТВО</span><h3>СОЗДАДИМ<br/>ЧТО-ТО <em>ВМЕСТЕ.</em></h3><p>Партнёрство в спортивных событиях, совместных проектах и поддержке городских инициатив.</p></div><div><a href="tel:+79131779379">+7 913 177-93-79</a><a href="mailto:info@molniya26.ru">info@molniya26.ru</a><a className="text-link" href="https://molniya26.ru/nko" target="_blank" rel="noreferrer">ОРГАНИЗАЦИЯ И ДОКУМЕНТЫ <ArrowUpRight size={17}/></a><a className="text-link" href="/partners">ПРЕЗЕНТАЦИЯ ДЛЯ ПАРТНЁРОВ <ArrowUpRight size={17}/></a></div></div></section>
      <section className="closing"><div className="closing-mark"><Zap size={34} fill="currentColor" /></div><p>МОЛНИЯ — ЭТО<br />ЛЮДИ И <em>ИДЕИ.</em></p><a href="/sport" className="lime-button">В SPORT <ArrowUpRight size={17} /></a></section><footer className="footer"><a className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor" /></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК, КРАСНОЯРСКИЙ КРАЙ</span><div className="socials"><a href="https://vk.ru/molniya26" aria-label="ВКонтакте"><span>VK</span></a><a href="https://molniya26.ru/" aria-label="Старый официальный сайт"><ArrowUpRight size={17}/></a></div><small>© МОЛНИЯ · DIGITAL PLATFORM</small></footer>
    </main>
  );
}


function RegistrationPage() {
  const [mode, setMode] = useState('signup');
  const [session, setSession] = useState(null);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !session?.user) {
      setEvents([]);
      setRegistrations([]);
      return;
    }
    let active = true;
    const load = async () => {
      const [{ data: eventRows, error: eventError }, { data: registrationRows }] = await Promise.all([
        supabase.from('events').select('id,title,description,starts_at,location').eq('status', 'published').order('starts_at', { ascending: true }),
        supabase.from('registrations').select('id,event_id,full_name,status,created_at').order('created_at', { ascending: false })
      ]);
      if (!active) return;
      if (eventError) setError('Не удалось загрузить список стартов. Проверьте настройки базы данных.');
      setEvents(eventRows || []);
      setRegistrations(registrationRows || []);
      if (eventRows?.length && !selectedEvent) setSelectedEvent(eventRows[0].id);
      setFullName(session.user.user_metadata?.full_name || '');
      setEmail(session.user.email || '');
    };
    load();
    return () => { active = false; };
  }, [session]);

  const handleAuth = async (event) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() } }
        });
        if (authError) throw authError;
        if (data.session) setMessage('Аккаунт создан. Добро пожаловать в «Молнию»!');
        else setMessage('Почти готово! Проверьте почту и подтвердите регистрацию, затем войдите в аккаунт.');
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        setMessage('Вы успешно вошли в аккаунт.');
      }
    } catch (e) {
      setError(e.message || 'Не удалось выполнить действие. Попробуйте ещё раз.');
    } finally { setBusy(false); }
  };

  const handleRegistration = async (event) => {
    event.preventDefault();
    if (!supabase || !session?.user || !selectedEvent) return;
    setBusy(true); setError(''); setMessage('');
    try {
      const { error: insertError } = await supabase.from('registrations').insert({
        event_id: selectedEvent,
        user_id: session.user.id,
        full_name: fullName.trim(),
        email: session.user.email
      });
      if (insertError) throw insertError;
      setMessage('Заявка отправлена! Её статус появится в личном кабинете.');
      const { data } = await supabase.from('registrations').select('id,event_id,full_name,status,created_at').order('created_at', { ascending: false });
      setRegistrations(data || []);
    } catch (e) {
      setError(e.code === '23505' ? 'Вы уже зарегистрированы на этот старт.' : (e.message || 'Не удалось отправить заявку.'));
    } finally { setBusy(false); }
  };

  const shell = { minHeight: '100vh', background: '#f5f4f0', color: '#171717', padding: '28px 6vw 80px', fontFamily: 'inherit' };
  const panel = { maxWidth: 720, margin: '54px auto 0', background: '#fff', borderRadius: 4, padding: 'clamp(24px,5vw,52px)', boxShadow: '0 16px 55px rgba(0,0,0,.06)' };
  const field = { display: 'block', width: '100%', boxSizing: 'border-box', marginTop: 8, marginBottom: 20, padding: '15px 14px', border: '1px solid #d8d8d3', borderRadius: 3, background: '#fff', color: '#171717', font: 'inherit' };
  const button = { border: 0, borderRadius: 3, padding: '16px 22px', background: '#f0d51b', color: '#171717', fontWeight: 800, letterSpacing: '.04em', cursor: 'pointer', width: '100%' };
  return <main style={shell}>
    <a className="brand" href="/" style={{ color: '#171717', textDecoration: 'none' }}><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
    <div style={panel}>
      <a href="/sport" style={{ color: '#656565', textDecoration: 'none', fontSize: 12, letterSpacing: '.08em' }}>← НАЗАД В SPORT</a>
      <div style={{ marginTop: 34, color: '#6e60c8', fontSize: 12, fontWeight: 800, letterSpacing: '.12em' }}>МОЛНИЯ / ЛИЧНЫЙ КАБИНЕТ</div>
      <h1 style={{ fontSize: 'clamp(38px,7vw,68px)', lineHeight: .98, letterSpacing: '-.05em', margin: '16px 0' }}>{session ? <>ТВОИ<br/><em>СТАРТЫ.</em></> : <>БУДЬ<br/><em>В ДВИЖЕНИИ.</em></>}</h1>
      <p style={{ color: '#666', lineHeight: 1.65, marginBottom: 28 }}>{session ? 'Вы вошли в систему. Выбирайте опубликованный старт и отправляйте заявку.' : 'Создай аккаунт участника, чтобы регистрироваться на события «Молнии» и следить за своими заявками.'}</p>
      {!isSupabaseConfigured ? <div style={{ padding: 18, background: '#fff6d8', borderLeft: '4px solid #e4c51b', lineHeight: 1.6 }}>
        <strong>Регистрация пока не подключена к базе данных.</strong><br/>Нужно создать проект Supabase и добавить его Project URL и публичный ключ в настройки переменных окружения Vercel. После этого форма начнёт работать с реальными аккаунтами.
      </div> : !session ? <>
        <div style={{ display: 'flex', gap: 10, borderBottom: '1px solid #e5e5e1', marginBottom: 26 }}>
          <button type="button" onClick={() => {setMode('signup');setError('');setMessage('');}} style={{ padding: '12px 4px', border: 0, borderBottom: mode === 'signup' ? '3px solid #f0d51b' : '3px solid transparent', background: 'none', fontWeight: 800, cursor: 'pointer' }}>СОЗДАТЬ АККАУНТ</button>
          <button type="button" onClick={() => {setMode('login');setError('');setMessage('');}} style={{ padding: '12px 4px', border: 0, borderBottom: mode === 'login' ? '3px solid #f0d51b' : '3px solid transparent', background: 'none', fontWeight: 800, cursor: 'pointer' }}>ВОЙТИ</button>
        </div>
        <form onSubmit={handleAuth}>
          {mode === 'signup' && <><label>ИМЯ И ФАМИЛИЯ<input required value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Как к вам обращаться" style={field}/></label></>}
          <label>ЭЛЕКТРОННАЯ ПОЧТА<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" style={field}/></label>
          <label>ПАРОЛЬ<input required type="password" minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Не менее 8 символов" style={field}/></label>
          <button disabled={busy} style={{...button, opacity: busy ? .65 : 1}}>{busy ? 'ПОДОЖДИТЕ…' : mode === 'signup' ? 'СОЗДАТЬ АККАУНТ' : 'ВОЙТИ В АККАУНТ'}</button>
        </form>
      </> : <>
        <div style={{ padding: 16, background: '#f4f2ff', marginBottom: 24, lineHeight: 1.5 }}>
          <strong>{session.user.email}</strong><br/><button type="button" onClick={async()=>{await supabase.auth.signOut();setMessage('Вы вышли из аккаунта.');}} style={{ marginTop: 8, padding: 0, border: 0, background: 'none', color: '#6556bd', textDecoration: 'underline', cursor: 'pointer' }}>Выйти</button>
        </div>
        <form onSubmit={handleRegistration}>
          <label>ИМЯ И ФАМИЛИЯ<input required value={fullName} onChange={e=>setFullName(e.target.value)} style={field}/></label>
          <label>ВЫБЕРИТЕ СТАРТ<select required value={selectedEvent} onChange={e=>setSelectedEvent(e.target.value)} style={field}><option value="">Выберите событие</option>{events.map(item=><option key={item.id} value={item.id}>{item.title}{item.starts_at ? ' — '+new Date(item.starts_at+'T00:00:00').toLocaleDateString('ru-RU') : ''}</option>)}</select></label>
          {events.length === 0 && <p style={{ color: '#777', lineHeight: 1.6 }}>Сейчас нет опубликованных событий для регистрации. Когда организаторы добавят старт в календарь, он появится здесь.</p>}
          <button disabled={busy || !events.length} style={{...button, opacity: busy || !events.length ? .55 : 1}}>{busy ? 'ОТПРАВЛЯЕМ…' : 'ОТПРАВИТЬ ЗАЯВКУ'}</button>
        </form>
        <div style={{ marginTop: 38 }}>
          <h2 style={{ fontSize: 23, letterSpacing: '-.03em' }}>МОИ ЗАЯВКИ</h2>
          {registrations.length ? registrations.map(item=><div key={item.id} style={{ padding: '16px 0', borderTop: '1px solid #e8e8e4' }}><strong>{events.find(ev=>ev.id===item.event_id)?.title || 'Спортивный старт'}</strong><div style={{ color: '#777', marginTop: 6, fontSize: 13 }}>Статус: {item.status === 'confirmed' ? 'Подтверждена' : item.status === 'cancelled' ? 'Отменена' : 'Ожидает подтверждения'}</div></div>) : <p style={{ color: '#777' }}>Пока нет отправленных заявок.</p>}
        </div>      </>}
      {message && <p role="status" style={{ marginTop: 20, padding: 14, background: '#eef7ed', color: '#285d2c', lineHeight: 1.5 }}>{message}</p>}
      {error && <p role="alert" style={{ marginTop: 20, padding: 14, background: '#fff0ed', color: '#9a3525', lineHeight: 1.5 }}>{error}</p>}
    </div>
    <footer style={{ maxWidth: 720, margin: '30px auto', display: 'flex', justifyContent: 'space-between', color: '#777', fontSize: 11, letterSpacing: '.08em' }}><span>ЖЕЛЕЗНОГОРСК · МОЛНИЯ</span><span>© DIGITAL PLATFORM</span></footer>
  </main>;
}


function OrganizerPage() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [events, setEvents] = useState([]);
  const [counts, setCounts] = useState({});
  const [registrationStats, setRegistrationStats] = useState({});
  const [expandedEventId, setExpandedEventId] = useState(null);
  const [registrationsByEvent, setRegistrationsByEvent] = useState({});
  const [loadingRegistrationsId, setLoadingRegistrationsId] = useState(null);
  const [changingRegistrationId, setChangingRegistrationId] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', description: '', starts_at: '', location: '' });
  const [editingEventId, setEditingEventId] = useState(null);
  const [editEvent, setEditEvent] = useState({ title: '', description: '', starts_at: '', location: '' });
  const [savingEdit, setSavingEdit] = useState(false);
  const [changingPublicationId, setChangingPublicationId] = useState(null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setProfile(null);
      setEvents([]);
      setCounts({});
      setError('');
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !session?.user) return;
    let active = true;
    const load = async () => {
      setError('');
      const { data: profileRow, error: profileError } = await supabase
        .from('profiles').select('id,full_name,role').eq('id', session.user.id).single();
      if (!active) return;
      if (profileError) { setError('Не удалось проверить права доступа: ' + profileError.message); return; }
      setProfile(profileRow);
      if (!['organizer', 'admin'].includes(profileRow.role)) return;
      const { data: eventRows, error: eventError } = await supabase
        .from('events').select('id,title,description,starts_at,location,status,created_by').order('created_at', { ascending: false });
      if (!active) return;
      if (eventError) { setError('Не удалось загрузить мероприятия: ' + eventError.message); return; }
      setEvents(eventRows || []);
      const results = await Promise.all((eventRows || []).map(async item => {
        const { data: registrationRows, error: registrationError } = await supabase
          .from('registrations')
          .select('status')
          .eq('event_id', item.id);
        if (registrationError) {
          return { eventId: item.id, stats: { total: 0, pending: 0, confirmed: 0, cancelled: 0 }, error: registrationError.message };
        }
        const rows = registrationRows || [];
        return {
          eventId: item.id,
          stats: {
            total: rows.length,
            pending: rows.filter(row => row.status === 'pending').length,
            confirmed: rows.filter(row => row.status === 'confirmed').length,
            cancelled: rows.filter(row => row.status === 'cancelled').length
          },
          error: null
        };
      }));
      if (!active) return;
      setRegistrationStats(Object.fromEntries(results.map(item => [item.eventId, item.stats])));
      setCounts(Object.fromEntries(results.map(item => [item.eventId, item.stats.total])));
      const countErrors = results.filter(item => item.error);
      if (countErrors.length) {
        setError('Не удалось загрузить статистику заявок: ' + countErrors[0].error);
      }
    };
    load();
    return () => { active = false; };
  }, [session]);

  const handleLoadRegistrations = async eventId => {
    if (!supabase || !eventId) return;
    if (expandedEventId === eventId) {
      setExpandedEventId(null);
      return;
    }
    setExpandedEventId(eventId);
    setLoadingRegistrationsId(eventId);
    setError('');
    const { data, error: registrationsError } = await supabase
      .from('registrations')
      .select('id,event_id,user_id,full_name,email,status,created_at')
      .eq('event_id', eventId)
      .order('created_at', { ascending: false });
    if (registrationsError) {
      setError('Не удалось загрузить список заявок: ' + registrationsError.message);
    } else {
      setRegistrationsByEvent(current => ({ ...current, [eventId]: data || [] }));
    }
    setLoadingRegistrationsId(null);
  };

  const handleExportRegistrations = (item) => {
    const rows = registrationsByEvent[item.id] || [];
    if (!rows.length) {
      setMessage('Пока нет заявок для выгрузки.');
      return;
    }
    const csvCell = value => '"' + String(value ?? '').replace(/"/g, '""') + '"';
    const statusLabels = {
      pending: 'Ожидает подтверждения',
      confirmed: 'Подтверждена',
      cancelled: 'Отклонена'
    };
    const csvRows = [
      ['Имя и фамилия', 'Электронная почта', 'Статус заявки', 'Дата регистрации'],
      ...rows.map(registration => [
        registration.full_name || 'Имя не указано',
        registration.email || '',
        statusLabels[registration.status] || registration.status || '',
        registration.created_at ? new Date(registration.created_at).toLocaleString('ru-RU') : ''
      ])
    ];
    const csv = '\uFEFF' + csvRows.map(row => row.map(csvCell).join(';')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeTitle = (item.title || 'meropriyatie').replace(/[\\/:*?"<>|]+/g, '-').trim();
    link.href = url;
    link.download = 'molniya-zayavki-' + (safeTitle || 'meropriyatie') + '.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setMessage('Список заявок выгружен в CSV-файл.');
  };

  const handleRegistrationStatus = async (registrationId, eventId, status) => {
    if (!supabase || !registrationId) return;
    setChangingRegistrationId(registrationId);
    setError('');
    setMessage('');
    const { error: statusError } = await supabase.rpc('set_registration_status', {
      p_registration_id: registrationId,
      p_status: status
    });
    if (statusError) {
      setError('Не удалось изменить статус заявки: ' + statusError.message);
    } else {
      setRegistrationsByEvent(current => ({
        ...current,
        [eventId]: (current[eventId] || []).map(item =>
          item.id === registrationId ? { ...item, status } : item
        )
      }));
      setRegistrationStats(current => {
        const previous = current[eventId] || { total: 0, pending: 0, confirmed: 0, cancelled: 0 };
        const updated = { ...previous };
        if (previous[status] !== undefined) updated[status] += 1;
        if (previous.pending > 0) updated.pending -= 1;
        return { ...current, [eventId]: updated };
      });
      setMessage(status === 'confirmed' ? 'Заявка подтверждена.' : 'Заявка отклонена.');
    }
    setChangingRegistrationId(null);
  };

  const handleLogin = async event => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setError(''); setMessage('');
    const { error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (loginError) setError(loginError.message);
    else setMessage('Вход выполнен.');
    setBusy(false);
  };

  const handleCreateEvent = async event => {
    event.preventDefault();
    if (!supabase || !session?.user) return;
    setCreating(true); setError(''); setMessage('');
    const transliteration = {
      а:'a', б:'b', в:'v', г:'g', д:'d', е:'e', ё:'yo', ж:'zh', з:'z', и:'i', й:'y',
      к:'k', л:'l', м:'m', н:'n', о:'o', п:'p', р:'r', с:'s', т:'t', у:'u', ф:'f',
      х:'h', ц:'ts', ч:'ch', ш:'sh', щ:'sch', ъ:'', ы:'y', ь:'', э:'e', ю:'yu', я:'ya'
    };
    const baseSlug = newEvent.title.trim().toLocaleLowerCase('ru')
      .replace(/[а-яё]/g, char => transliteration[char] ?? '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'event';
    const slug = baseSlug + '-' + Date.now().toString(36);
    try {
      const { data, error: insertError } = await supabase.from('events').insert({
        slug,
        title: newEvent.title.trim(),
        description: newEvent.description.trim() || null,
        starts_at: newEvent.starts_at || null,
        location: newEvent.location.trim() || null,
        status: 'draft',
        created_by: session.user.id
      }).select('id,title,starts_at,location,status,created_by').single();
      if (insertError) throw insertError;
      setEvents(current => [data, ...current]);
      setCounts(current => ({ ...current, [data.id]: 0 }));
      setNewEvent({ title: '', description: '', starts_at: '', location: '' });
      setShowCreateForm(false);
      setMessage('Черновик мероприятия создан. Он пока не виден участникам.');
    } catch (e) {
      setError(e.message || 'Не удалось создать мероприятие. Попробуйте ещё раз.');
    } finally {
      setCreating(false);
    }
  };

  const handleEditEvent = async event => {
    event.preventDefault();
    if (!supabase || !editingEventId) return;
    setSavingEdit(true); setError(''); setMessage('');
    try {
      const { data, error: updateError } = await supabase.from('events').update({
        title: editEvent.title.trim(),
        description: editEvent.description.trim() || null,
        starts_at: editEvent.starts_at || null,
        location: editEvent.location.trim() || null
      }).eq('id', editingEventId).select('id,title,description,starts_at,location,status,created_by').single();
      if (updateError) throw updateError;
      setEvents(current => current.map(item => item.id === data.id ? data : item));
      setEditingEventId(null);
      setMessage('Изменения мероприятия сохранены.');
    } catch (e) {
      setError(e.message || 'Не удалось сохранить изменения. Попробуйте ещё раз.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handlePublication = async (item, publish) => {
    if (!supabase || !item?.id) return;
    setChangingPublicationId(item.id);
    setError('');
    setMessage('');
    try {
      const { error: publicationError } = await supabase.rpc('set_event_publication', {
        p_event_id: item.id,
        p_publish: publish
      });
      if (publicationError) throw publicationError;
      setEvents(current => current.map(event => event.id === item.id
        ? { ...event, status: publish ? 'published' : 'draft' }
        : event
      ));
      setMessage(publish
        ? 'Мероприятие опубликовано. Теперь оно доступно участникам.'
        : 'Публикация снята. Мероприятие снова стало черновиком.');
    } catch (e) {
      setError(e.message || 'Не удалось изменить публикацию. Попробуйте ещё раз.');
    } finally {
      setChangingPublicationId(null);
    }
  };

  const shell = { minHeight: '100vh', background: '#101426', color: '#f7f7fb', padding: '28px 6vw 80px', fontFamily: 'inherit' };
  const panel = { maxWidth: 1050, margin: '48px auto 0', background: '#191f36', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12, padding: 'clamp(22px,4vw,42px)' };
  const field = { display: 'block', width: '100%', boxSizing: 'border-box', marginTop: 8, marginBottom: 18, padding: 14, border: '1px solid #444b68', borderRadius: 6, background: '#101426', color: '#fff', font: 'inherit' };
  const button = { border: 0, borderRadius: 6, padding: '15px 20px', background: '#f5d547', color: '#171717', fontWeight: 800, cursor: 'pointer' };
  return <main style={shell}>
    <a className="brand" href="/" style={{ color: '#fff', textDecoration: 'none' }}><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
    <div style={panel}>
      <div style={{ color: '#a99cff', fontSize: 12, fontWeight: 800, letterSpacing: '.14em' }}>МОЛНИЯ / СЛУЖЕБНЫЙ РАЗДЕЛ</div>
      <h1 style={{ fontSize: 'clamp(38px,7vw,68px)', lineHeight: .98, letterSpacing: '-.05em', margin: '18px 0' }}>КАБИНЕТ<br/><span style={{ color: '#f5d547' }}>ОРГАНИЗАТОРА.</span></h1>
      {!isSupabaseConfigured ? <p>Подключение к базе данных пока недоступно.</p> : !session ? <>
        <p style={{ color: '#c4c7d7', lineHeight: 1.6 }}>Войдите под личной учётной записью, выданной главным администратором «Молнии».</p>
        <form onSubmit={handleLogin} style={{ maxWidth: 480 }}>
          <label>ЭЛЕКТРОННАЯ ПОЧТА<input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} style={field}/></label>
          <label>ПАРОЛЬ<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} style={field}/></label>
          <button disabled={busy} style={{...button, width:'100%', opacity:busy ? 0.65 : 1}}>{busy ? 'ВХОД…' : 'ВОЙТИ В КАБИНЕТ'}</button>
        </form>
      </> : <>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:16, flexWrap:'wrap', margin:'26px 0', padding:18, background:'#222a46', borderRadius:8 }}>
          <div><strong>{profile?.full_name || session.user.email}</strong><div style={{ color:'#b9bfd4', fontSize:13, marginTop:5 }}>{session.user.email} · {profile?.role || 'проверка доступа'}</div></div>
          <button type="button" onClick={()=>supabase.auth.signOut()} style={{...button, background:'#a99cff'}}>ВЫЙТИ</button>
        </div>
        {profile && !['organizer','admin'].includes(profile.role) ? <p style={{ padding:18, background:'#3b2940', borderRadius:8, lineHeight:1.6 }}>У этой учётной записи нет доступа к кабинету организатора. Обратитесь к главному администратору.</p> : profile ? <>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'end', gap:16, flexWrap:'wrap' }}>
            <div><div style={{ color:'#a99cff', fontSize:12, letterSpacing:'.12em' }}>ВАША РАБОЧАЯ ОБЛАСТЬ</div><h2 style={{ fontSize:28, margin:'8px 0' }}>Мероприятия</h2></div>
            <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' }}>
              <div style={{ color:'#c4c7d7', fontSize:13 }}>Всего доступно: <strong style={{ color:'#f5d547' }}>{events.length}</strong></div>
              <button type="button" onClick={()=>{setShowCreateForm(value=>!value);setError('');setMessage('');}} style={{...button, background:'#f5d547'}}>{showCreateForm ? 'ЗАКРЫТЬ ФОРМУ' : '+ СОЗДАТЬ МЕРОПРИЯТИЕ'}</button>
            </div>
          </div>
          {showCreateForm && <form onSubmit={handleCreateEvent} style={{ marginTop:22, padding:22, background:'#222a46', border:'1px solid #414966', borderRadius:8 }}>
            <div style={{ color:'#a99cff', fontSize:12, fontWeight:800, letterSpacing:'.12em', marginBottom:14 }}>НОВОЕ МЕРОПРИЯТИЕ / ЧЕРНОВИК</div>
            <label style={{display:'block', marginBottom:14, color:'#e6e8f2', fontSize:13}}>НАЗВАНИЕ МЕРОПРИЯТИЯ
              <input required maxLength={140} value={newEvent.title} onChange={e=>setNewEvent(current=>({...current,title:e.target.value}))} placeholder="Например, Городской спортивный праздник" style={field}/>
            </label>
            <label style={{display:'block', marginBottom:14, color:'#e6e8f2', fontSize:13}}>ДАТА ПРОВЕДЕНИЯ
              <input type="date" value={newEvent.starts_at} onChange={e=>setNewEvent(current=>({...current,starts_at:e.target.value}))} style={field}/>
            </label>
            <label style={{display:'block', marginBottom:14, color:'#e6e8f2', fontSize:13}}>МЕСТО ПРОВЕДЕНИЯ
              <input maxLength={180} value={newEvent.location} onChange={e=>setNewEvent(current=>({...current,location:e.target.value}))} placeholder="Город, площадка или адрес" style={field}/>
            </label>
            <label style={{display:'block', marginBottom:16, color:'#e6e8f2', fontSize:13}}>ОПИСАНИЕ
              <textarea rows={4} maxLength={3000} value={newEvent.description} onChange={e=>setNewEvent(current=>({...current,description:e.target.value}))} placeholder="Кратко расскажите о мероприятии" style={{...field, resize:'vertical'}}/>
            </label>
            <div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap'}}>
              <button type="submit" disabled={creating} style={{...button,opacity:creating ? 0.65 : 1}}>{creating ? 'СОХРАНЯЕМ…' : 'СОХРАНИТЬ ЧЕРНОВИК'}</button>
              <span style={{color:'#b9bfd4',fontSize:12}}>Черновик не отображается в открытой регистрации.</span>
            </div>          </form>}
          {editingEventId && <form onSubmit={handleEditEvent} style={{ marginTop:22, padding:22, background:'#222a46', border:'1px solid #a99cff', borderRadius:8 }}>
            <div style={{ color:'#a99cff', fontSize:12, fontWeight:800, letterSpacing:'.12em', marginBottom:14 }}>РЕДАКТИРОВАНИЕ МЕРОПРИЯТИЯ</div>
            <label style={{display:'block', marginBottom:14, color:'#e6e8f2', fontSize:13}}>НАЗВАНИЕ МЕРОПРИЯТИЯ
              <input required maxLength={140} value={editEvent.title} onChange={e=>setEditEvent(current=>({...current,title:e.target.value}))} style={field}/>
            </label>
            <label style={{display:'block', marginBottom:14, color:'#e6e8f2', fontSize:13}}>ДАТА ПРОВЕДЕНИЯ
              <input type="date" value={editEvent.starts_at} onChange={e=>setEditEvent(current=>({...current,starts_at:e.target.value}))} style={field}/>
            </label>
            <label style={{display:'block', marginBottom:14, color:'#e6e8f2', fontSize:13}}>МЕСТО ПРОВЕДЕНИЯ
              <input maxLength={180} value={editEvent.location} onChange={e=>setEditEvent(current=>({...current,location:e.target.value}))} placeholder="Город, площадка или адрес" style={field}/>
            </label>
            <label style={{display:'block', marginBottom:16, color:'#e6e8f2', fontSize:13}}>ОПИСАНИЕ
              <textarea rows={4} maxLength={3000} value={editEvent.description} onChange={e=>setEditEvent(current=>({...current,description:e.target.value}))} placeholder="Кратко расскажите о мероприятии" style={{...field, resize:'vertical'}}/>
            </label>
            <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
              <button type="submit" disabled={savingEdit} style={{...button,opacity:savingEdit ? .65 : 1}}>{savingEdit ? 'СОХРАНЯЕМ…' : 'СОХРАНИТЬ ИЗМЕНЕНИЯ'}</button>
              <button type="button" onClick={()=>setEditingEventId(null)} style={{...button,background:'#a99cff'}}>ОТМЕНИТЬ</button>
            </div>
          </form>}
          {events.length ? <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:14, marginTop:22 }}>
            {events.map(item=><article key={item.id} style={{ padding:20, borderRadius:8, background:'#222a46', borderTop:'3px solid #a99cff' }}>
              <div style={{ color:'#f5d547', fontSize:11, fontWeight:800, letterSpacing:'.1em' }}>{item.status === 'published' ? 'ОПУБЛИКОВАНО' : item.status === 'finished' ? 'ЗАВЕРШЕНО' : 'ЧЕРНОВИК'}</div>
              <h3 style={{ fontSize:20, margin:'12px 0' }}>{item.title}</h3>
              <p style={{ color:'#c4c7d7', fontSize:13, lineHeight:1.6 }}>{item.starts_at ? new Date(item.starts_at+'T00:00:00').toLocaleDateString('ru-RU') : 'Дата не указана'}{item.location ? ' · '+item.location : ''}</p>
              <div style={{ borderTop:'1px solid #414966', paddingTop:12, color:'#c4c7d7', fontSize:13 }}>Заявок всего: <strong style={{ color:'#fff' }}>{counts[item.id] ?? '—'}</strong></div>
              {registrationStats[item.id] && <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:7,marginTop:10}}>
                <div style={{padding:9,background:'#171d32',borderRadius:6}}><strong style={{display:'block',fontSize:19,color:'#f5d547'}}>{registrationStats[item.id].pending}</strong><span style={{fontSize:10,color:'#c4c7d7'}}>ОЖИДАЮТ</span></div>
                <div style={{padding:9,background:'#171d32',borderRadius:6}}><strong style={{display:'block',fontSize:19,color:'#9bd7a6'}}>{registrationStats[item.id].confirmed}</strong><span style={{fontSize:10,color:'#c4c7d7'}}>ПРИНЯТЫ</span></div>
                <div style={{padding:9,background:'#171d32',borderRadius:6}}><strong style={{display:'block',fontSize:19,color:'#d99a58'}}>{registrationStats[item.id].cancelled}</strong><span style={{fontSize:10,color:'#c4c7d7'}}>ОТКЛОНЕНЫ</span></div>
              </div>}
              <button
                type="button"
                onClick={() => handleLoadRegistrations(item.id)}
                style={{...button,marginTop:12,width:'100%',background:'#414966',color:'#fff'}}
              >{loadingRegistrationsId === item.id ? 'ЗАГРУЖАЕМ…' : expandedEventId === item.id ? 'СКРЫТЬ ЗАЯВКИ' : 'ПОСМОТРЕТЬ ЗАЯВКИ'}</button>
              {expandedEventId === item.id && <div style={{marginTop:14,padding:14,background:'#171d32',borderRadius:8}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:12}}>
                  <div style={{fontSize:12,fontWeight:800,letterSpacing:'.1em',color:'#a99cff'}}>СПИСОК ЗАЯВОК</div>
                  {!loadingRegistrationsId && (registrationsByEvent[item.id] || []).length > 0 && <button type="button" onClick={() => handleExportRegistrations(item)} style={{...button,padding:'10px 12px',fontSize:11,background:'#9bd7a6'}}>СКАЧАТЬ CSV</button>}
                </div>
                {loadingRegistrationsId === item.id ? <p style={{color:'#c4c7d7',fontSize:13}}>Загружаем заявки…</p>
                  : (registrationsByEvent[item.id] || []).length === 0 ? <p style={{color:'#c4c7d7',fontSize:13}}>Пока нет заявок на это мероприятие.</p>
                  : (registrationsByEvent[item.id] || []).map(registration => <div key={registration.id} style={{padding:'12px 0',borderTop:'1px solid #414966'}}>
                    <strong style={{display:'block',fontSize:14}}>{registration.full_name || 'Имя не указано'}</strong>
                    {registration.email && <div style={{color:'#b9bfd4',fontSize:12,marginTop:4,overflowWrap:'anywhere'}}>{registration.email}</div>}
                    <div style={{color:registration.status === 'confirmed' ? '#b9f4c8' : registration.status === 'cancelled' ? '#ffb9a8' : '#f5d547',fontSize:12,marginTop:7}}>
                      {registration.status === 'confirmed' ? 'ПОДТВЕРЖДЕНА' : registration.status === 'cancelled' ? 'ОТКЛОНЕНА' : 'ОЖИДАЕТ ПОДТВЕРЖДЕНИЯ'}
                    </div>
                    {registration.status === 'pending' && <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:10}}>
                      <button type="button" disabled={changingRegistrationId === registration.id} onClick={() => handleRegistrationStatus(registration.id,item.id,'confirmed')} style={{...button,padding:'10px 12px',fontSize:11,background:'#9bd7a6',opacity:changingRegistrationId === registration.id ? .65 : 1}}>ПОДТВЕРДИТЬ</button>
                      <button type="button" disabled={changingRegistrationId === registration.id} onClick={() => handleRegistrationStatus(registration.id,item.id,'cancelled')} style={{...button,padding:'10px 12px',fontSize:11,background:'#d99a58',opacity:changingRegistrationId === registration.id ? .65 : 1}}>ОТКЛОНИТЬ</button>
                    </div>}
                  </div>)}
              </div>}
              <button type="button" onClick={()=>{setEditingEventId(item.id);setEditEvent({title:item.title || '',description:item.description || '',starts_at:item.starts_at || '',location:item.location || ''});setShowCreateForm(false);setError('');setMessage('');}} style={{...button,marginTop:14,width:'100%',background:'#a99cff'}}>РЕДАКТИРОВАТЬ</button>
              {item.status !== 'finished' && <button
                type="button"
                disabled={changingPublicationId === item.id}
                onClick={() => handlePublication(item, item.status !== 'published')}
                style={{...button,marginTop:10,width:'100%',background:item.status === 'published' ? '#d99a58' : '#f5d547',opacity:changingPublicationId === item.id ? .65 : 1}}
              >{changingPublicationId === item.id ? 'ОБНОВЛЯЕМ…' : item.status === 'published' ? 'СНЯТЬ С ПУБЛИКАЦИИ' : 'ОПУБЛИКОВАТЬ'}</button>}
            </article>)}
          </div> : <p style={{ marginTop:22, padding:20, background:'#222a46', borderRadius:8, color:'#c4c7d7', lineHeight:1.6 }}>Пока нет назначенных или созданных вами мероприятий. Когда администратор назначит вам старт, он появится здесь.</p>}
        </> : <p style={{ color:'#c4c7d7' }}>Проверяем права доступа…</p>}
      </>}
      {message && <p role="status" style={{ marginTop:20, color:'#b9f4c8' }}>{message}</p>}
      {error && <p role="alert" style={{ marginTop:20, padding:14, background:'#472b35', borderRadius:6, color:'#ffd0d0', lineHeight:1.5 }}>{error}</p>}
    </div>
    <footer style={{ maxWidth:1050, margin:'28px auto', color:'#aeb4ca', fontSize:11, letterSpacing:'.08em', display:'flex', justifyContent:'space-between' }}><span>ЖЕЛЕЗНОГОРСК · МОЛНИЯ</span><a href="/register" style={{ color:'#f5d547' }}>КАБИНЕТ УЧАСТНИКА ↗</a></footer>
  </main>;
}

export default App;