import express from 'express'
import cors from 'cors'
import { createPostRoutes } from './presentation/routes/postRoutes.js'
import { PostRepository } from './infraestructure/repositories/PostRepository.js'
import { CreatePostUseCase } from './application/usecases/createPost.js'
import { GetPostUseCase } from './application/usecases/getPosts.js'
import { PostController } from './presentation/controllers/PostController.js'
import { FindPostByNameUseCase } from '#application/usecases/findPostsByName.js'
import { DeletePostUseCase } from '#application/usecases/deletePost.js'

const app = express()
const port = 3000

app.use(express.json())

const postRepository = new PostRepository()
const createPostUseCase = new CreatePostUseCase(postRepository)
// use Cases
const getPostUseCase = new GetPostUseCase(postRepository)
const getPostsByNameUseCase = new FindPostByNameUseCase(postRepository)
const deletePostUseCase = new DeletePostUseCase(postRepository)

const postController = new PostController(
  getPostUseCase,
  createPostUseCase,
  getPostsByNameUseCase,
  deletePostUseCase
)

app.use(cors())

app.use('/api/posts', createPostRoutes(postController))

app.listen(port, () => {
  console.log(`Aplicación corriendo en el puerto ${port}`)
})
