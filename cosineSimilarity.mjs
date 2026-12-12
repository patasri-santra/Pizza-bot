function cosineSimilarity(a,b){
    let dot = 0;
    let A = 0;
    let B = 0;

    for(let i=0; i<a.length; i++){
        dot += a[i] * b[i];
    }

    for(let i=0; i<a.length; i++){
        A += a[i] * a[i];
    }

    for(let i=0; i<b.length; i++){
        B += b[i] * b[i];
    }

    A = Math.sqrt(A);
    B = Math.sqrt(B);

    let similarity = dot / (A*B);
    
    return similarity; 
}

export default cosineSimilarity;