import { Resolver, Query, Mutation, Args, Int, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { EventType } from './types/event.type';
import { PrismaService } from '../prisma/prisma.service';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver(() => EventType)
export class EventsResolver {
  constructor(private prisma: PrismaService) {}

  @Query(() => [EventType])
  async events() {
    const events = await this.prisma.event.findMany({
      include: {
        participants: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        },
      },
    });
    return events.map((e) => ({
      ...e,
      participants: e.participants.map((p) => p.user),
    }));
  }

  @Query(() => EventType, { nullable: true })
  async event(@Args('id', { type: () => Int }) id: number) {
    const e = await this.prisma.event.findUnique({
      where: { id },
      include: {
        participants: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        },
      },
    });
    if (!e) return null;
    return { ...e, participants: e.participants.map((p) => p.user) };
  }

  @Query(() => [EventType])
  @UseGuards(GqlAuthGuard)
  async myEvents(@Context() context: any) {
    const userId = context.req.user.userId;
    const participations = await this.prisma.participation.findMany({
      where: { userId },
      include: {
        event: {
          include: {
            participants: {
              include: {
                user: { select: { id: true, name: true, email: true } },
              },
            },
          },
        },
      },
    });
    return participations.map((p) => ({
      ...p.event,
      participants: p.event.participants.map((part) => part.user),
    }));
  }

  @Mutation(() => EventType)
  @UseGuards(GqlAuthGuard)
  async joinEvent(
    @Args('eventId', { type: () => Int }) eventId: number,
    @Context() context: any,
  ) {
    const userId = context.req.user.userId;

    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
      include: { _count: { select: { participants: true } } },
    });

    if (!event) throw new Error('Event not found');
    if (event._count.participants >= event.maxParticipants) {
      throw new Error('Event is full');
    }

    await this.prisma.participation.create({
      data: { userId, eventId },
    });

    const updated = await this.prisma.event.findUnique({
      where: { id: eventId },
      include: {
        participants: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        },
      },
    });
    return { ...updated, participants: updated.participants.map((p) => p.user) };
  }

  @Mutation(() => EventType)
  @UseGuards(GqlAuthGuard)
  async leaveEvent(
    @Args('eventId', { type: () => Int }) eventId: number,
    @Context() context: any,
  ) {
    const userId = context.req.user.userId;

    await this.prisma.participation.delete({
      where: { userId_eventId: { userId, eventId } },
    });

    const updated = await this.prisma.event.findUnique({
      where: { id: eventId },
      include: {
        participants: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        },
      },
    });
    return { ...updated, participants: updated.participants.map((p) => p.user) };
  }
}
