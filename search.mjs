import facts from './facts.mjs';
import embed from './embed.mjs';
import cosineSimilarity from './cosineSimilarity.mjs';

let map = new Map();

for(let fact of facts){
    let fac = await(embed(fact));
    map.set(fact, fac);
}

async function search(questions) {
    let que = await(embed(questions))

    let best_score = -Infinity;
    let best_ans = "";
    for(const[key, value] of map){
    let score = (cosineSimilarity(que, value));
    if(score > best_score){
        best_score = score;
        best_ans = key;
    }
  }

    return (best_score > 0.58)? best_ans : null;

}

export default search;