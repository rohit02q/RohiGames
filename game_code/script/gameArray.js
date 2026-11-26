const genrateArray = (l, sw) => {
    for (let i = 1; i <= l; i++) {
        if (0.5 > Math.random()) {
            card_details.push(sw);
        }
        else {
            card_details.unshift(sw);
        }
        sw++;
    }
    card_details = [...card_details, ...card_details.reverse()]
}
const hardArray = (l) => {
    let result = [];
    if(l==0){
    let letters = ['A', 'B', 'C', 'D'];
    function num() {
        return Math.floor(Math.random() * 4) + 1
    }
    letters.forEach(curElem => {
        result.push(`${num()}${curElem}`, `${curElem}${num()}`);
    })
     result.sort(()=> Math.random()-0.5);
     return [...result,...result.reverse()]

}
else if(l==1){
    let letters = ['A', 'B', 'C', 'D', 'E'];
    function num() {
        return Math.floor(Math.random() * 5) + 1
    }
    letters.forEach(curElem => {
        result.push(`${num()}${curElem}`, `${curElem}${num()}`);
    })
     result.sort(()=> Math.random()-0.5);
     return [...result,...result.reverse()]

}
}
const suffleArray = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * i + 1);
        [arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr;
}
