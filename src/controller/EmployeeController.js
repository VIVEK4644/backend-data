const UserModel = require("../model/EmployeeModel")

// const userdata = {id : 1, name : "ram"}



const getuser = async (req, res) => {

    console.log("Api Called");
    // console.log(req.body);

    // const userdata = await UserModel.create(req.body);
    const userdata = await UserModel.find();
    res.json({
        message: "Data fatch succsefully",
        data: userdata
    })
};

const deleteuser = async (req, res) => {

    try {
        const id = req.params.id;
        
        const data = await UserModel.findByIdAndDelete(id);
        console.log(data.id);
        if(data){
            res.status(200).json({
            message: "Data fatch succsefully",
            data: data
        })}else
        {
            res.status(404).json({
                message: "Data not fatch succsefully",
                data: null
            })
        }
    }
    catch {
        res.status(500).json({
            message: "Data not fatch succsefully",
            data: null
        })
    }
};

const updateuser = async (req,res)=>{

    try{
        const id = req.params.id;
        const updateuser = await UserModel.findByIdAndUpdate(id,req.body,{new:true})

        if(updateuser){
            res.status(201).json({
                message : "Data Update succsefully",
                data : updateuser
            })
        }else{
            res.status(404).json({
                message : "Data not Update succsefully",
                data : null
            })
        }
    }
    catch(err){
        res.status(500).json({
            message : "Data not Update succsefully",
            data : err
        })
    }
};



const adduser = async (req, res) => {

    try {
        console.log("Api Called");
        console.log(req.body);

        const userdata = await UserModel.create(req.body);

        res.json({
            message: "Data fatch succsefully",
            data: userdata
        })
    }
    catch {
        res.json({
            message: "Data not fatch succsefully",
            data: null
        })
    }
    
};

module.exports = {
    getuser,
    adduser,
    deleteuser,
    updateuser
}