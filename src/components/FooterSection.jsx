import React from 'react';

function FooterSection() {
  return (
    <footer className='footer'>
      <div className="social-media-links">
        <a href="https://facebook.com/your-profile" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-facebook fa-4x" style={{ color: '#fff' }}></i>
        </a>
        <a href="https://twitter.com/your-profile" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '10px' }}>
          <i className="fab fa-twitter fa-4x" style={{ color: '#fff' }}></i>
        </a>
        <a href="https://instagram.com/your-profile" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '10px' }}>
          <i className="fab fa-instagram fa-4x" style={{ color: '#fff' }}></i>
        </a>
      </div>
      <p>World Travel &copy; 2020, All Rights Reserved</p>
    </footer>
  );
}

export default FooterSection;
