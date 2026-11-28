# Bibliothèque de composants dashboard (21st.dev)

Chaque jour, 2 composants sont récupérés automatiquement sur [21st.dev](https://21st.dev) (quota gratuit : 2 récupérations par jour). Ils sont choisis pour des dashboards de :

- **KPIs de téléphonie / centre d'appels** : QS, abandons, occupation, productivité
- **Rentabilité financière et chiffre d'affaires**

Les jours pairs, ce sont 2 **dashboards complets** ; les jours impairs, 2 **composants individuels** (navigation, KPI animés, graphiques, widgets temps réel). Tout est choisi **animé et coloré** (ambiances : colorée, néon, glassmorphism). Chaque jour s'ajoute aussi 1 template de dashboard gratuit (lien).

Ces composants sont en React, Tailwind et shadcn/ui, la plupart avec Recharts. La procédure suivie chaque jour est décrite dans [ROUTINE.md](ROUTINE.md). L'index qui sert à éviter les doublons est [index.json](index.json).

## Catalogue

| Date | Composant | Catégories | Style | Auteur | Dossier |
|---|---|---|---|---|---|
| 2026-10-07 | Charts & KPI Cards | KPI · Graphiques | sobre | @uvain | [revenue-charts-kpi](components/2026-10-07_revenue-charts-kpi) |
| 2026-10-07 | Progress Metric Card | KPI · Graphiques | sobre | @makviesainte | [progress-metric-card](components/2026-10-07_progress-metric-card) |
| 2026-10-08 | Data Table | Tableaux | sobre | @wensity | [data-table](components/2026-10-08_data-table) |
| 2026-10-09 | Date Range Picker | Navigation | sobre | @kuratlielia | [date-range-picker](components/2026-10-09_date-range-picker) |
| 2026-10-09 | Radial Chart | Graphiques | sobre | @arihantcodes_1f7b8c4d | [radial-chart](components/2026-10-09_radial-chart) |
| 2026-10-10 | Sidebar | Navigation | sobre | @wensity | [sidebar](components/2026-10-10_sidebar) |
| 2026-10-11 | Filterable Invoices Table | Tableaux | sobre | @olewandowski1 | [filterable-invoices-table](components/2026-10-11_filterable-invoices-table) |
| 2026-10-11 | Gauge | KPI · Graphiques | sobre | @designali-in | [gauge](components/2026-10-11_gauge) |
| 2026-10-12 | Revenue Bars Chart | Graphiques | sobre | @olewandowski1 | [revenue-bars-chart](components/2026-10-12_revenue-bars-chart) |
| 2026-10-13 | Sparkline | KPI · Graphiques | sobre | @appica-dev | [sparkline](components/2026-10-13_sparkline) |
| 2026-10-13 | Funnel Chart | Graphiques | sobre | @bklitai | [funnel-chart](components/2026-10-13_funnel-chart) |
| 2026-10-14 | Complex Data Table | Tableaux | sobre | @felipemenezes098 | [complex-data-table](components/2026-10-14_complex-data-table) |
| 2026-10-15 | Insight Cards | KPI | sobre | @arihantcodes_1f7b8c4d | [insight-cards](components/2026-10-15_insight-cards) |
| 2026-10-15 | Filter Toolbar | Navigation | sobre | @kuratlielia | [filter-toolbar](components/2026-10-15_filter-toolbar) |
| 2026-10-16 | Earnings Donut Chart | Graphiques · KPI | sobre | @shadcnspace | [earnings-donut-chart](components/2026-10-16_earnings-donut-chart) |
| 2026-10-17 | Area Chart | Graphiques | sobre | @arihantcodes_1f7b8c4d | [area-chart](components/2026-10-17_area-chart) |
| 2026-10-17 | Calendar Heatmap | Graphiques | sobre | @arihantcodes_1f7b8c4d | [calendar-heatmap](components/2026-10-17_calendar-heatmap) |
| 2026-10-18 | Streaming Data Rows | Tableaux | sobre | @rmahammad | [streaming-data-rows](components/2026-10-18_streaming-data-rows) |
| 2026-10-19 | Range Calendar With Presets | Navigation | sobre | @sean0205 | [range-calendar-presets](components/2026-10-19_range-calendar-presets) |
| 2026-10-19 | App Dashboard Layout | Navigation · KPI · Graphiques | sobre | @shadcnstore | [app-dashboard-layout](components/2026-10-19_app-dashboard-layout) |
| 2026-10-20 | Data Table (bulk actions) | Tableaux | sobre | @uvain | [data-table-bulk-actions](components/2026-10-20_data-table-bulk-actions) |
| 2026-10-21 | Radar Chart | Graphiques | sobre | @heygaia | [radar-chart](components/2026-10-21_radar-chart) |
| 2026-10-21 | KPI Tile | KPI | sobre | @konsstepnov | [kpi-tile](components/2026-10-21_kpi-tile) |
| 2026-10-24 | Web3Bento | Dashboard · KPI · Graphiques · Live | neon | @romanvasnev | [web3-bento](components/2026-10-24_web3-bento) |
| 2026-10-24 | Analytics Bento | Dashboard · KPI · Graphiques | colore | @romanvasnev | [analytics-bento](components/2026-10-24_analytics-bento) |
| 2026-10-26 | Bento Dashboard | Dashboard · Graphiques | colore | @daiwiikharihar | [bento-dashboard](components/2026-10-26_bento-dashboard) |
| 2026-10-25 | LumaBar | Navigation | glass | @ruixen.ui | [lumabar](components/2026-10-25_lumabar) |
| 2026-10-27 | Pill Morph Tabs | Navigation | glass | @ruixen.ui | [pill-morph-tabs](components/2026-10-27_pill-morph-tabs) |
| 2026-10-29 | Shine Border Stats Card | KPI · Graphiques | neon | @shadcnspace | [shine-border-stats-card](components/2026-10-29_shine-border-stats-card) |
| 2026-11-03 | Pipeline Sankey Chart | Graphiques | colore | @LegionWebDev | [pipeline-sankey-chart](components/2026-11-03_pipeline-sankey-chart) |
| 2026-11-03 | Rainbow Line Chart | Graphiques | colore | @LegionWebDev | [rainbow-line-chart](components/2026-11-03_rainbow-line-chart) |
| 2026-11-05 | Live Notification Feed | Live | colore | @dhxwhy | [live-notification-feed](components/2026-11-05_live-notification-feed) |

> Les composants du 07 au 21/10 ont été récupérés avec l'ancienne procédure (style sobre, sans exigence d'animation).
| 2026-11-07 | Hover Gradient NavBar | Navigation | glass | @ruixen.ui | [hover-gradient-navbar](components/2026-11-07_hover-gradient-navbar) |
| 2026-11-09 | Glow Menu | Navigation | colore | @uniquesonu | [glow-menu](components/2026-11-09_glow-menu) |
| 2026-11-10 | Web3Bento | Dashboard | neon | @romanvasnev | [web3-bento](components/2026-11-10_web3-bento) |
| 2026-11-11 | Gradient Menu | Navigation | colore | @minhxthanh | [gradient-menu](components/2026-11-11_gradient-menu) |
| 2026-11-11 | Liquid Glass Navbar | Navigation | glass | @gughigug | [liquid-glass-navbar](components/2026-11-11_liquid-glass-navbar) |
| 2026-11-12 | Adjustable Glass Dashboard | Dashboard · KPI · Graphiques · Tableaux | glass | @automate_flows | [adjustable-glass-dashboard](components/2026-11-12_adjustable-glass-dashboard) |
| 2026-11-13 | Sidebar (dégradé bleu → violet) | Navigation | colore | @uniquesonu | [colorful-sidebar](components/2026-11-13_colorful-sidebar) |
| 2026-11-13 | Halo Notification | Live · Navigation | neon | @cult-ui | [halo-notification](components/2026-11-13_halo-notification) |
| 2026-11-14 | Underwater Dashboard | Dashboard · KPI · Graphiques · Live | neon | @neebarp | [underwater-dashboard](components/2026-11-14_underwater-dashboard) |
| 2026-11-15 | Sliding Tabs | Navigation | neon | @ruixen.ui | [sliding-tabs](components/2026-11-15_sliding-tabs) |
| 2026-11-15 | Peak Chart | KPI · Graphiques | neon | @louisstudios | [peak-chart](components/2026-11-15_peak-chart) |
| 2026-11-17 | Aurora Flow Chart | Graphiques | colore | @nikolas-sapa | [chart-area-aurora](components/2026-11-17_chart-area-aurora) |
| 2026-11-19 | Bump Chart | Graphiques | colore | @starc007 | [bump-chart](components/2026-11-19_bump-chart) |
| 2026-11-19 | Avatar Status Ring | Live | colore | @dhxwhy | [avatar-status-ring](components/2026-11-19_avatar-status-ring) |
| 2026-11-20 | Glassy Dashboard | Dashboard · KPI · Graphiques · Tableaux | glass | @automateflows | [glassy-dashboard](components/2026-11-20_glassy-dashboard) |
| 2026-11-21 | 3D Frosted Glass Dock | Navigation | glass | @ghufrnainun | [3d-frosted-glass-dock](components/2026-11-21_3d-frosted-glass-dock) |
| 2026-11-22 | Glare Cards | Dashboard · KPI · Graphiques | neon | @daiwiikharihar | [glare-cards](components/2026-11-22_glare-cards) |
| 2026-11-23 | Tweenly Chart Radial | Graphiques · KPI | colore | @mirukullacode | [tweenly-chart-radial](components/2026-11-23_tweenly-chart-radial) |
| 2026-11-24 | GeoSales Order Dashboard | Dashboard · Tableaux · Navigation | glass | @wrapcoders | [geosales-order-dashboard](components/2026-11-24_geosales-order-dashboard) |
| 2026-11-25 | Sunburst Chart | Graphiques | colore | @klyv-ui | [sunburst-chart](components/2026-11-25_sunburst-chart) |
| 2026-11-26 | Car sales Dashboard | Dashboard · KPI · Graphiques · Filtres | glass | @Barely-Designer | [car-sales-dashboard](components/2026-11-26_car-sales-dashboard) |
| 2026-11-28 | Client Management CRM Hub | Dashboard · KPI · Graphiques · Navigation | colore | @wrapcoders | [client-management-hub](components/2026-11-28_client-management-hub) |

