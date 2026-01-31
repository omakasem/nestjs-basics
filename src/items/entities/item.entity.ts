import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("items")
export class Item {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 500, nullable: true })
  description?: string;

  @Column("decimal", { precision: 10, scale: 0 })
  price: number;
}
