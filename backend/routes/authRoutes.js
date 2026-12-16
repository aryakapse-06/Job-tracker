const express = required ("express");
const router = required.Router();

const{
    register,
    login
}=required("../controllers/authController")

router.post("/register",register);
router.post("/login",login);

module.exports = router;