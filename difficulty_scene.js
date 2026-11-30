// 難易度選択シーン (phina Canvas 内)
phina.define('DifficultyScene', {
    superClass: 'DisplayScene',

    init: function () {
        this.superInit({
            width: GameConfig.SCREEN_WIDTH,
            height: GameConfig.SCREEN_HEIGHT,
        });

        this.backgroundColor = GameConfig.COLORS.BG;

        // タイトル
        Label({
            text: '🐾 猫タイル',
            fontSize: 30,
            fontWeight: 'bold',
            fill: GameConfig.COLORS.TEXT_MAIN,
        }).addChildTo(this)
            .setPosition(GameConfig.SCREEN_WIDTH / 2, 72);

        // サブタイトル
        Label({
            text: '難易度を選んでください',
            fontSize: 16,
            fontWeight: 'bold',
            fill: GameConfig.COLORS.TEXT_SUB,
        }).addChildTo(this)
            .setPosition(GameConfig.SCREEN_WIDTH / 2, 118);

        // 難易度ボタンを縦に3つ配置
        var self = this;
        var difficulties = GameConfig.DIFFICULTIES;
        var startY = 200;
        var stepY = 92;

        difficulties.forEach(function (diff, idx) {
            var btn = RectangleShape({
                width: 280,
                height: 70,
                fill: diff.color,
                stroke: diff.stroke,
                strokeWidth: 3,
                cornerRadius: 16,
                shadow: 'rgba(0,0,0,0.15)',
                shadowBlur: 8,
            }).addChildTo(self)
                .setPosition(GameConfig.SCREEN_WIDTH / 2, startY + idx * stepY);

            Label({
                text: diff.label,
                fontSize: 22,
                fontWeight: 'bold',
                fill: '#ffffff',
                stroke: diff.stroke,
                strokeWidth: 3,
            }).addChildTo(btn)
                .setPosition(0, -10);

            Label({
                text: 'レベル ' + diff.startLevel + ' から',
                fontSize: 12,
                fontWeight: 'bold',
                fill: 'rgba(255,255,255,0.92)',
            }).addChildTo(btn)
                .setPosition(0, 16);

            btn.setInteractive(true);
            btn.on('pointstart', function () {
                MySoundManager.playSE("SE-ok_button");
                self.exit({ difficulty: diff });
            });
        });

        MySoundManager.playBGM("BGM-difficulty");
    }
});
