import { Box } from '@mui/material'
import React, { useEffect, useState } from 'react'

import Paper from '@mui/material/Paper';

import { Button, Link } from '@mui/material';
import { deleteAResumeAPI, getAllResumeAPI } from '../service/allAPI';
function History() {
  const [userinput, setuserinput] = useState(
    {
      id: "",
      professionaldata: {
        name: "",
        jobtitle: "",
        location: "",
        email: "",
        phone: "",
        git: "",
        linkedin: "",
        portfolio: ""
      },
      educationaldata: {
        course: "",
        college: "",
        university: "",
        year: ""

      },
      experience: {
        jobrole: "",
        company: "",
        joblocation: "",
        duration: ""

      },
      skill: [],
      summary: "",

    }
  )
  const getallresume = async () => {
    const result = await getAllResumeAPI()
    console.log(result);
setuserinput(result?.data)
  }
  useEffect(() => {
    getallresume()
  }, [])
  const deleteresume= async(id)=>{
    const result = await deleteAResumeAPI(id)
    console.log(result);
   getallresume()
  }

  return (
    <>

      <div>
        <h1 className='text-center mt-5'>Download resume history</h1>
        <Link href={"/"} style={{ marginTop: "-50px" }} className='float-end me-5'>Back</Link>
        <Box component="section" className='container-fluid'>
          <div className='row'>
            {userinput?.length > 0 ?
              userinput.map((item, index) => (


                <div className='col-md-4 text-center'>

                  <Paper elevation={3} sx={{ p: 2 }}>
                    <div className='d-flex align-items-center justify-content-between'>
                      {/* <h6>Review at : <br /> 02/06/2025, 7:22:27</h6> */}
                      <h6>resume number : {index + 1}</h6>
                      <button onClick={()=>deleteresume(item?.id)} type='button' className='btn btn-danger'>X</button>
                    </div>
                    <div className='shadow-lg p-3 mt-3'>
                      <h1>{item?.professionaldata.name}</h1>
                      <h6 className='text-primary'>{item?.professionaldata.jobtitle}</h6>
                      <p><span>{item?.professionaldata.location}</span>| <span>{item?.professionaldata.email}</span> | <span>{item?.professionaldata.phone}</span></p>



                    </div>
                  </Paper>
                </div>
              ))
              :
              <h2>no resumes added</h2>
            }
           </div>
            </Box>
          </div>
        </>
        )
}

        export default History
