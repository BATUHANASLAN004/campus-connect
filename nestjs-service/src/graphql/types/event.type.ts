import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class ParticipantType {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field()
  email: string;
}

@ObjectType()
export class EventType {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field()
  category: string;

  @Field()
  city: string;

  @Field()
  date: Date;

  @Field(() => Int)
  maxParticipants: number;

  @Field(() => [ParticipantType], { nullable: 'items' })
  participants?: ParticipantType[];
}
