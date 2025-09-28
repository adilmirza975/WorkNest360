import React from 'react'
import Header from '../other/Header'
import TaskNumberList from '../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = () => {
  return (
    <div className='h-screen w-screen bg-[#111] text-white p-10 '>
      <Header/>
      <TaskNumberList/>
      <TaskList/>
    </div>
  )
}

export default EmployeeDashboard
