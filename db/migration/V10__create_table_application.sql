CREATE TYPE musiqul_command.application_status_type AS ENUM (
    'PENDING',
    'APPROVED',
    'REJECTED',
    'CANCELLED'
    );

CREATE TABLE musiqul_command.application
(
    application_id UUID PRIMARY KEY,
    recruitment_id UUID                                    NOT NULL REFERENCES musiqul_command.recruitment (recruitment_id),
    applicant_id   UUID                                    NOT NULL REFERENCES musiqul_command.player (player_id),
    instrument     musiqul_command.instrument_type         NOT NULL,
    status         musiqul_command.application_status_type NOT NULL,
    applied_at     TIMESTAMPTZ                             NOT NULL,
    updated_at     TIMESTAMP                               NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 同じ募集に、承認待ちか参加中の応募は 1 人 1 つまで（同時に応募されたときも守る）
CREATE UNIQUE INDEX application_active_uq
    ON musiqul_command.application (recruitment_id, applicant_id)
    WHERE status IN ('PENDING', 'APPROVED');

-- 自分の応募の一覧の読み取りモデル。応募のイベントで更新する（ApplicationForListProjector）。取り消した応募は消す
CREATE TABLE musiqul_query.application
(
    application_id UUID PRIMARY KEY,
    applicant_id   UUID        NOT NULL,
    recruitment_id UUID        NOT NULL,
    instrument     TEXT        NOT NULL,
    status         TEXT        NOT NULL,
    applied_at     TIMESTAMPTZ NOT NULL
);

CREATE INDEX application_applicant_idx ON musiqul_query.application (applicant_id, applied_at DESC);
CREATE INDEX application_recruitment_idx ON musiqul_query.application (recruitment_id);
