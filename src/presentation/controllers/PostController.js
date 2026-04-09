export class PostController {
  constructor(
    getPostUseCase,
    createPostUseCase,
    getPostsByNameUseCase,
    deletePostUseCase
  ) {
    this.getPostUseCase = getPostUseCase
    this.createPostUseCase = createPostUseCase
    this.getPostsByNameUseCase = getPostsByNameUseCase
    this.deletePostUseCase = deletePostUseCase
  }

  async createPost(req, res) {
    try {
      const post = await this.createPostUseCase.execute(req.body)
      res.status(201).json(post)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  async getAllPosts(req, res) {
    try {
      const posts = await this.getPostUseCase.execute()
      res.status(200).json(posts)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  async getPostsByName(req, res) {
    try {
      const name = req.params.title ?? ''
      const posts = await this.getPostsByNameUseCase.execute(name)
      res.status(200).json(posts)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  async deletePost(req, res) {
    try {
      const id = req.params.id
      await this.deletePostUseCase.execute(id)
      res.status(204).send()
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}
