module.exports.triangle=(a)=>{
    const emojiCodePoint = 128522; 
const emoji = String.fromCodePoint(emojiCodePoint);
console.log(emoji); 
    for(i=0;i<7;i++){
        let output=""
        for(j=0;j<=i;j++){
            output+=a

        }
        console.log(output)
    }
console.log(emoji+emoji+emoji)
}