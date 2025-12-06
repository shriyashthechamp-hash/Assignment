import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
    OneToOne,
    JoinColumn,
} from 'typeorm';
import { Rating } from './Rating';
import { Store } from './Store';
import { RefreshToken } from './RefreshToken';

export enum UserRole {
    ADMIN = 'ADMIN',
    STORE_OWNER = 'STORE_OWNER',
    NORMAL_USER = 'NORMAL_USER',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 60 })
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ length: 400 })
    address: string;

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.NORMAL_USER,
    })
    role: UserRole;

    @Column({ nullable: true, type: 'uuid' })
    storeId: string | null;

    @OneToOne(() => Store, (store) => store.owner, { nullable: true })
    @JoinColumn({ name: 'storeId' })
    store: Store | null;

    @OneToMany(() => Rating, (rating) => rating.user)
    ratings: Rating[];

    @OneToMany(() => RefreshToken, (token) => token.user)
    refreshTokens: RefreshToken[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
