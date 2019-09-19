const DOUBLE_TAP_DELAY = 300;

export default class DoubleTap {
  constructor() {
    this.firstTap = undefined;
    this.secondTap = undefined;
  }

  registerTap(timeStamp, callback) {
    if (this.firstTap === undefined) {
      this.firstTap = timeStamp;
      setTimeout(() => {
        this.firstTap = undefined;
      }, DOUBLE_TAP_DELAY);
      return;
    }
    if (this.secondTap === undefined) {
      this.secondTap = timeStamp;
    }
    callback();
  }

  isDoubleTapped() {
    if (this.firstTap !== undefined && this.secondTap !== undefined) {
      if (this.secondTap - this.firstTap < DOUBLE_TAP_DELAY) {
        this.firstTap = undefined;
        this.secondTap = undefined;
        return true;
      }
      this.firstTap = undefined;
      this.secondTap = undefined;
      return false;
    }
    return false;
  }
}
