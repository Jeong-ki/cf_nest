import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity() // PostsModel이라는 테이블이 생성됨
export class PostsModel {
  @PrimaryGeneratedColumn() // 자동으로 id값 배정 (Primary)
  id: number;

  @Column()
  author: string;

  @Column()
  title: string;

  @Column()
  content: string;

  @Column()
  likeCount: number;

  @Column()
  commentCount: number;
}
