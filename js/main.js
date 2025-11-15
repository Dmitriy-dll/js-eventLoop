const enterInput = document.getElementById('enterInput');
const enterOutput = document.getElementById('enterOutput');

enterInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const text = enterInput.value.trim();
        enterOutput.textContent = text === '' ? 'Введено порожній рядок' : text;
    }
});





const liveInput = document.getElementById('liveInput');
const liveOutput = document.getElementById('liveOutput');

liveInput.addEventListener('input', function() {
    liveOutput.textContent = liveInput.value;
});





const leaveBox = document.getElementById('leaveBox');

leaveBox.addEventListener('mouseleave', function() {
    leaveBox.style.backgroundColor = '#fde68a'; 
    leaveBox.style.borderColor = '#fcd34d';
    leaveBox.textContent = 'Курсор відведено — колір змінено';
});

leaveBox.addEventListener('mouseenter', function() {
    leaveBox.style.backgroundColor = '';
    leaveBox.style.borderColor = '';
    leaveBox.textContent = 'Наведіть мишку, потім відведіть';
});





const hoverBox = document.getElementById('hoverBox');

hoverBox.addEventListener('mouseenter', function() {
    hoverBox.classList.add('hover-style');
    hoverBox.textContent = 'Клас додано — стиль змінено';
});

hoverBox.addEventListener('mouseleave', function() {
    hoverBox.classList.remove('hover-style');
    hoverBox.textContent = 'Наведіть сюди';
});




const colorBtn = document.getElementById('colorBtn');

colorBtn.addEventListener('click', function () {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
});

