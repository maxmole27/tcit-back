import { IPostRepository } from '../../domain/repositories/IPostRepository.js'
import { prisma } from '../database/prisma.js'

export class PostRepository extends IPostRepository {
  async save(post) {
    const createdPost = await prisma.post.create({
      data: {
        title: post.title,
        content: post.content
      }
    })
    return {
      id: createdPost.id,
      title: createdPost.title,
      content: createdPost.content
    }
  }

  async findAll() {
    const posts = await prisma.post.findMany()
    return posts.map((post) => ({
      id: post.id,
      title: post.title,
      content: post.content,
      createdAt: post.createdAt
    }))
  }

  async findById(id) {}

  async findByName(name) {
    const posts = await prisma.post.findMany({
      where: {
        title: {
          contains: name,
          mode: 'insensitive'
        }
      }
    })
    return posts.map((post) => ({
      id: post.id,
      title: post.title,
      content: post.content,
      createdAt: post.createdAt
    }))
  }

  async update(post) {}

  async delete(id) {
    await prisma.post.delete({
      where: { id }
    })
  }
}
