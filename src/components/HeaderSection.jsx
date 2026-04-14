import React from 'react';
import NavigationBar from '../components/NavigationBar';

function HeaderSection() {
  return (
    <header className='header'>
      <NavigationBar />
      <div className="header-content">
        <h1 className='lg-heading text-light main-heading'>travel the world</h1>
        <p className='text-light'>travel the world, experience the greateness, it's the best gift given by nature</p>
        <a href="#explore" className='btn btn-primary text-red md-heading'>Explore Places</a>
      </div>
    </header>
  );
}

export default HeaderSection;
