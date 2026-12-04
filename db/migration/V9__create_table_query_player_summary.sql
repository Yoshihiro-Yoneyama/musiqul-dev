-- 募集の一覧に出す募集者の名前。プロフィールを保存したときのイベントで更新する（OwnerNameProjector）
CREATE TABLE musiqul_query.player_summary
(
    player_id UUID PRIMARY KEY,
    name      VARCHAR(20) NOT NULL
);

INSERT INTO musiqul_query.player_summary (player_id, name)
SELECT player_id, name
FROM musiqul_command.player_profile;
