export {};

const phone = document.querySelector<HTMLElement>(".phone-device")!;
const app = document.querySelector<HTMLIFrameElement>("#mobile-app")!;
const screen = document.querySelector<HTMLSelectElement>("#screen")!;
const fullScreen = document.querySelector<HTMLAnchorElement>(
  ".preview-fullscreen",
)!;

document
  .querySelectorAll<HTMLButtonElement>("[data-width]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      phone.style.setProperty("--phone-width", `${button.dataset.width}px`);
      document.querySelectorAll("[data-width]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
    });
  });

screen.addEventListener("change", () => {
  app.src = `/index.html#${screen.value}`;
});

app.addEventListener("load", () => {
  const updateRoute = () => {
    const hash = app.contentWindow?.location.hash || "#/overview";
    fullScreen.href = `/index.html${hash}`;
    const match = [...screen.options].find(
      (option) => `#${option.value}` === hash,
    );
    screen.selectedIndex = match?.index ?? -1;
  };
  updateRoute();
  app.contentWindow?.addEventListener("hashchange", updateRoute);
});
