export class PostController {
  constructor(getPostUseCase, createPostUseCase) {
    this.getPostUseCase = getPostUseCase;
    this.createPostUseCase = createPostUseCase;
  }

  async createPost(req, res) {
    try {
      const post = await this.createPostUseCase.execute(req.body);
      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAllPosts(req, res) {
    try {
      const posts = await this.getPostUseCase.execute();
      res.status(200).json(posts);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
