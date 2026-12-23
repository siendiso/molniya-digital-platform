import { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Clock3,
  MapPin, Trophy, UserRound, XCircle, Zap
} from 'lucide-react';
import './demo.css';

const demoEvents = [
  {
    id: 'demo-cosmos-2027',
    title: 'Пробег «День космонавтики»',
    date: '2027-04-11',
    location: 'Железногорск, городской маршрут',
    distance: '3 / 5 / 10 км',
    description: 'Весенний городской старт, посвящённый Дню космонавтики.',
    tag: 'БЛИЖАЙШИЙ БОЛЬШОЙ СТАРТ'
  },
  {
    id: 'demo-night-2027',
    title: 'Ночной забег «Сумеречные огни»',
    date: '2027-07-03',
    location: 'Железногорск, набережная',
    distance: '5 км',
    description: 'Летний вечерний забег в особенной атмосфере.',
    tag: 'ЛЕТНИЙ СТАРТ'
  },
  {
    id: 'demo-hour-2027',
    title: 'Часовой бег',
    date: '2027-08-08',
    location: 'Железногорск, стадион',
    distance: '60 минут',
    description: 'Проверь свою выносливость и узнай, какое расстояние тебе по силам.',
    tag: 'ЛИЧНЫЙ ВЫЗОВ'
  }
];

const initialApplications = [
  { id: 'demo-app-1', eventId: 'demo-cosmos-2027', status: 'confirmed', createdAt: '2026-12-12' },
  { id: 'demo-app-2', eventId: 'demo-night-2027', status: 'pending', createdAt: '2026-12-18' }
];

const statusLabels = {
  pending: 'ОЖИДАЕТ ПОДТВЕРЖДЕНИЯ',
  confirmed: 'ПОДТВЕРЖДЕНА',
  cancelled: 'ОТМЕНЕНА'
};

function formatDate(value) {
  return new Date(value + 'T00:00:00').toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
}

