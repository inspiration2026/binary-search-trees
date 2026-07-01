
export class Tree {
    constructor (array) {
        if (array.length > 0) {
    this.root = this.buildTree(array);
        } else {
            this.root = null;
        };

    }

    buildTree(array) {
        const sortedArray = array.toSorted((a, b) => a - b);
        console.log(sortedArray);
        return recursion(sortedArray);

        function recursion (arraySort) {
        if (arraySort.length === 0) return null;
        if (arraySort.length === 1) {
            return new Node (arraySort[0], null, null);
        };

        const i = Math.floor(arraySort.length/2); 
        const data = (arraySort[i]);
        const left = arraySort.slice(0,i);
        const right = arraySort.slice(i+1);

        return new Node (data, recursion(left), recursion(right));
        };
    }

}


export class Node {
    constructor (data,left,right) {
        this.data = data;
        this.left = left || null;
        this.right = right || null;
    }


  
}

    