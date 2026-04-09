import { IPostRepository } from "../../domain/repositories/IPostRepository.js";

export class PostRepository extends IPostRepository {
  async save(post) {
    // Implementación para guardar un post en la base de datos
  }

  async findAll() {
    // Implementación para obtener todos los posts de la base de datos
  }

  async findById(id) {
    // Implementación para encontrar un post por su ID en la base de datos
  }

  async update(post) {
    // Implementación para actualizar un post en la base de datos
  }

  async delete(id) {
    // Implementación para eliminar un post por su ID en la base de datos
  }
}