## Templates gratuits

| Date | Template | Auteur | Lien |
|---|---|---|---|
| 2026-10-23 | AdminCN - Shadcn Admin Dashboard Template | @clevision | [admincn-shadcn-admin-dashboard-template](https://21st.dev/community/templates/admincn-shadcn-admin-dashboard-template) |
| 2026-10-23 | Material Dashboard Shadcn | @creativetimofficial | [material-dashboard-shadcn](https://21st.dev/community/templates/material-dashboard-shadcn) |
| 2026-10-23 | Next Shadcn Admin Dashboard | @arhamkhnz | [next-shadcn-admin-dashboard](https://21st.dev/community/templates/next-shadcn-admin-dashboard) |
| 2026-10-23 | Shadcn Dashboard and Landing | @shadcnstore | [shadcn-dashboard-landing](https://21st.dev/community/templates/shadcn-dashboard-landing) |
| 2026-10-23 | MaterialPro React Admin Free | @wrappixel | [materialpro-react-admin-free](https://21st.dev/community/templates/materialpro-react-admin-free) |
| 2026-10-23 | Lytic | @tailgrids | [tailgrids-lytic](https://21st.dev/community/templates/tailgrids-lytic) |
| 2026-10-23 | Mosaic Lite | @cruip | [cruip-mosaic-lite-react](https://21st.dev/community/templates/cruip-mosaic-lite-react) |
| 2026-10-23 | Gradient Able Reactjs Free Admin Template | @codedthemes | [gradient-able-reactjs-free-admin-template](https://21st.dev/community/templates/gradient-able-reactjs-free-admin-template) |
| 2026-10-23 | Black Dashboard React | @creativetimofficial | [black-dashboard-react](https://21st.dev/community/templates/black-dashboard-react) |
| 2026-10-23 | Bookkeeper - React Accounting Template | @flatlogic | [bookkeeper-react-accounting-template](https://21st.dev/community/templates/bookkeeper-react-accounting-template) |
| 2026-10-24 | Dashboard 2 | @efferd | [dashboard-2](https://21st.dev/community/templates/dashboard-2) |
| 2026-10-25 | TailAdmin | @tailadmin | [tailadmin-html](https://21st.dev/community/templates/tailadmin-html) |
| 2026-10-26 | dashboard 5 | @efferd | [dashboard-5](https://21st.dev/community/templates/dashboard-5) |
| 2026-10-27 | Light Blue React | @flatlogic | [light-blue-react](https://21st.dev/community/templates/light-blue-react) |
| 2026-10-28 | Berry Free MUI React Admin Template | @codedthemes | [berry-free-mui-react-admin-template](https://21st.dev/community/templates/berry-free-mui-react-admin-template) |
| 2026-10-29 | Dashboard 3 | @efferd | [dashboard-3](https://21st.dev/community/templates/dashboard-3) |
| 2026-10-30 | Modernize Free Tailwind Next.js Admin Dashboard | @adminmart | [modernize-free-tailwind-next-js-admin-dashboard](https://21st.dev/community/templates/modernize-free-tailwind-next-js-admin-dashboard) |
| 2026-11-03 | Dashboard 1 | @efferd | [dashboard-1](https://21st.dev/community/templates/dashboard-1) |
| 2026-11-04 | DashboardKit Free React Admin Template | @codedthemes | [dashboardkit-free-react-admin-template](https://21st.dev/community/templates/dashboardkit-free-react-admin-template) |
| 2026-11-05 | Matdash Free Tailwind React Dashboard | @adminmart | [matdash-free-tailwind-react-dashboard](https://21st.dev/community/templates/matdash-free-tailwind-react-dashboard) |
| 2026-11-06 | Dashboard 4 | @efferd | [dashboard-4](https://21st.dev/community/templates/dashboard-4) |
| 2026-11-07 | AI CRM dashboard | @larsen66 | [ai-crm-dashboard](https://21st.dev/community/templates/ai-crm-dashboard) |
| 2026-11-08 | CoreUI Free React Admin Template | @coreui | [coreui-free-react-admin-template](https://21st.dev/community/templates/coreui-free-react-admin-template) |
| 2026-11-09 | Datta Able Free Next.js Tailwind Admin Template | @codedthemes | [datta-able-free-next-js-tailwind-admin-template](https://21st.dev/community/templates/datta-able-free-next-js-tailwind-admin-template) |
| 2026-11-10 | Spike Free React Tailwind Admin Template | @wrappixel | [spike-free-react-tailwind-admin-template](https://21st.dev/community/templates/spike-free-react-tailwind-admin-template) |
| 2026-11-11 | Argon Dashboard React | @creativetimofficial | [argon-dashboard-react](https://21st.dev/community/templates/argon-dashboard-react) |
| 2026-11-12 | Materially Free Reactjs Admin Template | @codedthemes | [materially-free-reactjs-admin-template](https://21st.dev/community/templates/materially-free-reactjs-admin-template) |
| 2026-11-13 | Mantis Free MUI React Admin Template | @codedthemes | [mantis-free-mui-react-admin-template](https://21st.dev/community/templates/mantis-free-mui-react-admin-template) |
| 2026-11-14 | Modernize Free React MUI Dashboard | @adminmart | [modernize-free-react-mui-dashboard](https://21st.dev/community/templates/modernize-free-react-mui-dashboard) |
| 2026-11-15 | Material Dashboard 2 React | @creativetimofficial | [creative-tim-material-dashboard-react](https://21st.dev/community/templates/creative-tim-material-dashboard-react) |
| 2026-11-16 | Sing App React | @flatlogic | [sing-app-react](https://21st.dev/community/templates/sing-app-react) |
| 2026-11-17 | Next.js Shadcn Dashboard Starter | @kiranism | [next-shadcn-dashboard-starter](https://21st.dev/community/templates/next-shadcn-dashboard-starter) |
| 2026-11-18 | React Material Admin Full | @flatlogic | [react-material-admin-full](https://21st.dev/community/templates/react-material-admin-full) |
| 2026-11-19 | M.A.V.E.N. Dashboard · Agentic OS · Agent Orchestration Template | @vovalopuh13 | [m-a-v-e-n-dashboard-agentic-os-agent-orchestration-template](https://21st.dev/community/templates/m-a-v-e-n-dashboard-agentic-os-agent-orchestration-template) |
| 2026-11-20 | Materio MUI NextJS Admin - Free | @themeselection | [materio-mui-nextjs-admin-free](https://21st.dev/community/templates/materio-mui-nextjs-admin-free) |
| 2026-11-21 | Soft UI Dashboard React | @creativetimofficial | [soft-ui-dashboard-react](https://21st.dev/community/templates/soft-ui-dashboard-react) |
| 2026-11-22 | DashSpace | @tailgrids | [tailgrids-dashspace](https://21st.dev/community/templates/tailgrids-dashspace) |
| 2026-11-23 | Material Tailwind Dashboard React | @creativetimofficial | [material-tailwind-dashboard-react](https://21st.dev/community/templates/material-tailwind-dashboard-react) |
| 2026-11-24 | Flexy Free Next.js Admin Template (Flexy Lite) | @wrappixel | [flexy-free-next-js-admin-template-flexy-lite](https://21st.dev/community/templates/flexy-free-next-js-admin-template-flexy-lite) |
| 2026-11-25 | MatDash Free Tailwind Next.js Admin Template | @adminmart | [matdash-free-tailwind-next-js-admin-template](https://21st.dev/community/templates/matdash-free-tailwind-next-js-admin-template) |
| 2026-11-26 | Datta Able React Free Admin Template | @codedthemes | [datta-able-react-free-admin-template](https://21st.dev/community/templates/datta-able-react-free-admin-template) |
| 2026-11-27 | React Dashboard | @flatlogic | [react-dashboard](https://21st.dev/community/templates/react-dashboard) |
| 2026-11-28 | Spike Free Next.js Admin Template | @wrappixel | [spike-free-next-js-admin-template](https://21st.dev/community/templates/spike-free-next-js-admin-template) |
