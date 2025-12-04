import { Injectable } from '@nestjs/common';
import { CreateFilmekDto } from './dto/create-filmek.dto';
import { UpdateFilmekDto } from './dto/update-filmek.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class FilmekService {
  constructor(private prisma: PrismaService) {}
  
  create(createFilmekDto: CreateFilmekDto) {
    return this.prisma.filmek.create({data: createFilmekDto});
  }

  findAll() {
    return this.prisma.filmek.findMany();
  }

  findOne(id: number) {
    return this.prisma.filmek.findUnique({where: {id}});
  }

  update(id: number, updateFilmekDto: UpdateFilmekDto) {
    return this.prisma.filmek.update({where: {id}, data: updateFilmekDto});
  }

  remove(id: number) {
    return this.prisma.filmek.delete({where: {id}});
  }

  createBasicData() {
    return this.prisma.filmek.createMany({
      data: [
        {
          title: "film1",
          leiras: "elso film",
          rating: 3,
          isPublished: true
        },
        {
          title: "NatGeo",
          leiras: "Dokumentumfilm"
        },
        {
          title: "MŰSOR",
          leiras: "NAGYON JÓ",
          rating: 5,
          isPublished: true
        }
      ]
    })
  }
}
