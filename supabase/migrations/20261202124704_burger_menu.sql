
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
  CREATE INDEX "payload_locked_documents_rels_burgers_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("burgers_id");
GRANT SELECT, INSERT, UPDATE, DELETE ON payload.burgers TO portfolio_payload;
GRANT USAGE, SELECT ON SEQUENCE payload.burgers_id_seq TO portfolio_payload;
INSERT INTO payload.burgers (name, english_name, category, price, description, badge, image_url, sort_order) VALUES
('클래식 더블', 'CLASSIC DOUBLE', '소고기', 9800, '두 장의 스매시 패티와 진한 체다치즈. 번클럽의 가장 완벽한 시작.', 'BEST SELLER', '/bun-club/classic.jpg', 1),
('스모키 베이컨', 'SMOKY BACON', '소고기 · 베이컨', 11300, '바삭한 베이컨, 깊은 스모키 바비큐 소스. 한 입 가득 쌓아 올린 풍미.', 'CLUB PICK', '/bun-club/bacon.jpg', 2),
('핫 크리스피 치킨', 'HOT CRISPY CHICKEN', '치킨', 9300, '바삭하게 튀긴 치킨에 매콤한 킥. 자꾸만 생각나는 기분 좋은 자극.', 'SPICY', '/bun-club/chicken.jpg', 3);
