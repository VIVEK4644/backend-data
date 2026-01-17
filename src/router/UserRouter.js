const router = require("express").Router()


const UserController = require("../controller/UserController")


router.get("/user",UserController.getapi);
router.post("/user",UserController.postdata);
router.post("/loginuser",UserController.login)


module.exports = router