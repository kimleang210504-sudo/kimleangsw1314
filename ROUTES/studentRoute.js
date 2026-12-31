const express = require("express");
const router = express.Router();

const { getAllStudent, CreatStudent, getStudentByID } = require("../CONTROLLER/studentController");

// 1. Using Method GET+Status 200
router.get("/", getAllStudent);

// 2. Using Method POST+Status 201
router.post("/", CreatStudent);
// 3 using method get +> studentbyid
router.get("/:id",getStudentByID);

module.exports = router;
