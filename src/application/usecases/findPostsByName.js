export class FindPostByNameUseCase {
  constructor(postRepository) {
    this.postRepository = postRepository
  }

  async execute(name) {
    const posts = await this.postRepository.findByName(name)
    return posts
  }
}
