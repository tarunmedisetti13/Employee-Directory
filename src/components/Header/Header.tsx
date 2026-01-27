import Logo from '../../assets/images/saketa.jpg';
import './Header.scss';
import Profile from '../../assets/images/profile.jpg';

const Header = () => {
  return (
    <header className='d-flex justify-content-between align-items-end'>
        <div className='d-flex gap-3 align-items-center'>
            <div>
                <img src={Logo} alt="App Logo" id='app-logo' />
            </div>
            <div>
                <h2 id='app-name' className='fw-light mb-0'>Employee Directory</h2>
                <p className='mb-0 fw-light'>The Ultimate People Directory Experience</p>
            </div>
        </div>
        <div className='d-flex align-items-end gap-2'>
            <h1 className='fw-light mb-0 fs-4'><span id='welcome-text'>Welcome,</span> Andrew Philips</h1>
            <img src={Profile} alt="" className='profile-img' /> 
        </div>
    </header>
  )
}

export default Header