const branches = [
  { title: 'Courses', pages: ['Sessions', 'Detail session', 'Confirm session'] },
  { title: 'Test results', pages: ['View test details', 'View teacher rating'] },
  { title: 'Notification', pages: ['View list notification'] },
  { title: 'Profile', pages: ['Personal information', 'Learning goals', 'Change password', 'Log out', 'Close App'] },
]

export default function InformationArchitecture() {
  return (
    <div className="cms-architecture-scroll" role="region" aria-label="Application information architecture">
      <div className="cms-architecture-tree">
        <div className="cms-architecture-entry">
          <div className="cms-architecture-node cms-architecture-node--primary">Open App</div>
          <div className="cms-architecture-node">Log in</div>
        </div>
        <ul className="cms-architecture-branches" aria-label="Main navigation after login">
          {branches.map(branch => (
            <li className="cms-architecture-branch" key={branch.title}>
              <div className="cms-architecture-node cms-architecture-node--primary">{branch.title}</div>
              <ol className="cms-architecture-pages">
                {branch.pages.map(page => <li className={`cms-architecture-node${page === 'Close App' ? ' cms-architecture-node--primary' : ''}`} key={page}>{page}</li>)}
              </ol>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
