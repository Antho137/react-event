import React from 'react'

const About = () => {
  return (
    <div className="bg-blue-200 relative pt-20 min-h-dvh xl:px-15">
      <h1 className='bg-slate-100 w-70 md:w-80 lg:w-80 text-3xl sm:text-4xl text-blue-900 text-center pt-1 pb-2 mx-auto mt-5 lg:mt-5 font-light rounded-md'>About the Event</h1>
      <div className="w-full text-center lg:text-xl pt-5 px-10 sm:pt-7 lg:pt-10 px-10 lg:px-20 xl:px-30">
        <p className='uppercase text-orange-600 text-sm mb-2 font-medium'>December 04-05, 2025</p>
        <p className='sm:px-10 md:px-20 mx-auto'><span className='text-orange-600'>React Angola</span> is a two days conference designed for developers who want to increase their understanding of React and get ready with the latest trends in React and Web development. <span className='text-orange-600'>Our conference </span>is to learn, and share experiences with developers of all backgrounds. To join us, you will get the opportunity to take your skills to the next level.</p>
      </div>
      <div className='relative text-center pt-10 pb-5 px-10 sm:px-10 lg:px-20 xl:px-30' id='location'>
        <h2 className='text-3xl text-blue-900 pb-5 font-light'>Location of the Event</h2>
        <div className='w-[100%] flex flex-col justify-center items-center sm:flex-row sm:justify-between gap-5 sm:px-10 lg:px-20 xl:px-30'>
          <div className='w-[100%] mx-auto'>
            <p className='bg-white p-4 mx-auto rounded-md'>The conference will take place at <span className='text-orange-600'>Hotel Trópico de Luanda</span>. It is an authentic symbol of the city. It has a modern conference hall that corresponds perfectly to the event. Located in the <span className='text-orange-600'>heart of the capital</span>, it is near of most of the cultural and historic patrimonies.</p>
          </div>
          <div className='w-[100%]'>
            <img 
              src='./images/conf-room.jpg' 
              alt='Conference Room' 
              className='mx-auto rounded-md' 
            />
          </div>
        </div>
      </div>
      <div className='text-center py-5 px-10 sm:px-10 lg:px-20 xl:px-30'>
        <h2 className='text-3xl text-blue-900 pb-3 font-light'>Event Location Environment</h2>
        <div className='w-full sm:px-10 lg:px-20 xl:px-30'>
          <p>As the administrative center of the country, Luanda is for excellence the local for business opportunities. Also, It is a true destination for discovery.</p>
          <div className='bg-slate-200 flex flex-col justify-center items-center md:flex-row justify-between gap-2 my-5 mx-auto p-5 rounded-md'>
            <div className='text-center'>
              <figure className='pb-0 mb-0'>
                <img src='./images/palacio-de-ferro.jpg' alt='Palacio de Ferro' className='p-4 pb-1 mx-auto rounded-sm' />
                <figcaption className='text-orange-600 text-sm'>Palacio de Ferro</figcaption>
              </figure>
              <p className='text-sm px-4 pt-0'>Historical building in the heart of Luanda.</p>
            </div>
            <div className='text-center'>
              <figure className='pb-0 mb-0'>
                <img src='./images/ilha-do-mussulo.jpg' alt='Ilha do Mussulo'    className='p-4 pb-1 mx-auto rounded-sm' />
                <figcaption className='text-orange-600 text-sm'>Ilha do Mussulo</figcaption>
              </figure>
              <p className='text-sm px-4 pt-0'>An outer beach to the Atlantic Ocean.</p>
            </div>
            <div className='text-center'>  
              <figure className='pb-0 mb-0'>
                <img src='./images/miradouro-da-lua.jpg' alt='Miradouro da Lua' className='p-4 pb-1 mx-auto rounded-sm' />
                <figcaption className='text-orange-600 text-sm'>Mirradouro da Lua</figcaption>
              </figure>
              <p className='text-sm px-4 pt-0'>Full splendor of the moon-like landscape.</p>
            </div>
          </div>
        </div>
      </div>
      <div className='text-center pt-5 pb-20 px-10 sm:px-10 lg:px-20 xl:px-30'>
        <h2 className='text-3xl text-blue-900 pb-5 font-light'>Event Code of Conduct</h2>
        <div className='flex flex-col justify-center items-center md:flex-row md:justify-between gap-5 sm:px-10 lg:px-20 xl:px-25'>
          <p className='bg-slate-200 p-4 rounded-md'>The code of conduct at the conference is that all participants help ensuring a healthy, peaceful and safe environment for everybody. We are expecting cooperation from all of us about.</p>
          <p className='bg-slate-200 p-4 rounded-md'>Please, report immediately any incident you have witnessed or been involved. You can do it by contacting the conference organizer team. We want everyone to have a memorable experience.</p>
        </div>
      </div>
    </div>
  )
}

export default About;