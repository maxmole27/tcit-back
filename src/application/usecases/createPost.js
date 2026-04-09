import { Post } from '../../domain/entities/Post.js'

export class CreatePostUseCase {
  constructor(postRepository) {
    this.postRepository = postRepository
  }

  async execute(postData) {
    const post = new Post({
      id: Date.now().toString(),
      title: postData.title,
      content: postData.content,
      createdAt: postData.createdAt,
      updatedAt: postData.createdAt
    })
    await this.postRepository.save(post)
    return post
  }
}
