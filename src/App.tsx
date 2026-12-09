import { FormEvent, useEffect, useRef, useState } from "react";

type IconName =
  | "calendar"
  | "clock"
  | "grid"
  | "people"
  | "settings"
  | "plus"
  | "chevronLeft"
  | "chevronRight"
  | "search"
  | "bell"
  | "more"
  | "close"
  | "check";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    calendar: (
      <>
        <path d="M6 2v4M18 2v4M3 9h18" />
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="m8 15 2 2 5-5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    people: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63 1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.64a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9 1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </>
    ),
    close: <path d="M18 6 6 18M6 6l12 12" />,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const week = [
  { day: "Seg", date: 14 },
  { day: "Ter", date: 15 },
  { day: "Qua", date: 16 },
  { day: "Qui", date: 17 },
  { day: "Sex", date: 18 },
  { day: "Sáb", date: 19 },
  { day: "Dom", date: 20 },
];

const appointments = [
  {
    time: "09:00",
    end: "09:45",
    name: "Lucas Ferreira",
    service: "Aula de conversação",
    color: "sage",
    initials: "LF",
  },
  {
    time: "11:00",
    end: "12:00",
    name: "Beatriz Lima",
    service: "Inglês para negócios",
    color: "peach",
    initials: "BL",
  },
  {
    time: "13:30",
    end: "14:15",
    name: "Rafael Mendes",
    service: "Revisão para prova",
    color: "blue",
    initials: "RM",
  },
  {
    time: "15:00",
    end: "16:00",
    name: "Sofia Carvalho",
    service: "Gramática essencial",
    color: "violet",
    initials: "SC",
  },
];

// Lembrete da próxima aula (mesma aula do cartão "A SEGUIR").
const reminder = {
  title: "Aula em 24 minutos",
  body: "Lucas Ferreira · Aula de conversação às 09:00",
};

// Notificação do sistema (celular/computador). Só funciona em https ou localhost
// e depois que a pessoa permite notificações para o site.
async function sendSystemNotification(askPermission: boolean) {
  if (!("Notification" in window)) return;
  let permission = Notification.permission;
  if (permission === "default" && askPermission) {
    permission = await Notification.requestPermission();
  }
  if (permission === "granted") {
    new Notification(`AgendaFácil · ${reminder.title}`, {
      body: reminder.body,
      icon: "/favicon.png",
      tag: "agendafacil-lembrete",
    });
  }
}

