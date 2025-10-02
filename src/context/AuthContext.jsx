// sabka data from login will be here email,password etc

// in main.jsx our app will be wrapped with AuthContext

import React from 'react'

const AuthContext = ({children}) => {
  return (
    <div className=''>
      {children}
    </div>
  )
}

export default AuthContext