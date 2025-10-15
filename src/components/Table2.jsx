const Table2 = () => {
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
                <td className='p-2'>2.00 PM - 2.50 PM</td>
                <td className='p-2'>Design and build web applications with React</td>
                <td className='p-2'>Carlos S. Roldán</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>3.00 AM - 3.50 AM</td>
                <td className='p-2'>Build cross-platform projects with React</td>
                <td className='p-2'>Roy Derks</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>3.50 PM - 4.20 PM</td>
                <td className='p-2'>Coffee Break</td>
                <td className='p-2'>Conference guests</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>4.20 PM - 5.20 PM</td>
                <td className='p-2'>Workshop</td>
                <td className='p-2'>React team</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>5.30 PM - 6.30 PM</td>
                <td className='p-2'>Discussion Forum Groups</td>
                <td className='p-2'>React team</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>6.30 PM - 8.00 PM</td>
                <td className='p-2'>Diner</td>
                <td className='p-2'>Conference guests</td>
              </tr>
            </tbody>
        </table>
    )
}

export default Table2;