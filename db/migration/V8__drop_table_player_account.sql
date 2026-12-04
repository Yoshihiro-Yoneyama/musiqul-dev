-- メールアドレスとパスワードのログインをやめ、Firebase Authentication だけにしたので消す（player からの外部キーは V7 で外した）
DROP TABLE musiqul_command.player_account;
