import "./index.js";

const controlledButton = document.querySelector(
  "#controlled-button"
);

const submitButton = document.querySelector(
  "#submit-order"
);

const eventOutput = document.querySelector(
  "#event-output"
);

document
  .querySelector("#toggle-disabled")
  .addEventListener("click", () => {
    controlledButton.disabled = !controlledButton.disabled;
  });

document
  .querySelector("#toggle-loading")
  .addEventListener("click", () => {
    controlledButton.loading = !controlledButton.loading;
  });

document
  .querySelector("#change-variant")
  .addEventListener("click", () => {
    controlledButton.variant =
      controlledButton.variant === "primary"
        ? "outline"
        : "primary";
  });

// Event delegation

document.addEventListener("at-click", (event) => {
  eventOutput.textContent = JSON.stringify(
    {
      event: event.type,
      ...event.detail
    },
    null,
    2
  );
});

// Simulate an asynchronous API request

submitButton.addEventListener("at-click", async () => {
  submitButton.loading = true;

  try {
    await new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });

    console.log("Order submitted successfully");
  } catch (error) {
    console.error(error);
  } finally {
    submitButton.loading = false;
  }
});