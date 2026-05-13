import { _decorator, Component, assetManager, director } from 'cc';
const { ccclass } = _decorator;

const GAME_BUNDLE = 'game';
const MAIN_SCENE = 'Main';

@ccclass('Manager')
export class Manager extends Component {
    public static Instance: Manager | null = null;

    private mainSceneStart = 0;
    private _isLoadingFinished = false;

    onLoad() {
        console.log('[Manager] onLoad');
        if (Manager.Instance && Manager.Instance !== this) {
            this.enabled = false;
            return;
        }
        Manager.Instance = this;

        this._isLoadingFinished = true;
        console.log('[Manager] Loading scene ready');

        const fn = (window as any).onCocosGameReady;
        if (typeof fn === 'function') fn();
    }

    onDestroy() {
        if (Manager.Instance === this) {
            Manager.Instance = null;
        }
    }

    public loadMainScene(): void {
        console.log('[Manager] loadMainScene called, _isLoadingFinished=', this._isLoadingFinished);
        if (!this._isLoadingFinished) return;
        this._isLoadingFinished = false;
        this.mainSceneStart = performance.now();

        console.log(`[Manager] loadBundle ${GAME_BUNDLE}`);
        assetManager.loadBundle(GAME_BUNDLE, (err, bundle) => {
            if (err) {
                console.error('[Manager] loadBundle 失敗', err);
                this._isLoadingFinished = true;
                return;
            }
            const bundleMs = (performance.now() - this.mainSceneStart) | 0;
            console.log(`[Manager] bundle ready (${bundleMs} ms), preload ${MAIN_SCENE}`);

            bundle.loadScene(MAIN_SCENE, (err2, scene) => {
                if (err2) {
                    console.error('[Manager] loadScene 失敗', err2);
                    this._isLoadingFinished = true;
                    return;
                }
                const totalMs = (performance.now() - this.mainSceneStart) | 0;
                console.log(`[Manager] MainScene 載入完成，總耗時 ${totalMs} ms，切換場景`);
                director.runScene(scene);
            });
        });
    }
}
