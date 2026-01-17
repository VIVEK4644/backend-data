const router = require("express").Router()

const employeecontroller = require("../controller/EmployeeController")


router.get("/getdata" , employeecontroller.getuser)
router.post("/adddata" , employeecontroller.adduser)
router.delete("/delete/:id" , employeecontroller.deleteuser)
router.put("/update/:id" , employeecontroller.updateuser)


module.exports = router