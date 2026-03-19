const express = require("express");
const authMiddleware = require("../../middlewares/auth.middleware");
const {
  createStoryController,
  setViewsController,
} = require("./story.controller");
const upload = require("../../config/multer");

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  upload.array("stories"),
  createStoryController,
);
router.get("/story-view/:storyId", authMiddleware, setViewsController);

module.exports = router;
