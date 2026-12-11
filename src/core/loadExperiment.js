/**
 * Gắn một thí nghiệm vào màn chơi.
 * Thí nghiệm là hàm: ({ ticker, complete }) => ({ view, destroy? })
 * Trả về Promise, xong khi thí nghiệm gọi complete().
 */
export function loadExperiment(parent, createExperiment, { ticker }) {
  return new Promise((resolve) => {
    let finished = false;
    const experiment = createExperiment({
      ticker,
      complete: (result) => {
        if (finished) return;
        finished = true;
        resolve(result);
      },
    });
    parent.addChild(experiment.view);
    experiment.view.on('destroyed', () => experiment.destroy?.());
  });
}
