import commomAPI from "./commonAPI"
import BASEURL from "./serverURL"

//add resume
export const addResumeAPI= async(reqBody)=>{
    return await commomAPI("POST",`${BASEURL}/all-resumes`,reqBody)
}
//get a resume
export const getAResumeAPI= async(id)=>{
    return await commomAPI("GET",`${BASEURL}/all-resumes/${id}`,{})// path parametr
}


//update resume
export const updateAResumeAPI= async(id,reqBody)=>{
    return await commomAPI("PUT",`${BASEURL}/all-resumes/${id}`,reqBody)
}
//get all resume
export const getAllResumeAPI= async()=>{
    return await commomAPI("GET",`${BASEURL}/all-resumes`)
}

//delete resume
export const deleteAResumeAPI= async(id)=>{
    return await commomAPI("DELETE",`${BASEURL}/all-resumes/${id}`)
}