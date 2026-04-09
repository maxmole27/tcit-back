import express from 'express'

export const createPostRoutes = (controller) => {
  const router = express.Router()
  router.post('/', (req, res) => controller.createPost(req, res))
  router.get('/', (req, res) => controller.getAllPosts(req, res))
  router.get('/search/:title', (req, res) =>
    controller.getPostsByName(req, res)
  )
  router.delete('/:id', (req, res) => controller.deletePost(req, res))
  return router
}
