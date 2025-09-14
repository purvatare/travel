import React from 'react'
import { Button } from "@/components/ui/button"

function Header() {
  return (
    <div className='flex justify-between items-center px-5 shadow-sm'>
        <img src='/travellogo.png' alt='Logo' className='w-16 h-16'/>
        <div>
            <Button>Sign in</Button>

        </div>


    </div>
  )
}

export default Header