export default function DemoParticipantPage() {
  const [activeTab, setActiveTab] = useState('events');
  const [applications, setApplications] = useState(initialApplications);
  const [notice, setNotice] = useState('');
  const [showAll, setShowAll] = useState(false);

  const applicationsByEvent = useMemo(
    () => Object.fromEntries(applications.map(item => [item.eventId, item])),
    [applications]
  );

  const activeApplications = applications.filter(item => item.status !== 'cancelled');
  const confirmedCount = activeApplications.filter(item => item.status === 'confirmed').length;
  const pendingCount = activeApplications.filter(item => item.status === 'pending').length;

  const joinEvent = eventId => {
    if (applicationsByEvent[eventId] && applicationsByEvent[eventId].status !== 'cancelled') return;
    setApplications(current => [
      ...current.filter(item => item.eventId !== eventId),
      { id: 'demo-app-' + Date.now(), eventId, status: 'pending', createdAt: '2026-12-23' }
    ]);
    setNotice('Демо-заявка отправлена. Она появилась в разделе «Мои заявки».');
    setActiveTab('applications');
  };

  const cancelApplication = eventId => {
    setApplications(current => current.map(item =>
      item.eventId === eventId ? { ...item, status: 'cancelled' } : item
    ));
    setNotice('В демоверсии заявка отменена. Данные настоящих пользователей не затронуты.');
  };

  return (
    <main className="demo-page">
      <header className="demo-header">
        <a className="demo-brand" href="/">
          <span className="demo-brand-mark"><Zap size={19} fill="currentColor"/></span>
          <span>МОЛНИЯ<span>.</span></span>
        </a>
        <div className="demo-header-right">
          <span className="demo-mode-label">ДЕМОНСТРАЦИОННЫЙ РЕЖИМ</span>
          <a className="demo-exit" href="/">НА ГЛАВНУЮ <ArrowUpRight size={15}/></a>
        </div>
      </header>

      <section className="demo-intro">
        <a className="demo-back" href="/"><ArrowLeft size={15}/> НА ГЛАВНУЮ</a>
        <div className="demo-kicker">МОЛНИЯ / DIGITAL PLATFORM / DEMO</div>
        <div className="demo-title-row">
          <div>
            <div className="demo-role-chip"><UserRound size={14}/> ВЫ ВОШЛИ КАК УЧАСТНИК</div>
            <h1>ТВОЯ<br/><em>МОЛНИЯ.</em></h1>
            <p>Посмотри, как участник пользуется платформой: выбирает старты, отправляет заявки и следит за их статусом.</p>
          </div>
          <div className="demo-profile-card">
            <div className="demo-avatar">АМ</div>
            <div>
              <span>ДЕМО-ПРОФИЛЬ</span>
              <strong>Александр Морозов</strong>
              <small>Участник · Железногорск</small>
            </div>
            <span className="demo-profile-check"><CheckCircle2 size={17}/></span>
          </div>
        </div>
        <div className="demo-stats">
          <div><span>МОИ ЗАЯВКИ</span><strong>{activeApplications.length.toString().padStart(2, '0')}</strong></div>
          <div><span>ПОДТВЕРЖДЕНО</span><strong>{confirmedCount.toString().padStart(2, '0')}</strong></div>
          <div><span>ОЖИДАЮТ</span><strong>{pendingCount.toString().padStart(2, '0')}</strong></div>
          <div className="demo-stats-note"><Trophy size={18}/><span>Каждый старт —<br/>новая история.</span></div>
        </div>
      </section>

      <section className="demo-workspace">
        <div className="demo-section-head">
          <div><span>ЛИЧНЫЙ КАБИНЕТ / УЧАСТНИК</span><h2>ТВОЯ СПОРТИВНАЯ<br/><em>ИСТОРИЯ.</em></h2></div>
          <div className="demo-tabs" role="tablist" aria-label="Разделы демокабинета">
            <button type="button" className={activeTab === 'events' ? 'active' : ''} onClick={() => {setActiveTab('events');setNotice('');}}>МЕРОПРИЯТИЯ</button>
            <button type="button" className={activeTab === 'applications' ? 'active' : ''} onClick={() => {setActiveTab('applications');setNotice('');}}>МОИ ЗАЯВКИ <span>{activeApplications.length}</span></button>
          </div>
        </div>

        {notice && <div className="demo-notice" role="status"><CheckCircle2 size={17}/>{notice}</div>}

        {activeTab === 'events' ? (
          <div className="demo-event-grid">
            {demoEvents.map((event, index) => {
              const application = applicationsByEvent[event.id];
              const isActive = application && application.status !== 'cancelled';
              return (
                <article className="demo-event-card" key={event.id}>
                  <div className={'demo-event-art demo-event-art-' + (index + 1)}>
                    <span>{event.tag}</span>
                    <b>0{index + 1}</b>
                    <div className="demo-art-mark"><Zap size={38} fill="currentColor"/></div>
                  </div>
                  <div className="demo-event-body">
                    <div className="demo-event-meta"><span><CalendarDays size={14}/>{formatDate(event.date)}</span><span>{event.distance}</span></div>
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                    <div className="demo-event-location"><MapPin size={14}/>{event.location}</div>
                    <button
                      type="button"
                      className={isActive ? 'demo-join-button is-joined' : 'demo-join-button'}
                      disabled={Boolean(isActive)}
                      onClick={() => joinEvent(event.id)}
                    >
                      {application?.status === 'confirmed' ? 'ВЫ УЧАСТВУЕТЕ' : application?.status === 'pending' ? 'ЗАЯВКА ОТПРАВЛЕНА' : 'ЗАПИСАТЬСЯ НА СТАРТ'}
                      {isActive ? <CheckCircle2 size={16}/> : <ArrowUpRight size={16}/>}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="demo-applications">
            <div className="demo-applications-top">
              <div><strong>История заявок</strong><span>Демонстрационные записи · не связаны с реальной базой</span></div>
              <button type="button" onClick={() => {setActiveTab('events');setNotice('Выберите мероприятие, чтобы создать новую демо-заявку.');}}>НАЙТИ СТАРТ <ArrowUpRight size={15}/></button>
            </div>
            {applications.length ? applications.slice().reverse().map(application => {
              const event = demoEvents.find(item => item.id === application.eventId);
              if (!event) return null;
              return (
                <article className="demo-application-row" key={application.id}>
                  <div className="demo-application-icon"><CalendarDays size={20}/></div>
                  <div className="demo-application-info">
                    <strong>{event.title}</strong>
                    <span>{formatDate(event.date)} · {event.distance}</span>
                    <small>Заявка создана: {formatDate(application.createdAt)}</small>
                  </div>
                  <div className={'demo-status demo-status-' + application.status}>
                    {application.status === 'pending' ? <Clock3 size={14}/> : application.status === 'confirmed' ? <CheckCircle2 size={14}/> : <XCircle size={14}/>}
                    {statusLabels[application.status]}
                  </div>
                  {application.status === 'pending' && <button className="demo-cancel" type="button" onClick={() => cancelApplication(application.eventId)}>ОТМЕНИТЬ</button>}
                </article>
              );
            }) : <div className="demo-empty">Пока нет заявок. Перейдите в мероприятия и выберите свой следующий старт.</div>}
          </div>
        )}

        <div className="demo-data-note">
          <span>ВАЖНО</span>
          Это демонстрационная версия. Все данные вымышлены, действия сохраняются только в памяти текущей страницы и исчезнут после её перезагрузки. Регистрация, Supabase и реальные аккаунты здесь не используются.
        </div>
      </section>

      <footer className="demo-footer">
        <a className="demo-brand" href="/"><span className="demo-brand-mark"><Zap size={17} fill="currentColor"/></span><span>МОЛНИЯ<span>.</span></span></a>
        <span>ДЕМОНСТРАЦИОННЫЙ ПРОЕКТ · РОЛЬ: УЧАСТНИК</span>
        <a href="/register">РЕАЛЬНЫЙ ЛИЧНЫЙ КАБИНЕТ <ArrowUpRight size={14}/></a>
      </footer>
    </main>
  );
}
