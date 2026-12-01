-- 募集の一覧と検索の読み取りモデルを作り直す。
-- 旧テーブルは保存の処理がなく、owner_id が UNIQUE（1 人 1 募集）で、締切日・メモ・状態の列がなかった
DROP TABLE musiqul_query.recruitment_owner;
DROP TABLE musiqul_query.recruitment;

CREATE TABLE musiqul_query.recruitment
(
    recruitment_id        uuid PRIMARY KEY,
    owner_id              uuid        NOT NULL,
    name                  text        NOT NULL,
    song_title            text        NOT NULL,
    artist                text        NOT NULL,
    genres                text[]      NOT NULL,
    owner_instruments     text[]      NOT NULL,
    -- 楽器ごとの人数（{"DRUM": 1, "GUITAR": 2}）。募集パートの絞り込みはキーの有無（?|）で行う
    recruited_instruments jsonb       NOT NULL,
    required_generations  text[]      NOT NULL,
    required_genders      text[]      NOT NULL,
    deadline              timestamptz NOT NULL,
    memo                  text        NOT NULL,
    status                text        NOT NULL
);

CREATE INDEX recruitment_deadline_idx ON musiqul_query.recruitment (deadline);
CREATE INDEX recruitment_genres_idx ON musiqul_query.recruitment USING gin (genres);
CREATE INDEX recruitment_recruited_instruments_idx ON musiqul_query.recruitment USING gin (recruited_instruments);
CREATE INDEX recruitment_required_generations_idx ON musiqul_query.recruitment USING gin (required_generations);
CREATE INDEX recruitment_required_genders_idx ON musiqul_query.recruitment USING gin (required_genders);

-- 既存の募集を写す。書き込み側の deadline は UTC の日時（時差なし）で保存している
INSERT INTO musiqul_query.recruitment
SELECT r.recruitment_id,
       r.owner_id,
       r.name,
       r.song_title,
       r.artist,
       COALESCE((SELECT array_agg(g.genre::text ORDER BY g.genre)
                 FROM musiqul_command.recruitment_music_genre g
                 WHERE g.recruitment_id = r.recruitment_id), '{}'),
       COALESCE((SELECT array_agg(o.owner_instrument::text ORDER BY o.owner_instrument)
                 FROM musiqul_command.recruitment_owner_instrument o
                 WHERE o.recruitment_id = r.recruitment_id), '{}'),
       COALESCE((SELECT jsonb_object_agg(i.instrument::text, i.count)
                 FROM musiqul_command.recruitment_recruited_instrument i
                 WHERE i.recruitment_id = r.recruitment_id), '{}'),
       COALESCE((SELECT array_agg(n.generation_type::text ORDER BY n.generation_type)
                 FROM musiqul_command.recruitment_required_generation n
                 WHERE n.recruitment_id = r.recruitment_id), '{}'),
       COALESCE((SELECT array_agg(d.required_gender::text ORDER BY d.required_gender)
                 FROM musiqul_command.recruitment_required_gender d
                 WHERE d.recruitment_id = r.recruitment_id), '{}'),
       r.deadline AT TIME ZONE 'UTC',
       r.memo,
       r.status::text
FROM musiqul_command.recruitment r
WHERE NOT r.deleted;
