const slike = document.querySelectorAll('.slike img');
const ukupnoKlikovaSpan = document.getElementById('ukKlikova');
const reset = document.getElementById('reset');

let ukupnoKlikova = 0;
slike.forEach(img => {
    img.addEventListener('click', () => {
        ukupnoKlikova += 1;
        ukupnoKlikovaSpan.textContent = ukupnoKlikova;
    });
});

reset.addEventListener('click', () => {
    ukupnoKlikova = 0;
    ukupnoKlikovaSpan.textContent = ukupnoKlikova;
});