const ASSETS = {
    image: {
        // 1ブロック
        "neko_1": "image/neko_1.png",
        // 今後画像を追加する際のキー名一覧（画像ファイルを用意してコメントアウトを解除できます）:
        // 2ブロック
        "neko_2_i_h": "image/neko_2_i_h.png",
        "neko_2_i_v": "image/neko_2_i_v.png",
        // 3ブロック
        "neko_3_i_h": "image/neko_3_i_h.png",
        "neko_3_i_v": "image/neko_3_i_v.png",
        "neko_3_l_0": "image/neko_3_l_0.png",
        "neko_3_l_1": "image/neko_3_l_1.png",
        "neko_3_l_2": "image/neko_3_l_2.png",
        "neko_3_l_3": "image/neko_3_l_3.png",
        // 4ブロック
        "neko_4_i_h": "image/neko_4_i_h.png",
        "neko_4_i_v": "image/neko_4_i_v.png",
        "neko_4_l_v0": "image/neko_4_l_v0.png",
        "neko_4_l_v1": "image/neko_4_l_v1.png",
        "neko_4_l_v2": "image/neko_4_l_v2.png",
        "neko_4_l_v3": "image/neko_4_l_v3.png",
        "neko_4_l_h0": "image/neko_4_l_h0.png",
        "neko_4_l_h1": "image/neko_4_l_h1.png",
        "neko_4_l_h2": "image/neko_4_l_h2.png",
        "neko_4_l_h3": "image/neko_4_l_h3.png",
        "neko_4_s_v": "image/neko_4_s_v.png",
        "neko_4_s_h": "image/neko_4_s_h.png",
        "neko_4_z_v": "image/neko_4_z_v.png",
        "neko_4_z_h": "image/neko_4_z_h.png",
        "neko_4_totsu_1": "image/neko_4_totsu_1.png",
        "neko_4_totsu_2": "image/neko_4_totsu_2.png",
        "neko_4_totsu_3": "image/neko_4_totsu_3.png",
        "neko_4_totsu_4": "image/neko_4_totsu_4.png",
        "neko_4_sq": "image/neko_4_sq.png",
        "block": "image/block.png",
    },
};

const SOUNDS = {
    // SE
    "SE-neko_spawn": "se/neko_spawn.mp3",
    "SE-neko_pick": "se/neko_pick.mp3",
    "SE-neko_put_fail": "se/neko_put_fail.mp3",
    "SE-neko_put_success": "se/neko_put_success.mp3",
    "SE-line_clear": "se/line_clear.mp3",
    "SE-line_clear_multiple": "se/line_clear_multiple.mp3",
    "SE-line_clear_neko1": "se/line_clear_neko1.mp3",
    "SE-line_clear_neko2": "se/line_clear_neko2.mp3",
    "SE-line_clear_neko3": "se/line_clear_neko3.mp3",
    "SE-line_clear_neko4": "se/line_clear_neko4.mp3",
    "SE-line_clear_neko5": "se/line_clear_neko5.mp3",
    "SE-block_put": "se/block_put.mp3",
    "SE-block_clear": "se/block_clear.mp3",
    "SE-mission_clear": "se/mission_clear.mp3",
    "SE-mission_fail": "se/mission_fail.mp3",
    "SE-gameover": "se/gameover.mp3",
    "SE-ok_button": "se/ok_button.mp3",
    // BGM
    "BGM-difficulty": "bgm/difficulty.mp3",
    "BGM-game": "bgm/game.mp3"
};

var openGuide = function () {
    window.open("./guide.html", "NekoTileGuide");
};

var click_handler = function () {
    var container = document.getElementById("container");
    if (container) {
        container.remove();
    }

    document.getElementById("canvas").style.display = "block";

    var inGameGuideBtn = document.getElementById("in_game_guide");
    if (inGameGuideBtn) {
        inGameGuideBtn.style.display = "block";
    }

    MySoundManager.loadAssets(SOUNDS);

    // メイン処理
    phina.main(function () {
        // アプリケーション生成
        var app = GameApp({
            query: '#canvas',
            startLabel: 'difficulty', // 難易度選択シーンから開始
            scenes: [
                {
                    className: 'DifficultyScene',
                    label: 'difficulty',
                    nextLabel: 'main',
                },
                {
                    className: 'MainScene',
                    label: 'main',
                },
            ],
            width: GameConfig.SCREEN_WIDTH,
            height: GameConfig.SCREEN_HEIGHT,
            fps: 60,
            // fit: true,
            assets: ASSETS,
        });
        // アプリケーション実行
        app.run();
    });
};

window.onload = () => {
    MySoundManager.loadAssets(SOUNDS);
    var launchBtn = document.getElementById("game_launch");
    if (launchBtn) {
        launchBtn.addEventListener("click", click_handler);
    }

    var guideBtn = document.getElementById("game_guide");
    if (guideBtn) {
        guideBtn.addEventListener("click", openGuide);
    }

    var inGameGuideBtn = document.getElementById("in_game_guide");
    if (inGameGuideBtn) {
        inGameGuideBtn.addEventListener("click", openGuide);
    }

    var creditBtn = document.getElementById("game_credit");
    if (creditBtn) {
        creditBtn.addEventListener("click", () => {
            window.open("./credits.html", "NekoTileCredit");
        });
    }
};
