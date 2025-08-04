let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editIndex = null;

const form = document.getElementById("entry-form");
const list = document.getElementById("entry-list");
const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");
const balanceEl = document.getElementById("balance");
const resetBtn = document.getElementById("reset-btn");

function render() {
    list.innerHTML = "";
    let totalIncome = 0;
    let totalExpense = 0;

    const filter = document.querySelector("input[name='filter']:checked").value;
    let filteredEntries = entries;
    if(filter !== "all") {
        filteredEntries = entries.filter(e => e.type === filter);
    }

    filteredEntries.forEach((entry, index) => {
        if(entry.type === "income") totalIncome += entry.amount;
        else totalExpense += entry.amount;

        const li = document.createElement("li");
        li.innerHTML = `
        ${entry.description} - ₹${entry.amount} (${entry.type})
        <span>
        <button onclick ="editEntry(${index})">Edit</button>
        <button onclick ="deleteEntry(${index})">Delete</button>
        </span>`;
        list.appendChild(li);
    });

    totalIncomeEl.textContent = totalIncome;
    totalExpenseEl.textContent = totalExpense;
    balanceEl.textContent = totalIncome - totalExpense;
    localStorage.setItem("entries",JSON.stringify(entries));
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const description = document.getElementById("description").value;
    const amount = +document.getElementById("amount").value;
    const type = document.querySelector("input[name='type']:checked").value;

    if(editIndex !== null) {
        entries[editIndex] = {description, amount, type};
        editIndex = null;
    } else {
        entries.push({description, amount, type});
    }

    form.reset();
    render();
});

function editEntry(index) {
    const entry = entries[index];
    document.getElementById("description").value = entry.description;
    document.getElementById("amount").value = entry.amount;
    document.querySelector(`input[name='type'][value=${entry.type}]`).checked = true;
    editIndex = index;
}

function deleteEntry(index) {
    if(confirm("Are you sure")) {
        entries.splice(index, 1);
        render();
    }
}

resetBtn.addEventListener("click", () => {
    form.reset();
});

document.querySelectorAll("input[name='filter']").forEach(radio => {
    radio.addEventListener("change", render);
});

render();