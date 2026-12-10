'use client'
import React, { useEffect, useState } from 'react'
import DashboardCard from './DashboardCard'
import axiosInstance from '@/utils/axiosInstance'

const Dashboard = () => {
  const [data,setData] = useState([])
  const instance=axiosInstance();

  useEffect(()=>{
    const fetchData=async()=>{
      try {
        const {data}=await instance.get("/dashboard")
        if(data.success){
          setData(data.data)
        }
      } catch (error) {
        console.log(error)
      }
    }
    fetchData()
  },[])

  return (
    <div className="p-4 sm:ml-52">
      <div className="p-4 border-2 shadow-xl rounded-lg mt-14">
        {/* Header Section */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl text-[#12344d] font-bold">Dashboard</h2>
        </div>
        <div className="mt-8">
        <DashboardCard data={data} />   
        </div>
      </div>
    </div>
  )
}

export default Dashboard
