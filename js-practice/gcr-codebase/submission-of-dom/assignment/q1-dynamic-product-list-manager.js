(() => {
  const productForm = document.querySelector("#product-form");
  const productNameInput = document.querySelector("#product-name");
  const productList = document.querySelector("#product-list");
  const products = [
    { id: 1, name: "Keyboard" },
    { id: 2, name: "Mouse" },
  ];
  let nextProductId = 3;
  let activeEdit = null;

  function renderProducts() {
    productList.replaceChildren();

    products.forEach((product) => {
      const item = document.createElement("li");
      item.className = "product-item";
      item.dataset.productId = String(product.id);

      const name = document.createElement("span");
      name.textContent = product.name;

      const actions = document.createElement("div");
      actions.className = "product-actions";

      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.dataset.action = "edit";
      editButton.textContent = "Edit";

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.dataset.action = "delete";
      deleteButton.className = "delete-button";
      deleteButton.textContent = "Delete";

      actions.append(editButton, deleteButton);
      item.append(name, actions);
      productList.append(item);
    });
  }

  function saveActiveEdit() {
    if (!activeEdit) return;

    const updatedName = activeEdit.input.value.trim();
    activeEdit.product.name = updatedName || activeEdit.originalName;
    activeEdit = null;
    renderProducts();
  }

  function beginEdit(productId) {
    const product = products.find((entry) => entry.id === productId);
    const item = productList.querySelector(`[data-product-id="${productId}"]`);
    if (!product || !item) return;

    const name = item.querySelector("span");
    const editButton = item.querySelector('[data-action="edit"]');
    const input = document.createElement("input");
    input.type = "text";
    input.value = product.name;
    input.setAttribute("aria-label", `Edit ${product.name}`);
    name.replaceWith(input);

    editButton.dataset.action = "save";
    editButton.textContent = "Save";
    activeEdit = { product, input, originalName: product.name, item };
    input.focus();
    input.select();
  }

  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = productNameInput.value.trim();
    if (!name) return;

    products.push({ id: nextProductId, name });
    nextProductId += 1;
    productNameInput.value = "";
    renderProducts();
    productNameInput.focus();
  });

  // One parent listener handles buttons added for both existing and new products.
  productList.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;

    const item = actionButton.closest("[data-product-id]");
    const productId = Number(item.dataset.productId);
    const action = actionButton.dataset.action;

    if (action === "save") {
      saveActiveEdit();
      return;
    }

    if (activeEdit) saveActiveEdit();

    if (action === "delete") {
      const productIndex = products.findIndex((product) => product.id === productId);
      if (productIndex !== -1) products.splice(productIndex, 1);
      renderProducts();
      return;
    }

    if (action === "edit") beginEdit(productId);
  });

  document.addEventListener("click", (event) => {
    if (activeEdit && !activeEdit.item.contains(event.target)) {
      saveActiveEdit();
    }
  });

  productList.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target === activeEdit?.input) {
      event.preventDefault();
      saveActiveEdit();
    }
    if (event.key === "Escape" && event.target === activeEdit?.input) {
      activeEdit.input.value = activeEdit.originalName;
      saveActiveEdit();
    }
  });

  renderProducts();
})();
