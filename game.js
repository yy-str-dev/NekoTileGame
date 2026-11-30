class _SoundManager {
    static _instance = null;
    audio_list = {};

    current_bgm = null;
    bgm_volume = 1.0;
    se_volume = 1.0;

    constructor() {
        if (!_SoundManager._instance) {
            _SoundManager._instance = this;
            this.loadVolumes();
        }

        return _SoundManager._instance;
    }

    loadVolumes() {
        try {
            var bgm = localStorage.getItem('NekoTile_BGMVolume');
            if (bgm !== null) this.bgm_volume = Math.max(0, Math.min(1, parseFloat(bgm)));
            var se = localStorage.getItem('NekoTile_SEVolume');
            if (se !== null) this.se_volume = Math.max(0, Math.min(1, parseFloat(se)));
        } catch (e) {
        }
    }

    setBGMVolume(volume) {
        this.bgm_volume = Math.max(0, Math.min(1, volume));
        if (this.current_bgm) {
            this.current_bgm.volume = this.bgm_volume;
        }
        try {
            localStorage.setItem('NekoTile_BGMVolume', this.bgm_volume.toString());
        } catch (e) {
        }
    }

    setSEVolume(volume) {
        this.se_volume = Math.max(0, Math.min(1, volume));
        try {
            localStorage.setItem('NekoTile_SEVolume', this.se_volume.toString());
        } catch (e) {
        }
    }

    loadAssets(assets) {
        for (const key in assets) {
            if (!Object.hasOwn(assets, key)) continue;

            const file_path = assets[key];

            this.audio_list[key] = new Audio(file_path);
        }
    }

    playBGM(asset_name) {
        if (this.current_bgm == this.audio_list[asset_name]) {
            return;
        }

        var loopEvent = () => {
            this.audio_list[asset_name].currentTime = 0;
            this.audio_list[asset_name].play();
        };

        if (this.current_bgm) {
            this.current_bgm.currentTime = 0;
            this.current_bgm.pause();
            this.current_bgm.removeEventListener("ended", loopEvent);
        }

        this.audio_list[asset_name].addEventListener("ended", loopEvent);
        this.audio_list[asset_name].volume = this.bgm_volume;
        this.audio_list[asset_name].play();
        this.current_bgm = this.audio_list[asset_name];
    }

    stopBGM() {
        if (this.current_bgm == null) {
            return;
        }

        this.current_bgm.currentTime = 0;
        this.current_bgm.pause();
        this.current_bgm = null;
    }

    playBGMFromHead(asset_name) {
        this.stopBGM();
        this.playBGM(asset_name);
    }

    playSE(asset_name) {
        if (!this.audio_list[asset_name]) return;
        this.audio_list[asset_name].volume = this.se_volume;
        this.audio_list[asset_name].currentTime = 0;
        this.audio_list[asset_name].play();
    }
}

MySoundManager = new _SoundManager();
