/**
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to update the site.
 *  Name, links, projects, awards, skills, door signs and
 *  About-room text all come from here.
 *  Images live in /public/textures — see PERSONALIZE.md.
 * ============================================================
 */

// ---------- You ----------
export const PROFILE = {
    firstName: 'VENKAT',                  // big scribble name in the corridor (keep it short: 3–9 letters works best)
    displayName: 'KURETI VENKAT NISHIT',  // name shown in the About room intro
    fullName: 'Kureti Venkat Nishit',
    role: 'DevOps Engineer',
    tagline: ['<', 'devops', 'engineer', '/>'], // 4 parts shown under your name in the corridor
    roleTag: '(devops engineer)',         // small line under the name in the About room
    motto: ['"Automation, reliability', 'and operational excellence"'],
    location: '',                         // not stated on the résumé
    summary:
        'DevOps Engineer with 5 years of experience in Microsoft Azure, specializing in CI/CD, Terraform-based Infrastructure as Code and secure cloud operations.',
};

// ---------- Links ----------
// Anything left as '' or [] is hidden on the site. Each filled-in entry gets a barrel in the Contact room;
// a barrel with several links opens a small list of them.
export const LINKS = {
    email: ['kureti.venkat.nishit@gmail.com', '2000123958@hexaware.com'],
    github: [
        'https://github.com/Kureti-Venkat-Nishit-Pvt',
        'https://github.com/LATVERIA-N',
        'https://github.com/OLYMPUSPRIME',
        'https://github.com/PikeElectric-KVN',
        'https://github.com/PROMETHEUS-N',
        'https://github.com/W0L0WITZ',
    ],
    linkedin: 'https://www.linkedin.com/in/venkat-nishit-kureti-/',
    employer: 'https://www.hexaware.com',
};

// ---------- Corridor doors, map menu and page titles ----------
// The room ids (gallery / studio / about / contact) are fixed; only the text changes.
export const ROOM_NAMES = {
    gallery: { sign: 'PROJECTS', menu: 'Projects', subtitle: 'Explore my projects' },
    studio: { sign: 'EXPERIENCE', menu: 'Experience', subtitle: 'Roles, certifications & focus areas' },
    about: { sign: 'ABOUT', menu: 'About' },
    contact: { sign: 'CONTACT', menu: 'Contact' },
};

// ---------- Projects room (cards on the clothesline) ----------
const g = (name) => `/textures/gallery/${name}.webp`;

export const PROJECTS = [
    {
        id: 'pike',
        title: 'PIKE',
        front: g('pikeprzod'),           // pencil-sketch card image
        painted: g('pikeprzod_painted'), // coloured card image (shown on hover)
        url: '',                         // optional link for the "OPEN PROJECT" button
        description:
            'Infrastructure as Code for Azure. Bicep and ARM templates give consistent, repeatable provisioning, deployed through GitHub Actions with template validation and promoted across DEV, QA, Staging/UAT and Production. IaC Engineer at Hexaware, since September 2026.',
        techStack: [g('biceplogo'), g('armlogo'), g('githubactionslogo'), g('azurelogo')], // exactly 4 logos
    },
    {
        id: 'umb',
        title: 'UMB',
        front: g('umbprzod'),
        painted: g('umbprzod_painted'),
        url: '',
        description:
            'Migration from TFS / Azure DevOps to GitHub. Custom Python scripts moved repositories with history and branch structure intact, and reusable GitHub Actions workflows replaced classic and YAML pipelines. Technical Analyst at Hexaware, Sep 2024 – Jun 2026.',
        techStack: [g('azuredevopslogo'), g('githublogo'), g('pythonlogo'), g('nexuslogo')],
    },
    {
        id: 'navica',
        title: 'NAVICA',
        front: g('navicaprzod'),
        painted: g('navicaprzod_painted'),
        url: '',
        description:
            'Azure operations for Abbott Laboratories, USA, on a digital platform supporting COVID-19 testing. Cut cycle time from six to four hours and reduced storage costs with pay-as-you-go storage. Junior Engineer at LTIMindtree, Dec 2021 – Aug 2024.',
        techStack: [g('azurelogo'), g('azuredevopslogo'), g('sqllogo'), g('jiralogo')],
    },
];

// Every logo used above must be listed here (file names in /public/textures/gallery, without .webp)
export const TECH_LOGOS = [
    'azurelogo', 'azuredevopslogo', 'githublogo', 'githubactionslogo', 'biceplogo',
    'armlogo', 'jiralogo', 'pythonlogo', 'nexuslogo', 'sqllogo',
];

// ---------- About room ----------
const a = (name) => `/textures/about/${name}.webp`;

export const ABOUT_SECTIONS = {
    intro: { title: PROFILE.firstName, subtitle: '< devops engineer />' },
    awards: { title: 'HIGHLIGHTS', subtitle: '5 certifications • 5 years in Azure', heading: 'HIGHLIGHTS' },
    journey: { title: 'JOURNEY', subtitle: 'LTIMindtree to Hexaware', heading: 'JOURNEY' },
    skills: { title: 'SKILLS', subtitle: 'Azure • GitHub Actions • Terraform • Bicep • Python', heading: 'SKILLS' },
};

