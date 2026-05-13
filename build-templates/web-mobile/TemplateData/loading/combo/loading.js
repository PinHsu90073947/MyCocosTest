// value - 0 to 1
function comboProgressTo(value) {
  const loader = document.getElementById("custom-loader");
  if (!loader) {
    return; // 如果元素不存在，直接返回
  }

  const fill = loader.querySelector(".fill");
  if (!fill) {
    return; // 如果 fill 元素不存在，直接返回
  }

  const p = Math.max(0, Math.min(1, value));
  const visual = p >= 0.95 ? 0.97 : p; // 95% 之後直接顯示到底
  fill.style.width = (visual * 100).toFixed(1) + "%";
}
