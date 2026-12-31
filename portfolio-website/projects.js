/*
 * Project content and image locations.
 * Images remain in the existing repository folders; paths are relative to this website folder.
 */
const projects = [
  {
    id: "edr", title: "EDR Security Platform", category: "SECURITY · ANALYTICS",
    folder: "../EDR/", images: ["1-edr.jpg","2-edr.jpg","3-edr.jpg","4-edr.jpg","5-edr.jpg","6-edr.jpg","7-edr.jpg","8-edr.jpg"],
    summary: "A security-focused platform featuring analytical dashboards and investigation-oriented interfaces.",
    description: "A collection of interfaces for an endpoint detection and response product, including security dashboards, MITRE-related views, analytical charts, and a dark-mode experience.",
    stack: ["React", "JavaScript", "Material UI", "Recharts"],
    contribution: "Frontend development of dashboard experiences, data visualizations, and security-focused product screens."
  },
  {
    id: "graph", title: "Graph Visualization", category: "DATA · VISUALIZATION",
    folder: "../Graph/", images: ["1-Graph.png","2-Graph.png","3-Graph.png","4-Graph.png","5-Graph.png","6-Graph.png","7-Graph.png","8-Graph.png","9-Graph.png","10-Graph.png","11-Graph.png","12-Graph.png","13-Graph.png","14-Graph.png","15-Graph.png","16-Graph.png","17-Graph.png","18-Graph.jpeg","19-Graph.jpeg","20-Graph.jpeg"],
    summary: "An interactive graph-oriented application for exploring connected data and geographic context.",
    description: "A visualization project combining graph exploration, geographic views, charts, and time-based playback to help users understand complex relationships.",
    stack: ["React", "Material UI", "Sigma.js", "Leaflet", "Chart.js"],
    contribution: "Frontend implementation of graph and map visualizations, analytical views, and time-machine/player interactions."
  },
  {
    id: "kiosk", title: "Kiosk Application", category: "PRODUCT · PWA",
    folder: "../kiosk/", images: ["1-kiosk.png","2-kiosk.png","3-kiosk.png","4-kiosk.png","5-kiosk.png","6-kiosk.png","7-kiosk.png","8-kiosk.png"],
    summary: "A responsive kiosk experience designed around clear, touch-friendly user interactions.",
    description: "A Progressive Web App interface built with a modern React stack, with an emphasis on simple navigation and a consistent component system.",
    stack: ["React", "TypeScript", "Zustand", "shadcn/ui", "PWA"],
    contribution: "Frontend development and state management for the kiosk experience."
  },
  {
    id: "mav", title: "ParsMav", category: "WEB APPLICATION",
    folder: "../mav/", images: ["1-mav.png","2-mav.png","3-mav.png","4-mav.png","5-mav.png","6-mav.png","7-mav.png","8-mav.png","9-mav.png","10-mav.png","11-mav.png","12-mav.png","13-mav.png"],
    summary: "A modern web application built with a component-driven React architecture.",
    description: "A business application developed with modern frontend tooling, reusable components, and structured client-side data management.",
    stack: ["React", "TypeScript", "Zustand", "TanStack"],
    contribution: "Frontend development, application state management, and integration of data-driven interface components."
  },
  {
    id: "pam", title: "PAM Platform", category: "MANAGEMENT · DASHBOARDS",
    folder: "../pam/", images: ["1-pam.png","2-pam.png","3-pam.png","4-pam.png","5-pam.png","6-pam.png","7-pam.png","8-pam.png"],
    summary: "A management platform with real-time interface updates and analytical dashboards.",
    description: "A React-based application using real-time communication and data visualization to present operational information through a structured interface.",
    stack: ["React", "TypeScript", "Material UI", "WebSocket", "Highcharts"],
    contribution: "Frontend development of interactive screens, real-time updates, and chart-based data presentation."
  },
  {
    id: "portal", title: "Portal", category: "FULL-STACK · WEB",
    folder: "../portal/", images: ["1-portal.png","2-portal.png","3-portal.png","4-portal.png","5-portal.png","6-portal.png","7-portal.png","8-portal.png","9-portal.png"],
    summary: "A full-stack portal combining a React frontend with Go backend services.",
    description: "A web portal built across the frontend and backend, with a React-based user interface and services developed using Go and the Gin framework.",
    stack: ["React", "Go", "Gin", "GORM"],
    contribution: "Full-stack development across user-facing application features and backend service integration."
  },
  {
    id: "company-site", title: "Company Website", category: "WEB DESIGN · DEVELOPMENT",
    folder: "../site/", images: ["1-site.png","2-site.png","3-site.png","4-site.png","5-site.png","6-site.png"],
    summary: "A company website project showcasing its visual identity and public-facing pages.",
    description: "A website project for a company, presented here through selected screenshots of its pages and interface.",
    stack: ["Web Development"],
    contribution: "Website development. Further project details can be added when you provide the exact technologies and your responsibilities."
  }
];