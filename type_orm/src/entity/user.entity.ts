import {
  Column,
  CreateDateColumn,
  Entity,
  Generated,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  VersionColumn,
} from 'typeorm';
import { ProfileModel } from './profile.entity';

export enum Role {
  USER = 'user',
  ADMIN = 'admin',
}

@Entity()
export class UserModel {
  // ID
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  // // 제목
  // @Column({
  //   // 데이터베이스에서 인지하는 컬럼 타입
  //   // 자동으로 유추됨 (안넣어도 되는데 특정 타입을 원할때 넣음)
  //   type: 'varchar',

  //   // 데이터베이스 컬럼 이름
  //   // 프로퍼티 이름으로 자동 유추됨
  //   name: 'title',

  //   // 값의 길이
  //   // 입력할 수 있는 글자의 길이가 300
  //   // 길이를 지정할 수 있는 타입은 varchar
  //   length: 300,

  //   // null이 가능한지 여부
  //   nullable: true,

  //   // true면 처음 저장할때만 값 지정 가능
  //   // 이후에는 값 변경 불가능
  //   update: false,

  //   // find()를 실행할 때 기본으로 값을 불러올지
  //   // 기본이 true
  //   select: true,

  //   // 기본 값
  //   // 아무것도 입력 안했을 때 기본으로 입력되게 되는 값
  //   default: 'default value',

  //   // 컬럼중에서 유일무이한 값이 되어야하는지 (ex. 회원가입 - 이메일/아이디)
  //   unique: false,
  // })
  // title: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.USER,
  })
  role: Role;

  // 데이터 생성 일자
  @CreateDateColumn()
  createdAt: Date;

  // 데이터 업데이트 일자
  @UpdateDateColumn()
  updatedAt: Date;

  @VersionColumn()
  version: number;

  @Column()
  @Generated('uuid') // increment | uuid | rowid
  additionalId: string;

  @OneToOne(() => ProfileModel, (profile) => profile.user)
  profile: ProfileModel;
}
