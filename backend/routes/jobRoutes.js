const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const{
    addJob,
    getJob,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

router.post("/", protect, addJob);
router.get("/", protect, getJob);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;