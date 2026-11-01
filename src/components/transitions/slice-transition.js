// Motion settings adapted from Codrops SliceRevealer, Demo 1 (#3 and #4).
// https://github.com/codrops/SliceRevealer (Copyright 2018 Codrops, MIT)
export const slicePresets = {
  project: { count: 5, axis: 'xPercent', outside: -100, orientation: 'horizontal' },
  back: { count: 9, axis: 'yPercent', outside: 100, orientation: 'vertical' },
};

// Navigation is committed only after every slice covers the old page.
export function createSliceTransition({ cover, commit, uncover, finish }) {
  let phase = 'idle';
  let pending;
  let animation;
  return {
    start(to, preset) {
      if (phase !== 'idle') return false;
      phase = 'covering';
      pending = to;
      animation = cover(preset, () => {
        if (phase !== 'covering') return;
        phase = 'waiting';
        commit(to);
      });
      return true;
    },
    mounted(to) {
      if (phase === 'idle') return;
      if (phase !== 'waiting' || to !== pending) {
        this.cancel();
        return;
      }
      phase = 'revealing';
      animation = uncover(() => {
        if (phase !== 'revealing') return;
        phase = 'idle';
        finish(true);
      });
    },
    cancel() {
      phase = 'idle';
      animation?.kill();
      finish(false);
    },
  };
}
