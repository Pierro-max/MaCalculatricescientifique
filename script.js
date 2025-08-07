
        let currentOperand = '0';
        let previousOperand = '';
        let operation = undefined;
        let resetScreen = false;

        const currentOperandElement = document.getElementById('current-operand');
        const previousOperandElement = document.getElementById('previous-operand');
        const scientificPanel = document.getElementById('scientific-panel');

        function toggleScientificPanel() {
            scientificPanel.classList.toggle('show');
            const button = document.querySelector('.toggle-scientific');
            if (scientificPanel.classList.contains('show')) {
                button.textContent = 'Fonctions scientifiques ▲';
            } else {
                button.textContent = 'Fonctions scientifiques ▼';
            }
        }

        function appendNumber(number) {
            if (currentOperand === '0' || resetScreen) {
                currentOperand = '';
                resetScreen = false;
            }
            
            // Pour les constantes comme π et e
            if (number.includes('Math.')) {
                currentOperand = eval(number).toString();
                updateDisplay();
                return;
            }
            
            currentOperand += number;
            updateDisplay();
        }

        function appendOperator(operator) {
            if (operator === '**2') {
                currentOperand = (eval(currentOperand) ** 2).toString();
                updateDisplay();
                return;
            }
            
            if (operator === '**0.5') {
                currentOperand = Math.sqrt(eval(currentOperand)).toString();
                updateDisplay();
                return;
            }
            
            if (operator === '*(180/Math.PI)') {
                currentOperand = (eval(currentOperand) * (180/Math.PI)).toString();
                updateDisplay();
                return;
            }
            
            if (operator === '*(Math.PI/180)') {
                currentOperand = (eval(currentOperand) * (Math.PI/180)).toString();
                updateDisplay();
                return;
            }
            
            if (currentOperand === '') return;
            if (previousOperand !== '') {
                calculate();
            }
            operation = operator;
            previousOperand = currentOperand + ' ' + operation;
            currentOperand = '';
            updateDisplay();
        }

        function calculateFunction(func) {
            currentOperand = func + currentOperand + ')';
            calculate();
        }

        function factorial(n) {
            if (n < 0) return NaN;
            if (n === 0 || n === 1) return 1;
            let result = 1;
            for (let i = 2; i <= n; i++) {
                result *= i;
            }
            return result;
        }

        function calculate() {
            let computation;
            const prev = parseFloat(previousOperand);
            const current = parseFloat(currentOperand);
            
            if (isNaN(prev) ){
                try {
                    computation = eval(currentOperand);
                } catch (error) {
                    computation = 'Erreur';
                }
            } else {
                if (isNaN(current)) return;
                
                switch (operation) {
                    case '+':
                        computation = prev + current;
                        break;
                    case '-':
                        computation = prev - current;
                        break;
                    case '*':
                        computation = prev * current;
                        break;
                    case '/':
                        computation = prev / current;
                        break;
                    case '**':
                        computation = prev ** current;
                        break;
                    default:
                        return;
                }
            }
            
            currentOperand = computation.toString();
            operation = undefined;
            previousOperand = '';
            resetScreen = true;
            updateDisplay();
        }

        function clearAll() {
            currentOperand = '0';
            previousOperand = '';
            operation = undefined;
            updateDisplay();
        }

        function deleteLastChar() {
            if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith('-'))) {
                currentOperand = '0';
            } else {
                currentOperand = currentOperand.slice(0, -1);
            }
            updateDisplay();
        }

        function updateDisplay() {
            currentOperandElement.innerText = currentOperand;
            previousOperandElement.innerText = previousOperand;
        }
