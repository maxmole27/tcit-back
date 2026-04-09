import express from "express";
import { createPostRoutes } from "./presentation/routes/postRoutes.js";
import { PostRepository } from "./infraestructure/repositories/PostRepository.js";
import { CreatePostUseCase } from "./application/usecases/createPost.js";
import { GetPostUseCase } from "./application/usecases/getPosts.js";
import { PostController } from "./presentation/controllers/PostController.js";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("wololo");
});

const postRepository = new PostRepository();
const createPostUseCase = new CreatePostUseCase(postRepository);
const getPostUseCase = new GetPostUseCase(postRepository);

const postController = new PostController(getPostUseCase, createPostUseCase);

app.use("/api/posts", createPostRoutes(postController));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
