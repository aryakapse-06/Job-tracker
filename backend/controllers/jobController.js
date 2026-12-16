const Job = require("../models/Job");

exports.addJob = async (req,res) =>{
    try{
        const{company,position,location,salary,satuts}=req.body

        const job = await Job.create({
            user: req.user,
            company,
            position,
            location,
            salary,
            status
        });
        res.status(201).json(job);
    }catch(error){
        res.status(500).json({message:error.message})
    }
};

exports.getJob = async (req,res) =>{
    try{
        const jobs = await Job.find({user:req.user})
        .sort({createdAt: -1});

        res.json(jobs);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

exports.updateJob = async (req,res) =>{
    try{
        const job = await Job.findOneAndUpdate(
            {
                _id:req.params.id,user: req.user
            },res.body,
            {
                new: true, runValidators: true
            }
        );
        if(!job){
            return res.status(404).json({
                message:"Jobs not found"
            });
        }
        res.json(job);
    }catch (error){
        res.status(500).json({message:error.message});
    }
}
exports.deleteJob = async (req, res) => {
    try {
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user
        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.json({ message: "Job deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};