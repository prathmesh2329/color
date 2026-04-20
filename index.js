const colorpicker = document.getElementById('colorPicker');
const colorbtn = document.getElementById('colorbtn');

colorbtn.addEventListener('mouseover', () => {
    const color = colorpicker.value;
    document.body.style.backgroundColor = color;
});