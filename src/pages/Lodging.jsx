import { IoIosStar } from 'react-icons/io';

const Hotel = () => {
  return (
    <div className="bg-blue-200 relative text-center pt-20 min-h-dvh">
      <h1 className='bg-slate-100 w-70 md:w-80 lg:w-70 text-3xl sm:text-4xl text-blue-900 pt-1 pb-2 mx-auto mt-5 font-light rounded-md'>Event Lodging</h1>
      <p className='text-xl pt-10 px-10 md:px-25 lg:px-40 xl:px-60 mx-auto'>Just the local of the conference will serve as lodgement to all interested participants. This luxurious place offers opportunities for relaxation and recreation at the break and rest times.</p>
      <div className="bg-slate-200 flex flex-col justify-center items-center sm:flex-row gap-3 lg:gap-5 my-10 py-10 px-10 md:px-10 lg:px-30 xl:px-50">
        <div className='w-[100%]'>
          <h2 className='text-3xl text-orange-700 font-light'>Hotel Trópico Luanda</h2>
          <div className='text-orange-400 pb-5 pt-1 flex justify-center items-center'>
            <IoIosStar /> <IoIosStar /> <IoIosStar /> <IoIosStar />
          </div>
          <p className='text-xl'>With 50 years of history, it is an authentic symbol of the city. It is a four-star hotel, located in the heart of the Luanda. It offers its experience and reliability.</p>
        </div>
        <div className='w-[100%]'>
          <img 
            src='./images/Tropico.jpg' 
            alt='Hotel Tropico' 
            className='mx-auto rounded-md' />
        </div>
      </div>
      <div className='px-10'>
        <p className='bg-white md:w-150 text-2xl text-orange-700 p-4 my-10 mx-auto rounded-md'>The ticket for two conference days give the right to lodging, food and drinks.</p>
      </div>
      <div className="mx-auto pt-5 pb-20 px-10">
        <div className='w-[100%] flex flex-wrap justify-center items-center md:flex-row justify-between gap-5 py-5 text-center mx-auto lg:px-10 xl:px-20'>
          <img src='./images/Tropico-quarto.jpg' alt='Tropico Quarto' className='rounded-md' />
          <img src='./images/Tropico-relaxe.jpg' alt='Tropico Relaxe' className='rounded-md' />
          <img src='./images/Tropico-sala-reuniao.jpg' alt='Tropico Sala de Reunião' className='rounded-md' />
          <img src='./images/tropico-sala.jpg' alt='Tropico Sala' className='rounded-md' />
          <img src='./images/tropico-resto.jpg' alt='Tropico Resto' className='rounded-md' />
          <img src='./images/tropico-restaurante.jpg' alt='Tropico Restaurante' className='rounded-md' />
        </div>
      </div>
    </div>
  )
}

export default Hotel;