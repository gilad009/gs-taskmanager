import { useAppSelector, useAppDispatch } from '../app/hooks';
import { selectKpi, selectTaskStats } from '../features/tasks/selectors';
import TaskCard from '../components/TaskCard';
import { restartQueue } from '../features/tasks/tasksSlice';
import WeatherWidget from '../components/WeatherWidget';

export default function TaskListPage() {
    const items = useAppSelector(s => s.tasks.items);
    const kpi = useAppSelector(selectKpi);
    const stats = useAppSelector(selectTaskStats);
    const dispatch = useAppDispatch();

    return (
        <div className="app-container">
            <div className="layout">
                <aside className="panel sidebar">
                    <div className="sidebar-top">
                        <div className="loginCredentials">GM</div>
                        <ul>
                            <li><svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_654_95)">
                                    <path d="M31 15H26.82C26.4 13.84 25.3 13 24 13C22.7 13 21.6 13.84 21.18 15H17C15.9 15 15 15.9 15 17V31C15 32.1 15.9 33 17 33H31C32.1 33 33 32.1 33 31V17C33 15.9 32.1 15 31 15ZM24 15C24.55 15 25 15.45 25 16C25 16.55 24.55 17 24 17C23.45 17 23 16.55 23 16C23 15.45 23.45 15 24 15ZM22 29L18 25L19.41 23.59L22 26.17L28.59 19.58L30 21L22 29Z" fill="white" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_654_95">
                                        <rect width="24" height="24" fill="white" transform="translate(12 12)" />
                                    </clipPath>
                                </defs>
                            </svg>
                            </li>
                            <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M16 6.5H20C21.11 6.5 22 7.39 22 8.5V19.5C22 20.61 21.11 21.5 20 21.5H4C2.89 21.5 2 20.61 2 19.5L2.01 8.5C2.01 7.39 2.89 6.5 4 6.5H8V4.5C8 3.39 8.89 2.5 10 2.5H14C15.11 2.5 16 3.39 16 4.5V6.5ZM10 6.5H14V4.5H10V6.5Z" fill="white" />
                            </svg>

                            </li>
                            <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21 2.01C20.87 2.01 20.74 2.06 20.65 2.16L19.86 2.95C19.66 3.15 19.35 3.15 19.15 2.95L18.36 2.16C18.16 1.96 17.85 1.96 17.65 2.16L16.86 2.95C16.66 3.15 16.35 3.15 16.15 2.95L15.36 2.16C15.16 1.96 14.85 1.96 14.65 2.16L13.86 2.95C13.66 3.15 13.35 3.15 13.15 2.95L12.36 2.16C12.16 1.96 11.85 1.96 11.65 2.16L10.86 2.95C10.66 3.15 10.35 3.15 10.15 2.95L9.35 2.15C9.15 1.95 8.84 1.95 8.64 2.15L7.85 2.95C7.65 3.15 7.34 3.15 7.14 2.95L6.35 2.15C6.15 1.95 5.84 1.95 5.64 2.15L4.85 2.95C4.65 3.15 4.34 3.15 4.14 2.95L3.35 2.15C3.26 2.06 3.13 2.01 3 2.01V21.6C3.13 21.6 3.26 21.55 3.35 21.45L4.14 20.66C4.34 20.46 4.65 20.46 4.85 20.66L5.64 21.45C5.84 21.65 6.15 21.65 6.35 21.45L7.14 20.66C7.34 20.46 7.65 20.46 7.85 20.66L8.64 21.45C8.84 21.65 9.15 21.65 9.35 21.45L10.14 20.66C10.34 20.46 10.65 20.46 10.85 20.66L11.64 21.45C11.84 21.65 12.15 21.65 12.35 21.45L13.14 20.66C13.34 20.46 13.65 20.46 13.85 20.66L14.64 21.45C14.84 21.65 15.15 21.65 15.35 21.45L16.14 20.66C16.34 20.46 16.65 20.46 16.85 20.66L17.64 21.45C17.84 21.65 18.15 21.65 18.35 21.45L19.14 20.66C19.34 20.46 19.65 20.46 19.85 20.66L20.64 21.45C20.74 21.55 20.87 21.6 20.99 21.6V2.01H21ZM17 16.8H7C6.45 16.8 6 16.35 6 15.8C6 15.25 6.45 14.8 7 14.8H17C17.55 14.8 18 15.25 18 15.8C18 16.35 17.55 16.8 17 16.8ZM17 12.8H7C6.45 12.8 6 12.35 6 11.8C6 11.25 6.45 10.8 7 10.8H17C17.55 10.8 18 11.25 18 11.8C18 12.35 17.55 12.8 17 12.8ZM17 8.8H7C6.45 8.8 6 8.35 6 7.8C6 7.25 6.45 6.8 7 6.8H17C17.55 6.8 18 7.25 18 7.8C18 8.35 17.55 8.8 17 8.8Z" fill="white" />
                            </svg>
                            </li>
                            <li><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Group">
                                    <path id="Vector" d="M18 5H13V2C13 0.9 12.1 0 11 0H9C7.9 0 7 0.9 7 2V5H2C0.9 5 0 5.9 0 7V18C0 19.1 0.9 20 2 20H18C19.1 20 20 19.1 20 18V7C20 5.9 19.1 5 18 5ZM7 10C7.83 10 8.5 10.67 8.5 11.5C8.5 12.33 7.83 13 7 13C6.17 13 5.5 12.33 5.5 11.5C5.5 10.67 6.17 10 7 10ZM10 16H4V15.57C4 14.97 4.36 14.42 4.92 14.18C5.56 13.9 6.26 13.75 7 13.75C7.74 13.75 8.44 13.9 9.08 14.18C9.63 14.42 10 14.96 10 15.57V16ZM11 7H9V2H11V7ZM15.25 14.5H12.75C12.34 14.5 12 14.16 12 13.75C12 13.34 12.34 13 12.75 13H15.25C15.66 13 16 13.34 16 13.75C16 14.16 15.66 14.5 15.25 14.5ZM15.25 11.5H12.75C12.34 11.5 12 11.16 12 10.75C12 10.34 12.34 10 12.75 10H15.25C15.66 10 16 10.34 16 10.75C16 11.16 15.66 11.5 15.25 11.5Z" fill="white" />
                                </g>
                            </svg>
                            </li>
                            <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5 3H19C20.1 3 21 3.9 21 5V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19L3.01 5C3.01 3.9 3.9 3 5 3ZM14 14H17C17.55 14 18 13.55 18 13V11C18 10.45 17.55 10 17 10H14V7C14 6.45 13.55 6 13 6H11C10.45 6 10 6.45 10 7V10H7C6.45 10 6 10.45 6 11V13C6 13.55 6.45 14 7 14H10V17C10 17.55 10.45 18 11 18H13C13.55 18 14 17.55 14 17V14Z" fill="white" />
                            </svg>
                            </li>
                        </ul>
                    </div>
                    <div className="sidebar-bottom">
                        <span><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8.87664 1.00537C8.87664 0.455371 9.32664 0.00537109 9.87664 0.00537109C10.4266 0.00537109 10.8766 0.455371 10.8766 1.00537V9.00537C10.8766 9.55537 10.4266 10.0054 9.87664 10.0054C9.32664 10.0054 8.87664 9.55537 8.87664 9.00537V1.00537ZM15.0066 4.25537C14.6366 3.86537 14.6266 3.25537 15.0166 2.86537C15.4166 2.46537 16.0766 2.47537 16.4566 2.88537C17.9566 4.48537 18.8766 6.62537 18.8766 8.99537C18.8766 14.0654 14.6866 18.1554 9.58664 17.9954C4.70664 17.8454 0.736639 13.6254 0.876639 8.74537C0.946639 6.47537 1.85664 4.42537 3.30664 2.88537C3.68664 2.47537 4.33664 2.46537 4.73664 2.86537C5.11664 3.24537 5.11664 3.85537 4.74664 4.24537C3.58664 5.49537 2.87664 7.16537 2.87664 9.00537C2.87664 12.9054 6.05664 16.0554 9.96664 15.9954C13.7966 15.9554 16.9666 12.6554 16.8766 8.82537C16.8366 7.05537 16.1366 5.45537 15.0066 4.25537Z" fill="white" />
                        </svg>
                        </span>
                    </div>
                </aside>

                <section className="panel">
                    <div className="panel-header">
                        <h1>Task Manager</h1>
                        <button className="btn btn-queue" onClick={() => dispatch(restartQueue())}>
                            Restart queue
                        </button>
                    </div>

                    <div className="inner-panel">
                        <h2>Task Detail</h2>
                        <p><strong>Tasks:</strong> {items.length}</p>
                        <ul className="task-list">
                            {items.map(t => <TaskCard key={t.id} task={t} />)}
                        </ul>
                    </div>
                </section>

                <aside className="panel last-panel">
                    <h2>KPIs</h2>
                    <WeatherWidget city="Berlin" />
                    <div className="kpi-box">
                        <h3>Performance</h3>
                        <div className="kpi-metric">
                            Completed last hour: {kpi.completedLastHour} / {kpi.targetPerHour}
                        </div>
                        <div>Missing to target: {kpi.missingToTarget}</div>
                    </div>

                    <div className="kpi-box">
                        <h3>Queue Stats</h3>
                        <div>Total: {stats.total}</div>
                        <div>New: {stats.counts.new} ({stats.percentages.new.toFixed(2)}%)</div>
                        <div>Done: {stats.counts.done} ({stats.percentages.done.toFixed(2)}%)</div>
                        <div>Escalated: {stats.counts.escalated} ({stats.percentages.escalated.toFixed(2)}%)</div>
                    </div>
                </aside>
            </div>
        </div>
    );
}