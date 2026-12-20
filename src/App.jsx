import { useState } from 'react';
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
    <header className="header"><a className="brand" href="/"><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><nav className="nav"><a href="/">ГЛАВНАЯ</a><a href="#calendar">КАЛЕНДАРЬ</a><a href="#archive">АРХИВ</a><a href="#pullup">ПОДТЯГИВАНИЕ</a></nav><a className="header-cta" href="tel:+79131779379">СВЯЗАТЬСЯ <ArrowUpRight size={15}/></a></header>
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
      <a className="header-cta" href="https://vk.ru/molniya26dobro" target="_blank" rel="noreferrer">ВОЛОНТЁРСТВО <ArrowUpRight size={15}/></a>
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
        <article><b>02</b><div><h3>ВОЛОНТЁР</h3><p>Помогай проводить события, встречать участников и делать городские проекты возможными.</p></div><a href="https://vk.ru/molniya26dobro" target="_blank" rel="noreferrer">В СООБЩЕСТВО <ArrowUpRight size={16}/></a></article>
        <article><b>03</b><div><h3>АВТОР ИЛИ ФОТОГРАФ</h3><p>Рассказывай о людях, снимай моменты и предлагай темы для журнала «Молния».</p></div><a href="/media">В MEDIA <ArrowUpRight size={16}/></a></article>
        <article><b>04</b><div><h3>ИНИЦИАТОР</h3><p>Приноси идеи и предлагай совместные проекты, которые могут быть полезны городу.</p></div><a href="/partners">К СОТРУДНИЧЕСТВУ <ArrowUpRight size={16}/></a></article>
      </div>
    </section>
    <section className="people-join" id="join"><span>04 / ПРИСОЕДИНЯЙСЯ</span><h2>ТВОЁ МЕСТО<br/><em>ЕСТЬ В КОМАНДЕ.</em></h2><p>Начни с того, что тебе интересно. Следи за новостями, выбирай события или напиши нам — будем рады знакомству.</p><div><a className="people-primary" href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">СООБЩЕСТВО «МОЛНИЯ» <ArrowUpRight size={16}/></a><a className="people-secondary" href="https://vk.ru/molniya26dobro" target="_blank" rel="noreferrer">СТАТЬ ВОЛОНТЁРОМ <ArrowUpRight size={16}/></a></div></section>
    <footer className="footer"><a className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a><span>ЖЕЛЕЗНОГОРСК · КРАСНОЯРСКИЙ КРАЙ</span><div className="socials"><a href="https://vk.ru/molniya26" target="_blank" rel="noreferrer">VK</a><a href="mailto:info@molniya26.ru">EMAIL</a></div><small>© МОЛНИЯ · PEOPLE</small></footer>
  </main>;
}

function CoffeePage() {
  return <main className="coffee-page">
    <header className="header">
      <a className="brand" href="/"><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span>МОЛНИЯ<span className="brand-dot">.</span></span></a>
      <nav className="nav"><a href="/">ГЛАВНАЯ</a><a href="/people">PEOPLE</a><a href="/sport">SPORT</a><a href="#about-coffee">О КОФЕЙНЕ</a><a href="#menu-info">МЕНЮ</a></nav>
      <a className="header-cta" href="https://vk.ru/molniya26cafe" target="_blank" rel="noreferrer">МЫ В VK <ArrowUpRight size={15}/></a>
    </header>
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
        <a className="header-cta" href="/sport#calendar">БЛИЖАЙШИЕ СТАРТЫ <ArrowUpRight size={15} /></a>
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

export default App;
