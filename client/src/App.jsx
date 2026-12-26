
import { useState } from "react";
import {
  Activity,
  LayoutDashboard,
  Server,
  AlertTriangle,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock3,
  Zap,
  Menu,
  X,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const performanceData = [
  { time: "09:00", response: 110 },
  { time: "10:00", response: 125 },
  { time: "11:00", response: 105 },
  { time: "12:00", response: 145 },
  { time: "13:00", response: 120 },
  { time: "14:00", response: 160 },
  { time: "15:00", response: 130 },
  { time: "16:00", response: 115 },
];

const initialServices = [
  {
    id: 1,
    name: "Payment API",
    url: "api.payment.com",
    status: "Operational",
    response: "120 ms",
    uptime: "99.99%",
  },
  {
    id: 2,
    name: "Authentication",
    url: "auth.cloudpulse.com",
    status: "Operational",
    response: "85 ms",
    uptime: "99.95%",
  },
  {
    id: 3,
    name: "Customer API",
    url: "api.customer.com",
    status: "Down",
    response: "—",
    uptime: "96.20%",
  },
  {
    id: 4,
    name: "Admin Dashboard",
    url: "admin.cloudpulse.com",
    status: "Operational",
    response: "210 ms",
    uptime: "99.90%",
  },
];

const initialIncidents = [
  {
    id: 1,
    service: "Customer API",
    issue: "Health check failed",
    severity: "Critical",
    status: "Investigating",
    time: "10:42 AM",
  },
  {
    id: 2,
    service: "Payment API",
    issue: "High response time",
    severity: "Medium",
    status: "Resolved",
    time: "09:25 AM",
  },
  {
    id: 3,
    service: "Authentication",
    issue: "Connection timeout",
    severity: "High",
    status: "Resolved",
    time: "Yesterday",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [services, setServices] = useState(initialServices);
  const [showModal, setShowModal] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [serviceUrl, setServiceUrl] = useState("");

  const activeIncidents = initialIncidents.filter(
    (incident) => incident.status !== "Resolved"
  ).length;

  const onlineServices = services.filter(
    (service) => service.status === "Operational"
  ).length;

  function addService(e) {
    e.preventDefault();

    if (!serviceName.trim() || !serviceUrl.trim()) return;

    setServices((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: serviceName.trim(),
        url: serviceUrl.trim(),
        status: "Pending",
        response: "—",
        uptime: "—",
      },
    ]);

    setServiceName("");
    setServiceUrl("");
    setShowModal(false);
  }

  const navItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Services", icon: Server },
    { name: "Incidents", icon: AlertTriangle },
    { name: "Analytics", icon: ChartNoAxesCombined },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Activity size={23} />
          </div>
          <div>
            <h2>CloudPulse</h2>
            <span>MONITORING PLATFORM</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="workspace">
          <span className="workspace-dot"></span>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="nav-menu">
          {navItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${
                activePage === name ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(name);
                setMobileMenu(false);
              }}
            >
              <Icon size={19} />
              <span>{name}</span>
              {name === "Incidents" && activeIncidents > 0 && (
                <span className="nav-count">{activeIncidents}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p className="nav-label">PREFERENCES</p>
          <button
            className={`nav-item ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">RK</div>
            <div>
              <strong>Developer</strong>
              <small>Free Plan</small>
            </div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={22} />
            </button>
            <div>
              <p className="breadcrumb">Workspace / {activePage}</p>
              <h1>{activePage}</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <span>⌘ K</span>
            </div>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
              <i></i>
            </button>

            <div className="top-avatar">RK</div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="welcome-row">
            <div>
              <h2>Good morning, Developer 👋</h2>
              <p>Here's what's happening with your services today.</p>
            </div>
            <button
              className="primary-button"
              onClick={() => setShowModal(true)}
            >
              <Plus size={18} />
              Add Service
            </button>
          </div>

          <div className="status-banner">
            <div className="status-banner-icon">
              <Zap size={21} />
            </div>
            <div>
              <strong>Monitoring overview</strong>
              <p>
                {onlineServices} of {services.length} services operational.
                {activeIncidents > 0
                  ? ` ${activeIncidents} active incident requires attention.`
                  : " All systems operational."}
              </p>
            </div>
            <span className="live-indicator">
              <i></i> LIVE
            </span>
          </div>

          <div className="stats-grid">
            <StatCard
              label="Total Services"
              value={services.length}
              change="Registered services"
              icon={Server}
              type="blue"
              trend="up"
            />
            <StatCard
              label="Operational"
              value={onlineServices}
              change="Healthy services"
              icon={CheckCircle2}
              type="green"
              trend="up"
            />
            <StatCard
              label="Active Incidents"
              value={activeIncidents}
              change="Requires attention"
              icon={AlertTriangle}
              type="red"
              trend="down"
            />
            <StatCard
              label="Average Response"
              value="132 ms"
              change="Sample dashboard metric"
              icon={Activity}
              type="purple"
              trend="up"
            />
          </div>

          <div className="content-grid">
            <section className="panel performance-panel">
              <div className="panel-header">
                <div>
                  <h3>Response Time</h3>
                  <p>Average API response time over today</p>
                </div>
                <select defaultValue="Today" className="period-select">
                  <option>Today</option>
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                </select>
              </div>

              <div className="chart-summary">
                <strong>132 ms</strong>
                <span className="trend-positive">
                  <ArrowDownRight size={16} /> 8.4%
                </span>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient
                        id="responseGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6486ff"
                          stopOpacity={0.28}
                        />
                        <stop
                          offset="95%"
                          stopColor="#6486ff"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#293248"
                      strokeDasharray="4 4"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="time"
                      stroke="#8590a6"
                      tickLine={false}
                      axisLine={false}
                      fontSize={11}
                    />
                    <YAxis
                      stroke="#8590a6"
                      tickLine={false}
                      axisLine={false}
                      fontSize={11}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#171f32",
                        border: "1px solid #303b53",
                        borderRadius: "10px",
                        color: "#fff",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="response"
                      name="Response time"
                      stroke="#7591ff"
                      strokeWidth={2.5}
                      fill="url(#responseGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="panel uptime-panel">
              <div className="panel-header">
                <div>
                  <h3>System Health</h3>
                  <p>Current service availability</p>
                </div>
                <Activity size={19} color="#8794ad" />
              </div>

              <div className="uptime-value">
                99.95<span>%</span>
              </div>
              <p className="uptime-description">
                Average uptime · Sample metric
              </p>

              <div className="uptime-bar">
                <span></span>
              </div>

              <div className="uptime-footer">
                <span><i className="green-dot"></i> Operational</span>
                <strong>{onlineServices} services</strong>
              </div>
              <div className="uptime-footer">
                <span><i className="red-dot"></i> Down</span>
                <strong>{services.length - onlineServices} services</strong>
              </div>
            </section>
          </div>

          <section className="panel services-panel">
            <div className="panel-header">
              <div>
                <h3>Monitored Services</h3>
                <p>Manage and monitor your applications</p>
              </div>
              <button
                className="text-button"
                onClick={() => setActivePage("Services")}
              >
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>SERVICE NAME</th>
                    <th>STATUS</th>
                    <th>RESPONSE TIME</th>
                    <th>UPTIME</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service.id}>
                      <td>
                        <div className="service-name">
                          <div className="service-icon">
                            <Server size={17} />
                          </div>
                          <div>
                            <strong>{service.name}</strong>
                            <small>{service.url}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`status-pill ${service.status.toLowerCase()}`}
                        >
                          <i></i>
                          {service.status}
                        </span>
                      </td>
                      <td>{service.response}</td>
                      <td>{service.uptime}</td>
                      <td>
                        <button
                          className="action-link"
                          onClick={() => setActivePage("Services")}
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel incidents-panel">
            <div className="panel-header">
              <div>
                <h3>Recent Incidents</h3>
                <p>Latest service disruptions and alerts</p>
              </div>
              <button
                className="text-button"
                onClick={() => setActivePage("Incidents")}
              >
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="incident-list">
              {initialIncidents.map((incident) => (
                <div className="incident-row" key={incident.id}>
                  <div className="incident-indicator">
                    <AlertTriangle size={18} />
                  </div>
                  <div className="incident-info">
                    <strong>{incident.service}</strong>
                    <small>{incident.issue}</small>
                  </div>
                  <span
                    className={`severity ${incident.severity.toLowerCase()}`}
                  >
                    {incident.severity}
                  </span>
                  <span className={`incident-status ${incident.status.toLowerCase()}`}>
                    {incident.status}
                  </span>
                  <span className="incident-time">
                    <Clock3 size={14} /> {incident.time}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <footer className="footer">
            <span>© 2026 CloudPulse. Built for reliable services.</span>
            <span><i className="green-dot"></i> Dashboard UI · Demo data</span>
          </footer>
        </section>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <form
            className="modal"
            onSubmit={addService}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>Add New Service</h2>
                <p>Register an endpoint to monitor.</p>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setShowModal(false)}
              >
                <X size={19} />
              </button>
            </div>

            <label>Service Name</label>
            <input
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              placeholder="e.g. Payment API"
              required
            />

            <label>Health Check URL</label>
            <input
              type="url"
              value={serviceUrl}
              onChange={(e) => setServiceUrl(e.target.value)}
              placeholder="https://example.com/health"
              required
            />

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button type="submit" className="primary-button">
                <Plus size={17} /> Add Service
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, change, icon: Icon, type, trend }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className={`stat-icon ${type}`}>
          <Icon size={19} />
        </div>
      </div>
      <h2>{value}</h2>
      <div className="stat-bottom">
        {trend === "up" ? (
          <ArrowUpRight size={15} />
        ) : (
          <ArrowDownRight size={15} />
        )}
        <span>{change}</span>
      </div>
    </div>
  );
}

export default App;
