import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Between } from 'typeorm';
import { Property } from './entities/property.entity';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { QueryPropertyDto } from './dto/query-property.dto';

@Injectable()
export class PropertyService {
  constructor(
    @InjectRepository(Property)
    private readonly propertyRepository: Repository<Property>,
  ) {}

  async create(createPropertyDto: CreatePropertyDto): Promise<Property> {
    try {
      const property = this.propertyRepository.create(createPropertyDto);
      return await this.propertyRepository.save(property);
    } catch (error) {
      throw new BadRequestException('Failed to create property');
    }
  }

  async findAll(queryDto: QueryPropertyDto) {
    const { page = 1, limit = 10, type, status, location, minPrice, maxPrice } = queryDto;
    const skip = (page - 1) * limit;

    const where: FindOptionsWhere<Property> = {};

    if (type) {
      where.type = type;
    }

    if (status) {
      where.status = status;
    }

    if (location) {
      where.location = location;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      const min = minPrice ?? 0;
      const max = maxPrice ?? Number.MAX_SAFE_INTEGER;
      where.price = Between(min, max);
    }

    const [data, total] = await this.propertyRepository.findAndCount({
      where,
      skip,
      take: limit,
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { id },
    });

    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    return property;
  }

  async update(
    id: number,
    updatePropertyDto: UpdatePropertyDto,
  ): Promise<Property> {
    const property = await this.findOne(id);

    try {
      Object.assign(property, updatePropertyDto);
      return await this.propertyRepository.save(property);
    } catch (error) {
      throw new BadRequestException('Failed to update property');
    }
  }

  async remove(id: number): Promise<void> {
    const property = await this.findOne(id);
    await this.propertyRepository.remove(property);
  }
}

