document.addEventListener('DOMContentLoaded', () => {
    function startNormalClock() {
        const display = document.getElementById('clock-normal');

        function updateTime() {
            const now = new Date();
            
            const addZero = (num) => num < 10 ? `0${num}` : num;

            const h = addZero(now.getHours());
            const m = addZero(now.getMinutes());
            const s = addZero(now.getSeconds());

            display.textContent = `${h}:${m}:${s}`;

            setTimeout(updateTime, 1000); 
        }

        updateTime();
    }
    startNormalClock();

    function startProgressiveTimer() {
        const display = document.getElementById('clock-progressive');
        let totalSeconds = 0;

        function tick() {
            totalSeconds++;

            const h = Math.floor(totalSeconds / 3600);
            const m = Math.floor((totalSeconds % 3600) / 60);
            const s = totalSeconds % 60;

            let output = "";

            if (totalSeconds < 60) {
                output = `${s} сек`;
            } else if (totalSeconds < 3600) {
                output = `${m} хв : ${s < 10 ? '0' + s : s} сек`;
            } else {
                output = `${h} год : ${m < 10 ? '0' + m : m} хв : ${s < 10 ? '0' + s : s} сек`;
            }

            display.textContent = output;
        }

        setInterval(tick, 1000);
    }
    startProgressiveTimer();

    const typeInput = document.getElementById('typewriter-input');
    const typeOutput = document.getElementById('typewriter-output');
    const btnTimeout = document.getElementById('btn-type-timeout');
    const btnInterval = document.getElementById('btn-type-interval');

    const defaultText = "JavaScript — це мова програмування, яка оживляє веб-сторінки.";

    btnTimeout.addEventListener('click', () => {
        const text = typeInput.value || defaultText;
        typeOutput.textContent = "";
        let i = 0;

        function typeChar() {
            if (i < text.length) {
                typeOutput.textContent += text.charAt(i);
                i++;
                setTimeout(typeChar, 100);
            }
        }
        typeChar();
    });

    btnInterval.addEventListener('click', () => {
        const text = typeInput.value || defaultText;
        typeOutput.textContent = "";
        let i = 0;

        const intervalId = setInterval(() => {
            if (i < text.length) {
                typeOutput.textContent += text.charAt(i);
                i++;
            } else {
                    clearInterval(intervalId); 
                }
            }, 100);
    });


    const btnPlay = document.getElementById('btn-play');
    const betInput = document.getElementById('bet-amount');
    const resultDiv = document.getElementById('bet-result');

    btnPlay.addEventListener('click', () => {
        const amount = parseFloat(betInput.value);
        
        if (isNaN(amount) || amount <= 0) {
            alert("Введіть коректну суму ставки!");
            return;
        }

        resultDiv.innerHTML = "Генеруємо результат... <span style='color:grey'>(чекайте 1 сек)</span>";
        btnPlay.disabled = true;

        setTimeout(() => {
            const randomCoeff = Math.floor(Math.random() * 11) - 5; 

            let message = "";
            
         
            if (randomCoeff <= 0) {
                message = `Випало число <b>${randomCoeff}</b>. <span class="lose">Ви не вгадали (програш).</span>`;
            } else {
                const winAmount = amount * randomCoeff;
                message = `Випало число <b>${randomCoeff}</b>. <span class="win">Ви виграли ${winAmount} гривень!</span>`;
            }

            resultDiv.innerHTML = message;
            btnPlay.disabled = false;

        }, 1000);
    });
});