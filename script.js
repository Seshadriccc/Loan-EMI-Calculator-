document.addEventListener('DOMContentLoaded', () => {

    
    const amountInput = document.getElementById('amount');
    const rateInput = document.getElementById('rate');
    const monthsInput = document.getElementById('months');

    
    const calcBtn = document.getElementById('calc-btn');
    const resetBtn = document.getElementById('reset-btn');

    
    const emiVal = document.getElementById('emi-val');
    const interestVal = document.getElementById('interest-val');
    const totalVal = document.getElementById('total-val');
    const chartCtx = document.getElementById('loanChart').getContext('2d');

    let myChart;

    
    initChart(0, 0);

    function initChart(principal, interest) {
        if (myChart) myChart.destroy();

        myChart = new Chart(chartCtx, {
            type: 'doughnut',
            data: {
                labels: ['Principal Amount', 'Total Interest'],
                datasets: [{
                    data: [principal, interest],
                    backgroundColor: ['#3498db', '#e74c3c'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    function showError(input) {
        input.classList.add('error-border');
    }

    function clearErrors() {
        [amountInput, rateInput, monthsInput].forEach(input => {
            input.classList.remove('error-border');
        });
    }

    function calculate() {
        
        clearErrors();

        const amount = amountInput.value;
        const rate = rateInput.value;
        const months = monthsInput.value;
        let hasError = false;

        if (amount === '' || amount <= 0) {
            showError(amountInput);
            hasError = true;
        }
        if (rate === '' || rate <= 0) {
            showError(rateInput);
            hasError = true;
        }
        if (months === '' || months <= 0) {
            showError(monthsInput);
            hasError = true;
        }

        if (hasError) {
            alert("Please fill in all the required fields correctly!");
            return;
        }

        const P = parseFloat(amount);
        const r = parseFloat(rate) / 12 / 100; 
        const n = parseFloat(months);

        const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

        const totalPayment = emi * n;
        const totalInterest = totalPayment - P;

        emiVal.innerText = "₹ " + Math.round(emi).toLocaleString();
        interestVal.innerText = "₹ " + Math.round(totalInterest).toLocaleString();
        totalVal.innerText = "₹ " + Math.round(totalPayment).toLocaleString();

        initChart(P, totalInterest);
    }

    function reset() {
        clearErrors();
        amountInput.value = '';
        rateInput.value = '';
        monthsInput.value = '';

        emiVal.innerText = "₹ 0";
        interestVal.innerText = "₹ 0";
        totalVal.innerText = "₹ 0";

        initChart(0, 0); 
    }

 
    calcBtn.addEventListener('click', calculate);
    resetBtn.addEventListener('click', reset);

   
    [amountInput, rateInput, monthsInput].forEach(input => {
        input.addEventListener('input', () => {
            if (input.value !== '') {
                input.classList.remove('error-border');
            }
        });
    });

});
