const { ui, storage } = orbe;

const storageKey = "com.tinogomes.contador";

// Local date, so the counter restarts at midnight.
const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
};

const glasses = () => {
  const saved = storage.get(storageKey);
  return saved && saved.date === today() ? saved.count : 0;
};

orbe.on("change", (delta) => {
  storage.set(storageKey, { date: today(), count: Math.max(0, glasses() + delta) });
});

orbe.on("reset", () => {
  storage.set(storageKey, { date: today(), count: 0 });
});

// An empty handler is enough: the widget is drawn again after every event.
orbe.on("refresh", () => {});

orbe.render(() => {
  const count = glasses();
  const ring = ui.ring(count, { text: `${count}` });
  const buttons = ui.row([
    ui.button("Remover um copo", "change", { value: -1, symbol: "minus", style: "icon" }),
    ui.button("Adicionar um copo", "change", { value: 1, symbol: "plus", style: "icon" }),
    ui.button("Resetar", "reset", { symbol: "arrow.counterclockwise", style: "icon" }),
  ]);

  return ui.column([ring, buttons], { align: "center" });
});