// Three floating award cards. cardLabel = big word on the card, items = what opens on click.
export const AWARDS = {
    certs: {
        id: 'award-certs',
        cardLabel: 'CERTS',
        layout: 'certificate_grid',
        title: 'Certifications',
        items: [
            { label: 'GitHub Actions (GH-200)', date: 'Microsoft · 2026', image: a('a4_cert0'), url: '' },
            { label: 'DevOps Engineer Expert (AZ-400)', date: 'Microsoft · 2025', image: a('a4_cert1'), url: '' },
            { label: 'Azure Administrator Associate (AZ-104)', date: 'Microsoft · 2024 (renewed in 2026)', image: a('a4_cert2'), url: '' },
            { label: 'Terraform Associate (004)', date: 'HashiCorp · 2026', image: a('a4_cert3'), url: '' },
            { label: 'Delta PLC-based Fire Accident Prevention System', date: 'Axis Global Institute of Industrial Training · 2020', image: a('a4_cert4'), url: '' },
        ],
        platformConfig: { label: 'CERTIFIED', color: '#1a1a1a', icon: '🎓' },
    },
    impact: {
        id: 'award-impact',
        cardLabel: 'IMPACT',
        layout: 'certificate_grid',
        title: 'Project Impact',
        items: [
            { label: 'Cycle time: 6 to 4 hours', date: 'NAVICA · LTIMindtree', image: a('a4_win0'), url: '' },
            { label: 'Lower storage costs', date: 'NAVICA · LTIMindtree', image: a('a4_win1'), url: '' },
            { label: 'TFS to GitHub migration', date: 'UMB · Hexaware', image: a('a4_win2'), url: '' },
            { label: 'Reusable CI/CD templates', date: 'UMB · Hexaware', image: a('a4_win3'), url: '' },
        ],
        platformConfig: { label: 'IMPACT', color: '#1a1a1a', icon: '📈' },
    },
    education: {
        id: 'award-education',
        cardLabel: 'STUDIES',
        layout: 'certificate_grid',
        title: 'Education',
        items: [
            { label: 'B.E. Electrical & Electronics Engineering', date: 'New Horizon College of Engineering, Bangalore (VTU) · 2021', image: a('a4_edu0'), url: '' },
            { label: 'Class XII (CBSE)', date: 'Sri Chaitanya PU College, Bangalore · 2017', image: a('a4_edu1'), url: '' },
        ],
        platformConfig: { label: 'EDUCATION', color: '#1a1a1a', icon: '📘' },
    },
};

// Two floating islands. The big 3D letters are part of the island images (uowyspa / freelancewyspa).
export const JOURNEY = {
    subtitle: 'B.E. Electrical & Electronics (2021) · 5 years in Microsoft Azure',
    leftIsland: { texture: a('uowyspa'), plaque: '2021-2024' },
    rightIsland: { texture: a('freelancewyspa'), plaque: '2024-NOW' },
};

export const SKILLS_SUBTITLE = 'Azure • GitHub Actions • Terraform • Bicep • Python';

// Skill balloons (size must be 'large', 'medium' or 'small' to match the balloon image shape)
const balloon = (file, label, size, x, y, z, phase) =>
    ({ texture: a(`${file}balon`), paintedTexture: a(`${file}balon_painted`), label, size, x, y, z, phase });

export const SKILL_BALLOONS = [
    // Large
    balloon('azureduzy', 'Azure', 'large', -2.5, 2, 0.3, 0),
    balloon('githubduzy', 'GitHub', 'large', 2.5, 2.5, 0.2, 1.5),
    balloon('terraformduzy', 'Terraform', 'large', 0, 3, 0.5, 3),
    // Medium
    balloon('devopssredni', 'Azure DevOps', 'medium', -4, 1, -0.3, 0.8),
    balloon('bicepsredni', 'Bicep', 'medium', 4, 1.5, -0.2, 2.2),
    balloon('pythonsredni', 'Python', 'medium', 0, 0.5, -0.4, 4),
    // Small
    balloon('jiramaly', 'Jira', 'small', -5.5, 2.5, -0.8, 1.2),
    balloon('yamlmaly', 'YAML', 'small', 5.5, 3, -0.7, 2.8),
    balloon('armmaly', 'ARM', 'small', -3, 4.5, -0.5, 3.5),
    balloon('sqlmaly', 'SQL', 'small', 3.5, 4, -0.6, 4.5),
];

// ---------- Contact room barrels (MESSAGE in the centre plus up to 4 others; built from LINKS above) ----------
const link = (label, url) => (url ? [{ label, url }] : []);
export const CONTACT_BARRELS = [
    { label: 'LINKEDIN', title: 'LinkedIn', links: link('LinkedIn', LINKS.linkedin) },
    { label: 'GITHUB', title: 'GitHub', links: LINKS.github.map((url) => ({ label: url.split('/').pop(), url })) },
    { label: 'HEXAWARE', title: 'Hexaware', links: link('Hexaware', LINKS.employer) },
    { label: 'MESSAGE', title: 'Email', links: LINKS.email.map((address) => ({ label: address, url: `mailto:${address}` })) },
].filter((b) => b.links.length > 0);
