import { Link } from 'react-router-dom';
import ScheduleTabs from '../components/ScheduleTabs';

const Home = () => {
  return (
    <div className="bg-blue-200 relative pt-20 min-h-dvh xl:px-15">
      <h1 className='bg-slate-100 w-70 md:w-80 lg:w-80 text-3xl md:text-4xl text-blue-900 text-center pt-1 pb-2 mx-auto mt-5 lg:mt-5 font-light rounded-md'>React Conference</h1>
      <div className="w-full flex flex-col justify-center items-center sm:flex-row sm:justify-between gap-3 lg:gap-5 pb-10 pt-5 sm:pt-7 lg:pt-15 lg:px-20 px-10 xl:px-30">
        <div className='text-center'>
          <h2 className='text-2xl md:text-3xl text-orange-700 sm:pb-4 mt-0'>An opportunity to deep dive into the latest trends in React</h2>
          <p className='text-md mx-auto'>
            Hotel Trópico, Luanda
            <span className='block'>December 04-05, 2025</span>
            <span className='block'>$550.00</span>
          </p>
          <div className='text-center my-4 mx-auto'>
            <button
              className="w-40 text-white text-sm bg-orange-600 font-medium rounded-lg pt-0.5 pb-1.5 hover:bg-blue-600"
              type="submit">
                <Link to='/register'>Get your ticket</Link>
            </button>
          </div>        
        </div>
        <div>
          <img 
            className='rounded-md'
            src='./images/conf.jpg' 
            alt='Event' 
          />
        </div>         
      </div>
      <div className='bg-slate-200 relative pt-10' id='speakers'>
        <h3 className='text-center text-3xl text-blue-900 mt-5 font-light'>Our Speakers</h3>
        <div className='flex flex-wrap justify-center items-center gap-3 py-10 px-20 sm:px-10 lg:px-20 xl:px-30'>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Tejas.jpg' alt='Tejas Kumar' />
            <p className=''>Tejas Kumar</p>
            <p className='text-sm text-orange-600'>Web Engineer</p>
          </div>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Maximilian.jpg' alt='Max Schwarzmuller' />
            <p className=''>Max Schwarzmüller</p>
            <p className='text-sm text-orange-600'>Web developer</p>
          </div>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Carlos.jpg' alt='Carlos S. Roldán' />
            <p className=''>Carlos S. Roldán</p>
            <p className='text-sm text-orange-600'>Software engineer</p>
          </div>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Roy.jpg' alt='Roy Derks' />
            <p className=''>Roy Derks</p>
            <p className='text-sm text-orange-600'>Software developer</p>
          </div>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Kent.jpg' alt='Kent C. Dodds' />
            <p className=''>Kent C. Dodds</p>
            <p className='text-sm text-orange-600'>Web developer Expert</p>
          </div>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Delba.jpg' alt='Delba Oliveira' />
            <p className=''>Delba Oliveira</p>
            <p className='text-sm text-orange-600'>Front-end engineer</p>
          </div>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Alex.jpg' alt='Alex Banks' />
            <p className=''>Alex Banks</p>
            <p className='text-sm text-orange-600'>Software engineer</p>
          </div>
          <div className='w-50 mx-auto text-center'>
            <img className='bg-white border-1 w-50 h-50 lg:w-40 lg:h-40 mx-auto p-3 rounded-full' src='./images/Robin.jpg' alt='Robin Wieruch' />
            <p className=''>Robin Wieruch</p>
            <p className='text-sm text-orange-600'>Web engineer</p>
          </div>
        </div>
      </div>
      <div className='relative py-10 px-5 sm:px-10 lg:px-30' id='schedule'>
        <h3 className='text-center text-3xl text-blue-900 pb-5 font-light'>Our Schedule</h3>
        <ScheduleTabs /> 
      </div>
    </div>
  )
}

export default Home;