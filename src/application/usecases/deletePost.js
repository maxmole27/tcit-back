export class DeletePostUseCase {
  constructor(postRepository) {
    this.postRepository = postRepository
  }

  async execute(id) {
    return await this.postRepository.delete(id)
  }
}
