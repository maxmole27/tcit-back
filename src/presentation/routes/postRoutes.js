import express from "express";

export const createPostRoutes = (controller) => {
  const router = express.Router();
  router.post("/", (req, res) => controller.createPost(req, res));
  router.get("/", (req, res) => controller.getAllPosts(req, res));
  return router;
};
