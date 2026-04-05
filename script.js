// Inventory stored using Map
const inventory = new Map();

// Unit conversion to standard units
function convertToStandard(quantity, unit) {
    switch (unit) {
        case "g": return { qty: quantity / 1000, unit: "kg" };
        case "kg": return { qty: quantity, unit: "kg" };
        case "ml": return { qty: quantity / 1000, unit: "liters" };
        case "liters": return { qty: quantity, unit: "liters" };
        case "pieces": return { qty: quantity, unit: "pieces" };
        default:
            throw new Error("Invalid unit");
    }
}

// Add or update item
function addItem() {
    try {
        const name = document.getElementById("itemName").value.trim();
        const quantity = parseFloat(document.getElementById("quantity").value);
        const unit = document.getElementById("unit").value;
        const msg = document.getElementById("message");

        msg.textContent = "";

        if (name === "") throw new Error("Item name cannot be empty");
        if (isNaN(quantity) || quantity <= 0)
            throw new Error("Invalid quantity");

        const standard = convertToStandard(quantity, unit);

        if (inventory.has(name)) {
            const existing = inventory.get(name);
            if (existing.unit !== standard.unit)
                throw new Error("Unit mismatch for same item");
            existing.qty += standard.qty;
        } else {
            inventory.set(name, standard);
        }

        msg.textContent = "Item added/updated successfully";
        displayInventory();

    } catch (error) {
        document.getElementById("message").textContent = error.message;
    }
}

// Search item
function searchItem() {
    try {
        const name = document.getElementById("searchName").value.trim();
        if (!inventory.has(name))
            throw new Error("Item not found in inventory");

        const item = inventory.get(name);
        document.getElementById("message").textContent =
            `Found: ${name} → ${item.qty.toFixed(2)} ${item.unit}`;

    } catch (error) {
        document.getElementById("message").textContent = error.message;
    }
}

// Remove item
function removeItem() {
    try {
        const name = document.getElementById("removeName").value.trim();
        if (!inventory.has(name))
            throw new Error("Item does not exist");

        inventory.delete(name);
        document.getElementById("message").textContent =
            "Item removed successfully";
        displayInventory();

    } catch (error) {
        document.getElementById("message").textContent = error.message;
    }
}

// Display inventory
function displayInventory() {
    const table = document.getElementById("inventoryTable");
    table.innerHTML = "";

    inventory.forEach((value, key) => {
        table.innerHTML += `
            <tr>
                <td>${key}</td>
                <td>${value.qty.toFixed(2)} ${value.unit}</td>
            </tr>
        `;
    });
}
