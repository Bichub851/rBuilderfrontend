import React, { useEffect, useState } from 'react'
import { FaRegEdit } from 'react-icons/fa'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { getAResumeAPI, updateAResumeAPI } from '../service/allAPI';
import Swal from 'sweetalert2';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 800,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
  maxHeight: "90vh"
};
function Edit({ resumeid,setuserinput }) {
  const [edituserinput, setedituserinput] = useState(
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
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
    getAResume()
  }
  const handleClose = () => setOpen(false);
  const skillsuggessions = ["REACT", "HTML", "CSS", "JS", "PYTHON", "MONGODB"]
  console.log(resumeid);

  const getAResume = async () => {
    const result = await getAResumeAPI(resumeid)
    console.log(result);
    setedituserinput(result.data)

  }
  console.log(edituserinput);
   const [inputskill, setinputskill] = useState("");
 const addskill = (inputskill) => {
        console.log(`user input skill is ` + inputskill);
        if (inputskill) {
            if (edituserinput.skill.includes(inputskill)) {
                alert(`given skill is already exist`)
            } else {
                setedituserinput({ ...edituserinput, skill: [...edituserinput.skill, inputskill] })
            }
        }
    }
    const removeskill = (skill) => {
        setedituserinput({ edituserinput, skill: edituserinput.skill.filter(item => item != skill) })
    }
  // useEffect(()=>{
  //   getAResume()
  // },[handleOpen]
  // )
  const updateAResume= async()=>{
    try{const result = await updateAResumeAPI(resumeid,edituserinput)
    console.log(result);
    
    if(result.status===200){
      setuserinput(result.data)
 Swal.fire({
                title: "Good job!",
                text: "resume added successfully",
                icon: "success",
                confirmButtonText:`back`
            });
            handleClose()
    }else{
       Swal.fire({
                      icon: "error",
                      title: "Oops...",
                      text: "error! resume added failed",
                      confirmButtonText:`back`
                  });
    }
    }catch{
       Swal.fire({
                      icon: "error",
                      title: "Oops...",
                      text: "error! resume added failed",
                      confirmButtonText:`back`
                  });
    }
  }


  return (
    <>
      <p>  <button onClick={handleOpen} className='btn btn-primary'><FaRegEdit /></button></p>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Your Resume
          </Typography>
          <div id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h1>Personal Details</h1>
              <div className="row p-3">
                <TextField value={edituserinput.professionaldata.name} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, name: e.target.value } })} id="full-name" label="Full Name" variant="standard" />
                <TextField value={edituserinput.professionaldata.jobtitle} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, jobtitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" />
                <TextField value={edituserinput.professionaldata.location} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, location: e.target.value } })} id="location" label="Location" variant="standard" />
              </div>
            </div>
            <div>
              <h1>Contact Details</h1>
              <div className="row p-3">
                <TextField value={edituserinput.professionaldata.email} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, email: e.target.value } })} id="email" label="Email" variant="standard" />
                <TextField value={edituserinput.professionaldata.phone} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, phone: e.target.value } })} id="phone-number" label="Phone Number" variant="standard" />
                <TextField value={edituserinput.professionaldata.git} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, git: e.target.value } })} id="github" label="GitHub Profile Link" variant="standard" />
                <TextField value={edituserinput.professionaldata.linkedin} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, linkedin: e.target.value } })} id="linkedin" label="Linkedin Profile Link" variant="standard" />
                <TextField value={edituserinput.professionaldata.portfolio} onChange={(e) => setedituserinput({ ...edituserinput, professionaldata: { ...edituserinput.professionaldata, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" />
              </div>
            </div>
            <div>
              <h1>Educational Details</h1>
              <div className="row p-3">
                <TextField value={edituserinput.educationaldata.course} onChange={(e) => setedituserinput({ ...edituserinput, educationaldata: { ...edituserinput.educationaldata, course: e.target.value } })} id="course-name" label="Course Name" variant="standard" />
                <TextField value={edituserinput.educationaldata.college} onChange={(e) => setedituserinput({ ...edituserinput, educationaldata: { ...edituserinput.educationaldata, college: e.target.value } })} id="college-name" label="College name" variant="standard" />
                <TextField value={edituserinput.educationaldata.university} onChange={(e) => setedituserinput({ ...edituserinput, educationaldata: { ...edituserinput.educationaldata, university: e.target.value } })} id="iniversity" label="University" variant="standard" />
                <TextField value={edituserinput.educationaldata.year} onChange={(e) => setedituserinput({ ...edituserinput, educationaldata: { ...edituserinput.educationaldata, year: e.target.value } })} id="passout" label="Year of passout" variant="standard" />
              </div>
            </div>
            <div>
              <h1>Professional Details</h1>
              <div className="row p-3">
                <TextField value={edituserinput.experience.jobrole} onChange={(e) => setedituserinput({ ...edituserinput, experience: { ...edituserinput.experience, jobrole: e.target.value } })} id="job-internship" label="Job or internship" variant="standard" />
                <TextField value={edituserinput.experience.company} onChange={(e) => setedituserinput({ ...edituserinput, experience: { ...edituserinput.experience, company: e.target.value } })} id="company-name" label="Company name" variant="standard" />
                <TextField value={edituserinput.experience.joblocation} onChange={(e) => setedituserinput({ ...edituserinput, experience: { ...edituserinput.experience, joblocation: e.target.value } })} id="location" label="Location" variant="standard" />
                <TextField value={edituserinput.experience.duration} onChange={(e) => setedituserinput({ ...edituserinput, experience: { ...edituserinput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />

              </div>
            </div>
            <div>
              <h1>Skills</h1>
               <div>
                    <h1>Skills</h1>
                    <div className="row p-3">
                        <div className="d-flex align-items-center justify-content-between">
                            <TextField
                                value={inputskill}
                                onChange={(e) => setinputskill(e.target.value)}
                                sx={{ width: "550px" }}
                                id="skills"
                                label="Enter skills"
                                variant="standard"
                            />
                            <Button onClick={() => addskill(inputskill)} variant="outlined">
                                ADD
                            </Button>
                        </div>

                        <div className="mt-4">
                            <h4>Suggestions</h4>
                            <div className="d-flex gap-4 flex-wrap mt-3">
                                {skillsuggessions.map((userskill) => (
                                    <Button
                                        key={userskill}
                                        onClick={() => addskill(userskill)}
                                        variant="contained"
                                    >
                                        {userskill}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-3">
                            <h4>Added Skills</h4>
                            {edituserinput.skill && edituserinput.skill.length > 0 ? (
                                edituserinput.skill.map((item) => (
                                    <span key={item} className="btn btn-primary me-3 mb-2">
                                        {item}
                                        <button
                                            onClick={() => removeskill(item)}
                                            className="btn text-light ms-2 p-0"
                                            style={{ fontWeight: "bold" }}
                                        >
                                            ×
                                        </button>
                                    </span>
                                ))
                            ) : (
                                <p className="text-muted">No skills added yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div>
              <h1>Professional Summary</h1>
              <div className="row p-3">

                <TextField value={edituserinput.summary} onChange={e => setedituserinput({ ...edituserinput, summary: e.target.value })} multiline rows={5} id="duration" label="Duration" variant="standard" />


              </div>
            </div>
            <div className='d-flex justify-content-end gap-3'>
              <Button variant='outlined'>Cancel</Button>
              <Button onClick={updateAResume} type='button' variant='contained'>Update</Button>
            </div>
          </div>
        </Box>
      </Modal>
    </>
  )
}

export default Edit
