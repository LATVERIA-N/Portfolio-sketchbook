/**
 * Studio Content Data — the screens in the monitor tower (Experience room).
 *
 * Device shapes: 'tv' (wide CRT), 'monitor' (thin desktop), 'phone' (vertical).
 * TVs show projects and education, monitors show certifications, phones show focus areas.
 *
 * `date` is the text shown to visitors, `sortDate` is only used for ordering.
 */

export const PLATFORM_CONFIG = {
    project: { color: '#0EA5E9', accentColor: '#0369a1', icon: '▶', label: 'Project Experience', shape: 'tv' },
    education: { color: '#6366F1', accentColor: '#4338ca', icon: '🎓', label: 'Education', shape: 'tv' },
    cert: { color: '#16A34A', accentColor: '#15803d', icon: '📜', label: 'Certification', shape: 'monitor' },
    focus: { color: '#F59E0B', accentColor: '#b45309', icon: '⚙️', label: 'Focus Area', shape: 'phone' },
};

const S = (name) => `/textures/studio/${name}.webp`;
const tv = (n) => ({ frontTexture: S(`tvfront_${n}`), paintedFrontTexture: S(`tvfront_${n}_painted`) });
const mon = (n) => ({ frontTexture: S(`monitorfront_cert${n}`), paintedFrontTexture: S(`monitorfront_cert${n}_painted`) });
const ph = (n) => ({ frontTexture: S(`phonefront_prof${n}`), paintedFrontTexture: S(`phonefront_prof${n}_painted`) });

const RAW_CONTENT_DATA = [
    // ============ Projects and education (TVs) ============
    { id: 'pr-1', platform: 'project', title: 'PIKE — IaC Engineer', date: 'September 2026 – Present', sortDate: '2026-09-01', ...tv('pike'),
      description: 'Hexaware Technologies. Develops and maintains Bicep and ARM templates for repeatable Azure provisioning, and automates deployments through GitHub Actions, including template validation. Supports release orchestration across DEV, QA, Staging/UAT and Production, troubleshoots failed workflow runs, and documents IaC workflows in Jira and Confluence.',
      url: '' },
    { id: 'pr-2', platform: 'project', title: 'UMB — Technical Analyst', date: 'September 2024 – June 2026', sortDate: '2024-09-01', ...tv('umb'),
      description: 'Hexaware Technologies. Planned and executed the migration of Git and TFVC repositories from TFS to GitHub with custom Python scripts, preserving history and branch structure. Converted classic and YAML pipelines into GitHub Actions for .NET, MSBuild, VSBuild, NuGet and NPM builds, pushed artifacts to Nexus, and guided development teams on the new workflows.',
      url: '' },
    { id: 'pr-3', platform: 'project', title: 'NAVICA — Junior Engineer', date: 'December 2021 – August 2024', sortDate: '2021-12-01', ...tv('navica'),
      description: 'LTIMindtree, for Abbott Laboratories, USA. Supported NAVICA operations, a digital platform for COVID-19 testing on Microsoft Azure. Monitored real-time dashboards, worked on access control and cost optimization, enforced SQL data consistency, and helped reduce cycle time from six to four hours by optimizing data routing.',
      url: '' },
    { id: 'ed-1', platform: 'education', title: 'B.E. Electrical & Electronics Engineering', date: '2021', sortDate: '2021-01-01', ...tv('education'),
      description: 'New Horizon College of Engineering, Bangalore (Visvesvaraya Technological University).',
      url: '' },

    // ============ Certifications (monitors) ============
    ...[
        ['GitHub Actions (GH-200)', 'Issued by Microsoft.', '2026'],
        ['DevOps Engineer Expert (AZ-400)', 'Issued by Microsoft.', '2025'],
        ['Azure Administrator Associate (AZ-104)', 'Issued by Microsoft.', '2024 (renewed in 2026)', '2024'],
        ['Terraform Associate (004)', 'Issued by HashiCorp.', '2026'],
        ['Delta PLC-based Fire Accident Prevention System', 'Issued by Axis Global Institute of Industrial Training.', '2020'],
    ].map(([title, description, date, year = date], i) => ({ id: `cert-${i}`, platform: 'cert', title, description, date, sortDate: `${year}-01-01`, ...mon(i), url: '' })),

    // ============ Focus areas (phones) ============
    { id: 'fa-0', platform: 'focus', title: 'CI/CD', date: 'GitHub Actions · Azure DevOps', sortDate: '2020-01-01', ...ph(0), url: '',
      description: 'Designs and automates deployment pipelines in Azure DevOps and GitHub Actions. Sets up runners, secrets, environment variables, caching and permissions, and builds reusable composite actions and templates that keep pipelines clean and maintainable.' },
    { id: 'fa-1', platform: 'focus', title: 'Infrastructure as Code', date: 'Terraform · Bicep · ARM Templates', sortDate: '2020-01-01', ...ph(1), url: '',
      description: 'Writes Terraform, Bicep and ARM templates for consistent, repeatable Azure infrastructure, with environment setup, configuration and lifecycle activities automated on Azure Cloud.' },
    { id: 'fa-2', platform: 'focus', title: 'Cloud Operations', date: 'Microsoft Azure', sortDate: '2020-01-01', ...ph(2), url: '',
      description: 'Deploys, configures and maintains compute, network, firewall and storage resources on Azure, and monitors real-time dashboards, widgets and reports for errors, access control and cost.' },
    { id: 'fa-3', platform: 'focus', title: 'Data', date: 'MySQL · PostgreSQL · HP Vertica', sortDate: '2020-01-01', ...ph(3), url: '',
      description: 'Organizes SQL database structures for speed and enforces data-consistency rules that eliminate duplicate, orphaned, out-of-date or missing data. Also works with KQL.' },
];

export const CONTENT_DATA = RAW_CONTENT_DATA;

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.sortDate) - new Date(a.sortDate))[0];
};
