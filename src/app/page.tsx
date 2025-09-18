"use client"

import Header from '@/components/Header'
import { Button, FormControl, InputLabel, MenuItem, Paper, Select, SelectChangeEvent, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { UZ_REGIONS } from './store/location-data'

function Home() {
  const [region, setRegion] = useState<string>('')
  const [district, setDistrict] = useState<string>('')

  const handleChange = (event: SelectChangeEvent) => {
    setRegion(event.target.value)
  }

  const handleDistrictChange = (event: SelectChangeEvent) => {
    setDistrict(event.target.value)
  }

  return (
    <div className='relative  h-screen w-full'>
      <Header />
      <Paper  className='w-[500px] absolute flex flex-col gap-5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-10'>
        <Typography variant='h6' fontWeight={600} className='mt-10'>
          Register
        </Typography>

        <TextField label="Full Name" variant="outlined" fullWidth />
        <TextField label="Email" variant="outlined" fullWidth />
        <TextField label="Password" variant="outlined" type='password' fullWidth />

        <FormControl fullWidth>
          <InputLabel className='bg-white px-2' id='region-label'>Region</InputLabel>
          <Select fullWidth labelId='region-label' value={region} onChange={handleChange}>
            {UZ_REGIONS.map((region) => (
              <MenuItem key={region.name} value={region.name}>
                {region.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth className='mt-5'>
          <InputLabel className='bg-white px-2' id='district-label'>District</InputLabel>
          <Select
            labelId='district-label'
            value={district}
            onChange={handleDistrictChange}
            disabled={!region}
            fullWidth
          >
            {UZ_REGIONS.find((r) => r.name === region)?.districts.map((district) => (
              <MenuItem key={district} value={district}>
                {district}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant='contained' color='primary' className='mt-5'>
          Submit
        </Button>
      </Paper>
    </div>
  )
}

export default Home