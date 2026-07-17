import React from 'react'

const TaskStats = ({taskCounts}) => {
   
  


  return (



      <div className=' mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>

      <div className='rounded-xl p-6 border-2 border-red-400 bg-zinc-900'>
        <h2 className='text-3xl font-bold'>{taskCounts.totalTasks}</h2>
        <h3 className='text-xl mt-0.5 font-medium'>All Tasks</h3>
      </div>
      <div className='rounded-xl p-6 border-2 border-yellow-400 bg-zinc-900'>
        <h2 className='text-3xl font-bold'>{taskCounts.pendingTasks}</h2>
        <h3 className='text-xl mt-0.5 font-medium'>Pending Tasks</h3>
      </div>
      <div className='rounded-xl  p-6 border-2 border-blue-400 bg-zinc-900'>
        <h2 className='text-3xl  font-bold'>{taskCounts.progressTasks}</h2>
        <h3 className='text-xl mt-0.5  font-medium'>Tasks in Progress</h3>
      </div>
      <div className='rounded-xl  p-6 border-2 border-green-400 bg-zinc-900'>
        <h2 className='text-3xl font-bold'>{taskCounts.completedTasks}</h2>
        <h3 className='text-xl mt-0.5 font-medium'>Completed Tasks</h3>
      </div>
    </div>
  )
}

export default TaskStats