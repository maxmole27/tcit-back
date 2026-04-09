export class CreatePostUseCase {
  constructor(postRepository) {
    this.postRepository = postRepository;
  }

  async execute(postData) {
    const post = new Post({
      id: Date.now().toString(),
      title: postData.title,
      content: postData.content,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    await this.postRepository.save(post);
    return post;
  }
}
