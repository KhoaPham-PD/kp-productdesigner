import { projectThumbnails } from './project-thumbnails';
import { homeThumbnails } from './home-thumbnails';
import { medigoCaseStudies } from "./medigo-case-studies";

export const pages = ['Home', 'About Me', 'Career Journey'];
export const jobs = [
  ['2025', 'Present', 'Product Designer', 'Nobiware'],
  ['2023', '2025', 'Product Designer', 'Medigo Software'],
  ['2022', '2023', 'Product Designer', 'Antoree'],
  ['2020', '2022', 'UX/UI Designer', 'Alta Media'],
];
export const projects = [
  [
    "Nobiware",
    "eChart - Electronic Medical Records (EMR) Management System",
    "/nobiware",
    projectThumbnails["/nobiware"]
  ],
  [
    "Medigo Software",
    "Medigo Software",
    "/medigo",
    projectThumbnails["/medigo"]
  ],
  [
    "Antoree",
    "Courses Management App",
    "/cms",
    projectThumbnails["/cms"]
  ],
  [
    "Alta Media",
    "Nutrition House VR 360",
    "/nuti",
    projectThumbnails["/nuti"]
  ],
  [
    "Alta Media",
    "Lac Loc Vang Campaign",
    "/laclocvang",
    projectThumbnails["/laclocvang"]
  ],
  [
    "Alta Media",
    "Pepsi Karaoke Challenge",
    "/pepsi",
    projectThumbnails["/pepsi"]
  ]
];


export const careerProjects = [
  ...projects
    .filter(([company]) => company !== 'Medigo Software')
    .map(([company, title, path, banner]) => [company, title, path, homeThumbnails[path] ?? banner]),
  ...medigoCaseStudies.map(({ title, href }) => ['Medigo Software', title, href, homeThumbnails[href]]),
  ['Nobiware', 'SolidChart - Connecting Patients with Clinics Before and After Every Visit', '/solidchart', homeThumbnails['/solidchart']],
];
