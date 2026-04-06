import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventQueryDto } from './dto/event-query.dto';
import { WebhookService } from '../webhook/webhook.service';

@Injectable()
export class EventsService {
  constructor(
    private prisma: PrismaService,
    private webhookService: WebhookService,
  ) {}

  async create(createEventDto: CreateEventDto, userId: number) {
    const event = await this.prisma.event.create({
      data: {
        ...createEventDto,
        date: new Date(createEventDto.date),
        creatorId: userId,
      },
    });

    // Send webhook to Go service
    await this.webhookService.sendEventCreatedNotification(event);

    return event;
  }

  async findAll(query: EventQueryDto) {
    const { page, limit, category, city, sort, order } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (category) where.category = category;
    if (city) where.city = city;

    const [events, total] = await Promise.all([
      this.prisma.event.findMany({
        where,
        take: limit,
        skip,
        orderBy: { [sort]: order },
        include: {
          _count: {
            select: { participants: true },
          },
        },
      }),
      this.prisma.event.count({ where }),
    ]);

    return {
      data: events,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: {
        creator: {
          select: { id: true, name: true, email: true },
        },
        participants: {
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
    });

    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }

    return event;
  }

  async update(id: number, updateEventDto: UpdateEventDto) {
    return this.prisma.event.update({
      where: { id },
      data: {
        ...updateEventDto,
        date: updateEventDto.date ? new Date(updateEventDto.date) : undefined,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.event.delete({
      where: { id },
    });
  }

  async joinEvent(eventId: number, userId: number) {
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
      include: { _count: { select: { participants: true } } },
    });

    if (!event) throw new NotFoundException('Event not found');
    if (event._count.participants >= event.maxParticipants) {
      throw new Error('Event is full');
    }

    return this.prisma.participation.create({
      data: { userId, eventId },
    });
  }

  async leaveEvent(eventId: number, userId: number) {
    return this.prisma.participation.delete({
      where: { userId_eventId: { userId, eventId } },
    });
  }
}
