# **App Name**: Product Portfolio Navigator

## Core Features:

- Summary Dashboard: Displays a high-level overview of the product portfolio with key metrics like 'Total Products in Flight' and 'Products Launched This Quarter'.
- Project Progress List: Manages individual projects with editable names, start/end dates, and a standard checklist driving a main progress bar. The progress bar will show percentage completion based on the project checklist.
- Roadmap Timeline: Visualizes project schedules on a Gantt-style timeline, showing start and end dates, duration, 'Last Progress' and 'New Progress' since the last snapshot.
- Local Data Persistence: Saves and loads user-generated data (products, tasks, notes, snapshots) to and from the browser's localStorage to allow them to pickup where they left off.
- Weekly Snapshot: Saves the current completion status of all tasks to localStorage, providing data for progress visualization on the Roadmap Timeline.
- Progress Export: Allows exporting the 'Progress' view, including all cards, as a single PNG image for reporting and sharing.
- Timeline Export: Allows exporting the entire roadmap timeline as a PNG image for presentations and reports.

## Style Guidelines:

- Primary color: STC brand color (#41B049), a vibrant green, to represent growth and progress. The visual design needs to match the STC brand and design guidelines. 
- Background color: Light gray (#F0F0F0), providing a neutral backdrop that ensures the primary color stands out while maintaining a professional appearance. Hex color is approximate because the guidelines could have nuance.
- Accent color: Darker shade of STC green (#35903D), to highlight key actions and important information, maintaining brand consistency.
- Body and headline font: The primary font should match STC brand guidelines and could be ‘Inter’ (sans-serif), offering excellent readability and a modern look.  Note: currently only Google Fonts are supported.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use clear section headings and descriptive labels for each element of the dashboards.
- Divide different actions (like adding, saving, and deleting) into sections or toolbars separate from the core display, with intuitive layouts. 
- Smooth transitions and subtle animations for loading data and status updates. For example, projects can slide in horizontally when a new page loads, or when a new product card is added.