import Sidebar from '@/components/Global/sidebar'
import React from 'react'

type Props = {
    children: React.ReactNode
    params: { slug: string }
}



const layout = ({ children, params }: Props) => {
    //Query
    //WIP: query cliet fetch data

    

  return (
      <div className='p-3'>
          
          <Sidebar slug={params.slug} />
          {/* <Navbar /> */}
      
      </div>
  )
}

export default layout