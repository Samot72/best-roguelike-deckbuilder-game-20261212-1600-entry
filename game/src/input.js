// Keyboard controls: 1-9 play/select hand cards, E or Enter ends the turn,
// Esc cancels targeting, M mutes, D views the deck.
export function installKeyboard(handlers) {
  window.addEventListener('keydown', event => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key >= '1' && key <= '9') handlers.playCardAt(Number(key) - 1);
    else if (key === 'e' || key === 'enter' || key === ' ') { event.preventDefault(); handlers.endTurn(); }
    else if (key === 'escape') handlers.cancel();
    else if (key === 'm') handlers.toggleMute();
    else if (key === 'd') handlers.viewDeck();
  });
}
export function fitStageToWindow(stage) {
  const fit = () => {
    const scale = Math.min(window.innerWidth / 1292, window.innerHeight / 732, 1.4);
    stage.style.transform = `scale(${scale})`;
  };
  window.addEventListener('resize', fit);
  fit();
}
