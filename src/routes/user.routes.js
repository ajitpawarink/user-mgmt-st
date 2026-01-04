const express = require("express");
const controller = require("../controllers/user.controller");
const validate = require("../middlewares/validate.middleware");
const { createUserSchema, updateUserSchema } = require("../validators/user.schema");

const router = express.Router();

router.post("/", validate(createUserSchema), controller.createUser);
router.get("/", controller.getUsers);
router.get("/:id", controller.getUserById);
router.put("/:id", validate(updateUserSchema), controller.updateUser);
router.delete("/:id", controller.deleteUser);

module.exports = router;
