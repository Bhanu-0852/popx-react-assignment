import './index.css';

export default function Profile() {
  return (
    <div className="profile-container animate-page">
      <header className="profile-header">
        <h2>Account Settings</h2>
      </header>

      <div className="profile-content">
        <div className="user-info">
          <div className="avatar-wrapper">
            <img 
              src="https://i.pravatar.cc/150?img=47" 
              alt="User Avatar" 
              className="avatar" 
            />
            <div className="camera-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>
          
          <div className="user-details">
            <h3>John Doe</h3>
            <p>johndoe@gmail.com</p>
          </div>
        </div>

        <p className="bio-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <hr className="dashed-divider" />
      </div>
    </div>
  );
}