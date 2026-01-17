
const userModel = require("../model/UserModel")

const getapi = async (req, res) => {

    const users = await userModel.find();

    res.json({
        "message": "Data fatch Succsefully",
        data: users
    });
};

const postdata = async (req, res) => {

    console.log(req.body);


    const fndata = await userModel.create(req.body);
    res.json(
        {
            message: "Data Update Succsefully",
            data: fndata
        }
    )
}


const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email ,password });

    console.log(user.password, password);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        data: null
      });
    }

    if (user.password !== password) {
      return res.json({
        message: "Password incorrect"
      });
    }

    return res.status(200).json({
      message: "Login successful",
      data: user
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};



module.exports = {

    getapi,
    postdata,
    login


}