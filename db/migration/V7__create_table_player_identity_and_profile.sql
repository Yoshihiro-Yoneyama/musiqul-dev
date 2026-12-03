-- Firebase Authentication などでログインする利用者は player_account（メールアドレスとパスワード）を持たないので、
-- player から player_account への外部キーを外す（player_account はメールアドレスのログインを消すときに消す）
ALTER TABLE musiqul_command.player DROP CONSTRAINT fk_player_player_account;

-- ログインに使う外部の ID（Firebase Authentication の uid など）と player の対応。
-- メールアドレスなどの個人情報は持たない
CREATE TABLE musiqul_command.player_identity
(
    provider   VARCHAR(32)  NOT NULL,
    subject    VARCHAR(128) NOT NULL,
    player_id  UUID         NOT NULL REFERENCES musiqul_command.player (player_id),
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_player_identity PRIMARY KEY (provider, subject)
);

-- プロフィール。行がなければ、まだ登録していない
CREATE TABLE musiqul_command.player_profile
(
    player_id         UUID PRIMARY KEY REFERENCES musiqul_command.player (player_id),
    name              VARCHAR(20)  NOT NULL,
    birth_year        SMALLINT     NOT NULL,
    birth_year_public BOOLEAN      NOT NULL,
    introduction      VARCHAR(500) NOT NULL,
    created_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE musiqul_command.player_profile_instrument
(
    player_id  UUID                            NOT NULL REFERENCES musiqul_command.player_profile (player_id) ON DELETE CASCADE,
    instrument musiqul_command.instrument_type NOT NULL,
    UNIQUE (player_id, instrument)
);
