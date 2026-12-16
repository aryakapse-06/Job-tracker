const express = required("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const{
    addJob,
    getJobs,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

router.post("/", protect, addJob);
router.get("/", protect, getJobs);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;