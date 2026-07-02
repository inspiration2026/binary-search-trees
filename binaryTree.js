
export class Tree {
    constructor (array) {
        if (array.length > 0) {
    this.root = this.buildTree(array);
        } else {
            this.root = null;
        };

    }

    buildTree(array) {
        const sortedArray = array
        .toSorted((a, b) => a - b)
        .filter((value, index, arr) => value !== arr[index-1]);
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

    printTree (node) {
        const prettyPrint = (node, prefix = '', isLeft = true) => {
            if (node === null || node === undefined) {
                return;
            }

            prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
            console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
            prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
        };
        prettyPrint(node);
    }

    includes(value) {
        const node = this.root;

        while (node !== null) {
        if (node.data === value) return true;

        if (value < node.data) {
            node = node.left;
            } else {
                node = node.right;
                }
        }
        return false;
    }

    insert(value) {

    }

    deleteItem(value) {

    }

    levelOrderForEach(callback) {

    }

    inOrderForEach(callback) {

    }

    preOrderForEach(callback) {

    }

    postOrderForEach(callback) {

    }

    height(value) {

    }

    depth(value) {

    }

    isBalanced() {

    }

    rebalance()  {

    }


}


export class Node {
    constructor (data,left,right) {
        this.data = data;
        this.left = left || null;
        this.right = right || null;
    }
}

    