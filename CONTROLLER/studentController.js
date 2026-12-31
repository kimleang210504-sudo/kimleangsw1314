const liststudent = require("../MODEL/studentModel");

// 1. Create getAllStudent() => Status 200 -> Success 
const getAllStudent = (req, res) => {
    return res.status(200).json({
        status: 200,
        message: "Student get successfully",
        data: liststudent
    });
};

// 2. Create CreatStudent() -> Post(status:201) -> Create
const CreatStudent = (req, res) => {
    const { student, studentname, gender, age, subject, payment } = req.body || {};
    const name = studentname ?? student ?? "";
    const newstudent = {
        studentid: liststudent.length + 1,
        studentname: typeof name === "string" ? name.trim() : name,
        gender: gender,
        age: age,
        subject: subject,
        payment: payment
    };

    liststudent.push(newstudent);
    return res.status(201).json({
        status: 201,
        message: "Student create successfully",
        data: newstudent
    });
};
// 3. create getstudentBy 10() -> (status 400,408,200)
const getStudentByID = (req,res)=>{
const id = Number(req.params.id);

// A set stuatus code 400 bd request
if(!Number.isInteger(id) || id<0){
    return res.status(400).json({
        status: 400,
        message:" status ID must be interger not string"
    });
}
const findstudent= liststudent.find(
    s => s.studentid === id
);
// B set status code 404 not found
if (!findstudent){
    return res.status(404).json({
        status:404,
        message: "Student ID not found, check again"
    });
}

// c set status code 200 -> get ID sucess
return res.status(200).json({
    status:200,
    message: "Student Get ID successfully",data: findstudent
});
}

module.exports = {
    getAllStudent,
    CreatStudent,
    getStudentByID
};
