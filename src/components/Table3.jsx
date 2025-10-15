const Table3 = () => {
    return (
        <table className='table-auto w-full mx-auto my-5'>
            <thead>
              <tr>
                <th>Time</th>
                <th>Topic</th>
                <th>Guest</th>
              </tr>
            </thead>
            <tbody className='text-center text-sm'>
              <tr className='my-2'>
                <td className='p-2'>7.30 AM - 8.50 AM</td>
                <td className='p-2'>Breakfeast time</td>
                <td className='p-2'>Conference guests</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>9.00 AM - 9.50 AM</td>
                <td className='p-2'>The Future of Fullstack Development</td>
                <td className='p-2'>Kent C. Dodds</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>10.00 AM - 10.50 AM</td>
                <td className='p-2'>How to solve complex problems with React</td>
                <td className='p-2'>Delba Oliveira</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>10.50 AM - 11.20 AM</td>
                <td className='p-2'>Coffee Break</td>
                <td className='p-2'>Conference guests</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>11.20 AM - 12.20 AM</td>
                <td className='p-2'>Workshop</td>
                <td className='p-2'>React team</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>12.30 AM - 2.00 PM</td>
                <td className='p-2'>Lunch</td>
                <td className='p-2'>Conference guests</td>
              </tr>
            </tbody>
        </table>
    )
}

export default Table3;