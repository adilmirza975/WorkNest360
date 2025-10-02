import {React,useEffect} from 'react'

import './index.css'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import {setLocalStorage,getLocalStorage} from './utils/LocalStorage'

const App = () => {
  
  // we want to call the data of localstorage, 
  useEffect(() => {
    setLocalStorage()
    getLocalStorage()
  },)
  

  return (
    <>
     <Login/>
     {/* <EmployeeDashboard/> */}
     {/* <AdminDashboard/> */}

    </>
  )
}

export default App



