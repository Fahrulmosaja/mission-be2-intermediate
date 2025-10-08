import prisma from "../utils/prisma";

export default {
  async createProduct(data: {
    title: string;
    description: string;
    price: number;
    category: string;
    thumbnail?: string;
    tutorId?: number;
    reviews?: any[];
    moduls?: any[];
  }) {
    const prismaData: any = {
      title: data.title,
      description: data.description,
      price: data.price,
      thumbnail: data.thumbnail,
      category: data.category,
    };
    if (data.tutorId) {
      prismaData.Tutor = { connect: { id: data.tutorId } };
    }
    if (data.reviews) {
      prismaData.Reviews = { create: data.reviews };
    }
    if (data.moduls) {
      prismaData.Moduls = { create: data.moduls };
    }

    return prisma.products.create({
      data: prismaData,
    });
  },

  async findAllProducts() {
    return prisma.products.findMany({
      include: {
        Tutor: true,
        Reviews: true,
        Moduls: true,
      },
    });
  },

  async findProductById(id: number) {
    return prisma.products.findUnique({
      where: { id },
      include: {
        Tutor: true,
        Reviews: true,
        Moduls: true,
      },
    });
  },

  async updateProduct(
    id: number,
    data: {
      title?: string;
      description?: string;
      price?: number;
      thumbnail?: string;
    }
  ) {
    return prisma.products.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        thumbnail: data.thumbnail,
      },
    });
  },

  async deleteProduct(id: number) {
    return prisma.products.delete({
      where: { id },
    });
  },
};
