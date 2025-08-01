var colorBox = document.querySelectorAll('td')
var whatColor = document.getElementById('chooseColor').value;
var mod = 'draw'
var changemod = 1

document.getElementById('changeModDraw').addEventListener('click', function(){
    mod = 'draw'
    document.getElementById('changeModDraw').style.backgroundColor = 'lightblue'
    document.getElementById('changeModErase').style.backgroundColor = 'lightgrey'
})
document.getElementById('changeModErase').addEventListener('click', function(){
    mod = 'erase'
    document.getElementById('changeModErase').style.backgroundColor = 'lightblue'
    document.getElementById('changeModDraw').style.backgroundColor = 'lightgrey'
})
document.addEventListener('keydown', function(e){
    if(e.code == 'KeyC'){
    changemod++
    if(changemod == 1){
        mod = 'draw'
        document.getElementById('changeModDraw').style.backgroundColor = 'lightblue'
        document.getElementById('changeModErase').style.backgroundColor = 'lightgrey'
        return;
    }
    if(changemod == 2){
        mod = 'erase'
        document.getElementById('changeModErase').style.backgroundColor = 'lightblue'
        document.getElementById('changeModDraw').style.backgroundColor = 'lightgrey'
        changemod = 0
        return;
    }
    }
})


document.getElementById('chooseColor').addEventListener('input', function(){
    whatColor = document.getElementById('chooseColor').value
});
document.getElementById('colorPaletRed').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});
document.getElementById('colorPaletOrange').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});
document.getElementById('colorPaletYellow').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});
document.getElementById('colorPaletGreen').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});
document.getElementById('colorPaletBlue').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});
document.getElementById('colorPaletPurple').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});
document.getElementById('colorPaletBlack').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});
document.getElementById('colorPaletGray').addEventListener('click', function(){
    whatColor = this.dataset.color;
    document.getElementById('chooseColor').value = whatColor;
});

document.getElementById('reset').addEventListener('click', function(){
    colorBox.forEach(function(box){
        box.style.backgroundColor = 'white';
    });
});



colorBox.forEach(function(box){
    box.addEventListener('click', function(){
        if(mod === 'draw'){
            box.style.backgroundColor = whatColor;
        } else if(mod === 'erase'){
            box.style.backgroundColor = 'white';
        }
    });
}); 

