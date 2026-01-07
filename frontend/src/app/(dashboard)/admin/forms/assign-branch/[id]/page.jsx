'use client'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, TextField } from '@mui/material'
import { Cog } from 'lucide-react'
import { Wrench } from 'lucide-react'
import { UserRoundPlus } from 'lucide-react'
import * as React from 'react'
import Box from '@mui/material/Box'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import axiosAuth from "@/lib/axios.js";

const CardUser = () => {
  const navigate = useRouter()
  const params = useParams()
  const id = params.id

  const [manager, setManager] = useState()
  const getManager = async () => {
    const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/employee/${id}`)
    console.log(res.data.employee)
    setManager(res.data.employee)
  }

  const [branches, setBranches] = useState([])
  const getBranches = async () => {
    const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/branches/without/managers`)
    console.log(res.data.branches)
    setBranches(res.data.branches)
  }
  useEffect(() => {
    getManager()
    getBranches()
  }, [])

  const [branchId, setBranchId] = useState()
  const handleOnSubmit = async (e) => {
    e.preventDefault()
    const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/assign/branch/${id}/${branchId}`)
    if (res.data.status) {
      toast.success(res.data.message)
      navigate.push('/admin/dashboard/manager')
    }

    console.log(res)
  }

  return (
    <div className="flex justify-center">
      <Card className="w-[900px]">
        <div
          className="h-48 bg-gradient-to-r from-blue-600 to-purple-800 flex items-center justify-center px-8 rounded-t-lg rounded-b-none shadow-md">
          <span className="p-3 mr-2 bg-white border-10 border-purple-200 rounded-lg">
            <UserRoundPlus size={35} className="text-blue-700" />
          </span>
          <h1 className="text-white text-3xl font-semibold">Assign Branch</h1>
        </div>

        <CardContent className="relative">
          <form onSubmit={handleOnSubmit}>
            <div className="w-full h-25 p-5 bg-gray-100 rounded-lg flex justify-start items-center">
              <div className="p-5 bg-blue-500 rounded-lg flex justify-center items-center">
                <UserRoundPlus size={30} color="white" />
              </div>
              <div className="flex flex-col ml-3">
                <span>Manager</span>
                <span className="text-2xl font-bold">{`${manager?.user?.first_name} ${manager?.user?.last_name}`}</span>
              </div>
            </div>

            <div className="mt-8">
              <Box sx={{ minWidth: 120 }}>
                <FormControl fullWidth>
                  <InputLabel id="demo-simple-select-label">Select Branch</InputLabel>
                  <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Select Branch">
                    {branches?.map(branch => {
                      return (
                        <MenuItem key={branch.id} onClick={() => setBranchId(branch.id)} value={branch.id}>
                          {branch.name}
                        </MenuItem>
                      )
                    })}
                  </Select>


                  <div className="mt-10 flex justify-center">
                    <Button variant="outlined" className="mr-5">
                      Cancel
                    </Button>
                    <Button variant="contained" type={'submit'} disabled={!branchId}>Save</Button>
                  </div>
                </FormControl>
              </Box>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardUser
