import { cn } from '@/lib/utils'
import React from 'react'


type Props = {
    state: boolean,
    className?: string,
    children: React.ReactNode,
    color?: string
}


const index = ({state, children, className, color} : Props) => {
  return state ? (<div className={cn(className)}>
    

  </div>) : (<div></div>)
}

export default index