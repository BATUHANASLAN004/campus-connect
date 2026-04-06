import { ObjectType, Field, Int } from '@nestjs/graphql';
import { EventType } from './event.type';

@ObjectType()
export class UserType {
  @Field(() => Int)
  id: number;

  @Field()
  email: string;

  @Field()
  name: string;

  @Field(() => [EventType], { nullable: 'items' })
  joinedEvents?: EventType[];
}
