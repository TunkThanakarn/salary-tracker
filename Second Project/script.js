let salary = 0;
let expenses = [];

const setSalaryBtn = document.getElementById('set-salary-btn');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('expense-list');
const remainingSpan = document.getElementById('remaining');

setSalaryBtn.addEventListener('click', () => {
    const inputSalary = parseFloat(document.getElementById('salary').value);
    if(isNaN(inputSalary) || inputSalary <= 0) {
        alert("กรุณากรอกเงินเดือนให้ถูกต้อง");
        return;
    }
    salary = inputSalary;
    updateRemaining();
    alert(`ตั้งค่าเงินเดือน: ${salary} บาท`);
});

addBtn.addEventListener('click', () => {
    if(salary <= 0) {
        alert("กรุณาตั้งค่าเงินเดือนก่อนเพิ่มรายการค่าใช้จ่าย");
        return;
    }

    const name = document.getElementById('expense-name').value.trim();
    const amount = parseFloat(document.getElementById('expense-amount').value);

    if(name === "" || isNaN(amount) || amount <= 0) {
        alert("กรุณากรอกชื่อรายการและจำนวนเงินให้ถูกต้อง");
        return;
    }

    expenses.push({ name, amount });
    document.getElementById('expense-name').value = "";
    document.getElementById('expense-amount').value = "";
    renderExpenses();
    updateRemaining();
});

function renderExpenses() {
    list.innerHTML = "";

    expenses.forEach((expense, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${expense.name} - ${expense.amount} บาท
            <button onclick="deleteExpense(${index}, this)">ลบ</button>
        `;
        list.appendChild(li);
    });
}

function deleteExpense(index, btn) {
    const li = btn.parentElement;
    li.style.transition = "all 0.4s ease";
    li.style.opacity = 0;
    li.style.transform = "translateX(100%)";
    setTimeout(() => {
        expenses.splice(index, 1);
        renderExpenses();
        updateRemaining();
    }, 400);
}

function updateRemaining() {
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    remainingSpan.innerText = Math.max(salary - totalExpenses, 0);
}
