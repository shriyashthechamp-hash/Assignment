import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
    Unique,
} from 'typeorm';
import { User } from './User';
import { Store } from './Store';

@Entity('ratings')
@Unique(['userId', 'storeId']) // One rating per user per store
export class Rating {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'int' })
    rating: number; // 1-5

    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'uuid' })
    storeId: string;

    @ManyToOne(() => User, (user) => user.ratings, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Store, (store) => store.ratings, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'storeId' })
    store: Store;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