function ReminderToast({ onClose, onOpen }: { onClose: () => void; onOpen: () => void }) {
  return (
    <div className="reminder-toast" role="status" aria-live="polite">
      <div className="reminder-head">
        <span className="brand-mark reminder-icon">
          <span />
        </span>
        <strong>AgendaFácil</strong>
        <small>agora</small>
        <button className="reminder-close" onClick={onClose} aria-label="Dispensar lembrete">
          <Icon name="close" size={15} />
        </button>
      </div>
      <div className="reminder-body">
        <span className="reminder-bell">
          <Icon name="bell" size={17} />
        </span>
        <div>
          <h3>{reminder.title}</h3>
          <p>{reminder.body}</p>
        </div>
      </div>
      <div className="reminder-actions">
        <button onClick={onClose}>Dispensar</button>
        <button className="primary" onClick={onOpen}>
          Ver aula
        </button>
      </div>
      <i className="reminder-timer" />
    </div>
  );
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState(16);
  const [showModal, setShowModal] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [search, setSearch] = useState("");
  const [showReminder, setShowReminder] = useState(false);
  const [unread, setUnread] = useState(true);
  const hideTimer = useRef<number | undefined>(undefined);

  function triggerReminder(askPermission: boolean) {
    setShowReminder(false);
    window.clearTimeout(hideTimer.current);
    // Pequeno atraso para a animação de entrada tocar de novo.
    window.setTimeout(() => setShowReminder(true), 60);
    hideTimer.current = window.setTimeout(() => setShowReminder(false), 9000);
    setUnread(true);
    void sendSystemNotification(askPermission);
  }

  function closeReminder() {
    window.clearTimeout(hideTimer.current);
    setShowReminder(false);
    setUnread(false);
  }

  // Demonstração: o lembrete aparece sozinho alguns segundos depois de abrir o site.
  useEffect(() => {
    const id = window.setTimeout(() => triggerReminder(false), 4000);
    return () => {
      window.clearTimeout(id);
      window.clearTimeout(hideTimer.current);
    };
  }, []);

  function submitAppointment(event: FormEvent) {
    event.preventDefault();
    setConfirmed(true);
    window.setTimeout(() => {
      setConfirmed(false);
      setShowModal(false);
    }, 1500);
  }

  const visibleAppointments = appointments.filter((item) =>
    `${item.name} ${item.service}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <span />
          </span>
          <span>AgendaFácil</span>
        </div>

        <nav className="main-nav" aria-label="Navegação principal">
          <button className="nav-item">
            <Icon name="grid" />
            <span>Visão geral</span>
          </button>
          <button className="nav-item active">
            <Icon name="calendar" />
            <span>Agenda</span>
            <span className="nav-indicator" />
          </button>
          <button className="nav-item">
            <Icon name="people" />
            <span>Alunos</span>
          </button>
          <button className="nav-item">
            <Icon name="clock" />
            <span>Tipos de aula</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Icon name="settings" />
            <span>Configurações</span>
          </button>
          <div className="profile-card">
            <div className="avatar avatar-photo">JC</div>
            <div>
              <strong>Juliana Cargnelutti</strong>
              <small>Professora de inglês</small>
            </div>
            <Icon name="more" size={18} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-logo brand-mark" aria-label="Abrir menu">
            <span />
          </button>
          <div className="search-wrap">
            <Icon name="search" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar aulas ou alunos..."
              aria-label="Buscar aulas ou alunos"
            />
            <kbd>⌘ K</kbd>
          </div>
          <button
            className="icon-button notification"
            aria-label="Demonstração de lembrete"
            title="Demonstração de lembrete"
            onClick={() => triggerReminder(true)}
          >
            <Icon name="bell" size={19} />
            {unread && <i />}
          </button>
          <button className="new-button" onClick={() => setShowModal(true)}>
            <Icon name="plus" size={18} />
            Nova aula
          </button>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">MINHAS AULAS</p>
              <h1>Bom dia, Juliana</h1>
              <p className="subtitle">Você tem 4 aulas marcadas para hoje.</p>
            </div>
            <div className="date-controls">
              <button className="today-button" onClick={() => setSelectedDate(16)}>
                Hoje
              </button>
              <button className="icon-button">
                <Icon name="chevronLeft" size={18} />
              </button>
              <button className="icon-button">
                <Icon name="chevronRight" size={18} />
              </button>
              <strong>Abril de 2025</strong>
            </div>
          </div>

          <div className="week-strip">
            {week.map((item) => (
              <button
                key={item.date}
                className={`day ${selectedDate === item.date ? "selected" : ""}`}
                onClick={() => setSelectedDate(item.date)}
              >
                <span>{item.day}</span>
                <strong>{item.date}</strong>
                {item.date === 16 && <i />}
              </button>
            ))}
          </div>

          <div className="dashboard-grid">
            <section className="schedule-card">
              <div className="section-title">
                <div>
                  <h2>
                    {selectedDate === 16 ? "Aulas de hoje" : `Aulas de ${selectedDate} de abril`}
                  </h2>
                  <p>
                    {selectedDate === 16
                      ? "Quarta-feira, 16 de abril"
                      : `${week.find((d) => d.date === selectedDate)?.day}, ${selectedDate} de abril`}
                  </p>
                </div>
                <button className="filter-button">
                  Todas as aulas <Icon name="chevronRight" size={15} />
                </button>
              </div>

              <div className="appointment-list">
                {selectedDate === 16 ? (
                  visibleAppointments.map((appointment, index) => (
                    <article className="appointment" key={appointment.time}>
                      <div className="time">
                        <strong>{appointment.time}</strong>
                        <span>{appointment.end}</span>
                      </div>
                      <div className="timeline">
                        <span className={`dot ${appointment.color}`} />
                        {index < visibleAppointments.length - 1 && <i />}
                      </div>
                      <div className={`appointment-body ${appointment.color}`}>
                        <div className={`avatar ${appointment.color}`}>{appointment.initials}</div>
                        <div className="appointment-info">
                          <h3>{appointment.name}</h3>
                          <p>
                            {appointment.service} · {index % 2 ? "60 min" : "45 min"}
                          </p>
                        </div>
                        <span className="status">Confirmada</span>
                        <button
                          className="more-button"
                          aria-label={`Opções para ${appointment.name}`}
                        >
                          <Icon name="more" size={19} />
                        </button>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="empty-state">
                    <span>
                      <Icon name="calendar" size={24} />
                    </span>
                    <h3>Seu dia está livre</h3>
                    <p>Nenhuma aula foi marcada para esta data.</p>
                    <button onClick={() => setShowModal(true)}>Marcar aula</button>
                  </div>
                )}
                {selectedDate === 16 && visibleAppointments.length === 0 && (
                  <div className="empty-state">
                    <h3>Nenhuma aula encontrada</h3>
                    <p>Tente buscar outro aluno ou tipo de aula.</p>
                  </div>
                )}
              </div>
            </section>

            <aside className="insights">
              <section className="next-card">
                <div className="next-label">
                  <span>
                    <Icon name="clock" size={15} />
                    A SEGUIR
                  </span>
                  <small>em 24 min</small>
                </div>
                <div className="next-time">
                  <strong>09:00</strong>
                  <span>— 09:45</span>
                </div>
                <h3>Aula de conversação</h3>
                <div className="client-row">
                  <div className="avatar sage">LF</div>
                  <div>
                    <strong>Lucas Ferreira</strong>
                    <small>Aluno intermediário</small>
                  </div>
                </div>
                <button className="view-button">
                  Ver detalhes da aula <Icon name="chevronRight" size={17} />
                </button>
              </section>

              <section className="stats-card">
                <div className="section-title compact">
                  <div>
                    <h2>Esta semana</h2>
                    <p>14 abr – 20 abr</p>
                  </div>
                  <button className="more-button">
                    <Icon name="more" size={19} />
                  </button>
                </div>
                <div className="stat-row">
                  <div>
                    <span>Aulas</span>
                    <strong>24</strong>
                  </div>
                  <div>
                    <span>Horas de aula</span>
                    <strong>18,5</strong>
                  </div>
                </div>
                <div className="capacity-label">
                  <span>Carga horária semanal</span>
                  <strong>74%</strong>
                </div>
                <div className="progress">
                  <i />
                </div>
                <p className="trend">
                  <span>↑ 12%</span> desde a semana passada
                </p>
              </section>
            </aside>
          </div>
        </section>
      </main>

      {showReminder && (
        <ReminderToast
          onClose={closeReminder}
          onOpen={() => {
            closeReminder();
            setSelectedDate(16);
            setSearch("");
          }}
        />
      )}

      {showModal && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            {confirmed ? (
              <div className="success-state">
                <span>
                  <Icon name="check" size={28} />
                </span>
                <h2>Aula marcada</h2>
                <p>A aula foi adicionada à sua agenda.</p>
              </div>
            ) : (
              <>
                <div className="modal-head">
                  <div>
                    <p className="eyebrow">NOVA AULA</p>
                    <h2 id="modal-title">Marcar uma aula</h2>
                  </div>
                  <button className="icon-button" onClick={() => setShowModal(false)}>
                    <Icon name="close" size={19} />
                  </button>
                </div>
                <form onSubmit={submitAppointment}>
                  <label>
                    Nome do aluno
                    <input required placeholder="Digite o nome do aluno" />
                  </label>
                  <label>
                    Tipo de aula
                    <select defaultValue="">
                      <option value="" disabled>
                        Escolha o tipo de aula
                      </option>
                      <option>Aula de conversação</option>
                      <option>Inglês para negócios</option>
                      <option>Revisão para prova</option>
                      <option>Gramática essencial</option>
                    </select>
                  </label>
                  <div className="form-grid">
                    <label>
                      Data
                      <input required type="date" defaultValue="2025-04-16" />
                    </label>
                    <label>
                      Horário de início
                      <input required type="time" defaultValue="10:00" />
                    </label>
                  </div>
                  <label>
                    Observações
                    <textarea
                      placeholder="Tema da aula, nível e materiais necessários..."
                      rows={3}
                    />
                  </label>
                  <div className="modal-actions">
                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => setShowModal(false)}
                    >
                      Cancelar
                    </button>
                    <button type="submit" className="submit-button">
                      Marcar aula
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
