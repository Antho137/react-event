const Table4 = () => {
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
                <td className='p-2'>Modern Patterns for Developing React Apps</td>
                <td className='p-2'>Alex Banks</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>3.00 AM - 3.50 AM</td>
                <td className='p-2'>Best practices for a real-world React application</td>
                <td className='p-2'>Robin Wieruch</td>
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
                <td className='p-2'>6.30 PM - 7.00 PM</td>
                <td className='p-2'>Final considerations</td>
                <td className='p-2'>Conference Manager</td>
              </tr>
              <tr className='my-2'>
                <td className='p-2'>7.00 PM - 8.30 PM</td>
                <td className='p-2'>Diner</td>
                <td className='p-2'>Conference guests</td>
              </tr>
            </tbody>
        </table>
    )
}

export default Table4;