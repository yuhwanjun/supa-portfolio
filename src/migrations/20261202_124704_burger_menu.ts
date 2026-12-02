import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "payload"."burgers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"english_name" varchar,
  	"category" varchar NOT NULL,
  	"price" numeric NOT NULL,
  	"description" varchar,
  	"badge" varchar,
  	"image_url" varchar NOT NULL,
  	"visible" boolean DEFAULT true NOT NULL,
  	"sort_order" numeric DEFAULT 0 NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "burgers_id" integer;
  CREATE INDEX "burgers_updated_at_idx" ON "payload"."burgers" USING btree ("updated_at");
  CREATE INDEX "burgers_created_at_idx" ON "payload"."burgers" USING btree ("created_at");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_burgers_fk" FOREIGN KEY ("burgers_id") REFERENCES "payload"."burgers"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_burgers_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("burgers_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."burgers" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."burgers" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_burgers_fk";
  
  DROP INDEX "payload"."payload_locked_documents_rels_burgers_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "burgers_id";`)
}
