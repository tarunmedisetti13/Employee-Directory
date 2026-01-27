import EmployeeDashoard from '../EmployeeDashboard/EmployeeDashoard';
import Header from '../Header/Header'
import './Home.scss';

const Home = () => {
  return (
    <div id='home' className='h-100'>
        <Header/>
        <hr />
        <EmployeeDashoard/>
    </div>
  )
}

export default Home