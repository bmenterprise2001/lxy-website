let estimatorArea = 2400

export function setEstimatorArea(area: number) {
  estimatorArea = area
  window.dispatchEvent(new CustomEvent('lxy-estimator-area', { detail: area }))
}

export function getEstimatorArea() {
  return estimatorArea
}
