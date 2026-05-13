import { _decorator, Component, Button } from 'cc';
import { Manager } from './Manager';
const { ccclass, property } = _decorator;

@ccclass('Loading')
export class Loading extends Component {
    @property(Button)
    LoadSceneButton: Button = null!;

    onLoad() {
        console.log('[Loading] onLoad start; LoadSceneButton(serialized)=', this.LoadSceneButton);
        if (!this.LoadSceneButton) {
            this.LoadSceneButton = this.getComponentInChildren(Button)!;
            console.log('[Loading] fallback getComponentInChildren ->', this.LoadSceneButton);
        }

        if (!this.LoadSceneButton) {
            console.error('[Loading] LoadSceneButton 未指派，且子節點找不到任何 Button');
            return;
        }

        this.LoadSceneButton.node.on(Button.EventType.CLICK, this.onLoadSceneButtonClick, this);
        console.log('[Loading] click handler registered on', this.LoadSceneButton.node.name);
    }

    onDestroy() {
        if (this.LoadSceneButton && this.LoadSceneButton.node) {
            this.LoadSceneButton.node.off(Button.EventType.CLICK, this.onLoadSceneButtonClick, this);
        }
    }

    private onLoadSceneButtonClick() {
        console.log('[Loading] button clicked');
        if (!Manager.Instance) {
            console.error('[Loading] Manager.Instance 不存在');
            return;
        }
        Manager.Instance.loadMainScene();
    }
}
