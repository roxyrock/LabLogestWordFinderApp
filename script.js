function findLongestWordLength(sentence) {
  let words = sentence.split(" ");
  let count = 0;
  let longestWord = undefined;
  console.log(words);
  for (let i = 0; i < words.length; i++) {
    let lengthWord = words[i].length;
    if(lengthWord > count){
      count = lengthWord;
      longestWord = words[i];
    }
  }
  return count;
  //return `The longest word in the string is "${longestWord}" which has a length of ${count}.`;
}

let sentence = "The quick brown fox jumped over the lazy dog";
console.log(findLongestWordLength(sentence));