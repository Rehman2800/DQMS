'use client'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { Button, Alert, AlertTitle, Grid, Autocomplete, TextField, Box, Chip } from '@mui/material'
import { UserRoundPlus, Building2, ArrowRightLeft } from 'lucide-react'
import * as React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { useLoader } from '@/context/LoaderContext'
import axiosAuth from "@/lib/axios.js";

const CardUser = () => {
  const navigate = useRouter();
  const params = useParams();
  const id = params.id;

  const { setLoading } = useLoader();

  const [manager, setManager] = useState(null);
  const [cities, setCities] = useState([]);
  const [branches, setBranches] = useState([]);

  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);

  // 1. Combine the initial fetches into one robust function
  const fetchInitialData = async () => {
    try {
      setLoading(true);

      // Promise.all runs both requests in parallel and waits for BOTH to finish
      const [managerRes, citiesRes] = await Promise.all([
        axiosAuth.get(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT}/get/employee/${id}`),
        axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/cities`)
      ]);

      setManager(managerRes.data.employee);
      setCities(citiesRes.data.cities);

    } catch (error) {
      console.error("Data Fetch Error:", error);
      toast.error("Failed to load initial data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const getBranchesByCity = async () => {
    try {
      setLoading(true)
      const res = await axiosAuth.get(`${process.env.NEXT_PUBLIC_BRANCH_ENDPOINT}/get/branches/${selectedCity}`);
      console.log("Selected Branch: ", res)
      console.log("City: ", selectedCity)
      setBranches(res.data.branches);
    } catch (e) {
      console.log(e)
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    getBranchesByCity();
  }, [selectedCity])

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBranch) return;

    const res = await axiosAuth.post(`${process.env.NEXT_PUBLIC_EMPLOYEE_ENDPOINT} / assign / branch`, {
      manager_id: id,
      branch_id: selectedBranch.id,
      perform_swap: !!selectedBranch?.active_manager
    });

    if (res.data.status) {
      toast.success(res.data.message);
      navigate.push('/admin/dashboard/manager');
    }
  };

  return (
    <div className='flex justify-center p-5'>
      <Card className='w-[950px] shadow-2xl border-t-4 border-blue-600'>
        {/* Header */}
        <div className='h-32 bg-blue-500 flex items-center px-10 border-b'>
          <div className='p-3 bg-blue-300 rounded-lg shadow-lg mr-5 text-white'>
            <ArrowRightLeft size={30} />
          </div>
          <div>
            <h1 className='text-2xl font-bold text-white'>Branch Transfer</h1>
            <p className='text-white'>Transfer or swap managers</p>
          </div>
        </div>

        <CardContent className='p-10'>
          <form onSubmit={handleOnSubmit}>

            {/* ROW 1: INFO CARDS */}
            <Grid container spacing={3} className='mb-10'>
              <Grid item xs={6}>
                <Box className='p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-center'>
                  <UserRoundPlus size={32} className='text-blue-600 mr-4' />
                  <div>
                    <p className='text-xs font-bold text-blue-600 uppercase tracking-tighter'>Manager to Move</p>
                    <p className='text-lg font-bold text-gray-800'>{`${manager?.user?.first_name} ${manager?.user?.last_name}`}</p>
                  </div>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box className='p-4 bg-purple-50 border border-purple-100 rounded-xl flex items-center'>
                  <Building2 size={32} className='text-purple-600 mr-4' />
                  <div>
                    <p className='text-xs font-bold text-purple-600 uppercase tracking-tighter'>Current Branch</p>
                    <p className='text-lg font-bold text-gray-800'>{manager?.branch?.name || 'Unassigned'}</p>
                  </div>
                </Box>
              </Grid>
            </Grid>

            {/* ROW 2: AUTOCOMPLETE FIELDS */}
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <Autocomplete
                  options={cities}
                  className='capitalize'
                  getOptionLabel={(option) => option || ""}
                  onChange={(event, newValue) => {
                    setSelectedCity(newValue);
                  }}
                  renderInput={(params) => <TextField {...params} label="Search City" variant="outlined" />}
                />
              </Grid>

              <Grid item xs={6}>
                <Autocomplete
                  disabled={!selectedCity}
                  options={branches}
                  getOptionLabel={(option) => option.name || ""}
                  onChange={(event, newValue) => setSelectedBranch(newValue)}
                  renderOption={(props, option) => (
                    <li {...props} className="flex justify-between items-center p-2 cursor-pointer hover:bg-gray-50">
                      <span className='font-medium'>{option.name}</span>
                      {option.active_manager ? (
                        <Chip label="Occupied" size="small" color="warning" variant="outlined" sx={{ fontSize: '10px' }} />
                      ) : (
                        <Chip label="Vacant" size="small" color="success" variant="outlined" sx={{ fontSize: '10px' }} />
                      )}
                    </li>
                  )}
                  renderInput={(params) => <TextField {...params} label="Search Target Branch" variant="outlined" />}
                />
              </Grid>
            </Grid>

            {/* SWAP WARNING ALERT */}
            {selectedBranch?.active_manager && (
              <Alert severity="warning" className='mt-8 border border-orange-200' icon={<ArrowRightLeft />}>
                <AlertTitle className='font-bold'>Automatic Swap Detection</AlertTitle>
                <strong>{selectedBranch.name}</strong> is currently managed by <strong>{selectedBranch.active_manager.name}</strong>.
                Proceeding will <strong>archive</strong> the current manager and transfer <strong>{manager?.user?.first_name}</strong>.
              </Alert>
            )}

            {/* ACTIONS */}
            <div className='mt-10 pt-6 border-t flex justify-end gap-3'>
              <Button onClick={() => navigate.back()} variant='outlined' color="inherit" sx={{ px: 4 }}>
                Cancel
              </Button>
              <Button
                type='submit'
                variant='contained'
                color={selectedBranch?.active_manager ? "warning" : "primary"}
                disabled={!selectedBranch}
                sx={{ px: 6, py: 1.5, fontWeight: 'bold' }}
              >
                {selectedBranch?.active_manager ? 'Confirm Swap & Transfer' : 'Complete Transfer'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CardUser
