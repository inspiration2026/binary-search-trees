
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
        if (this.root === null) {
            this.root = new Node(value);
            return;
        }
        const node = this.root;

        while (true) {
        if (node.data === value) return;
        
        if (value < node.data) {
            if (node.left === null) {
                    node.left = new Node (value);
                    return;
                }
            node = node.left;
            

            } else if (value > node.data) {
                    if (node.right === null) {
                        node.right = new Node (value);
                        return;
                    }
                node = node.right;
                }
        }
    }

    deleteItem(value) {
        if (this.root === null) {
            console.log ('The Tree is empty');
            return;
        }
        let current = this.root;
        let parent = null;

        while (current !== null && current.data !== value) {
        parent = current;
        if (value < current.data) {
            current = current.left;
            } else {
                current = current.right;
                };
        };

        if (current === null) return;

        // no child case
        if (current.left === null && current.right === null) {
            if (parent === null ) {
                this.root = null
            } else if (parent.left == current) {
                    parent.left = null
                } else if (parent.right == current) {
                    parent.right = null
                }
            }

        // one child case
        else if (current.left === null) {           
            if (parent === null) {
                this.root = current.right;
            } else if (parent.left === current) {
                parent.left = current.right;
            } else {
                parent.right = current.right;
            }
                } else if (current.right === null) {    
                    if (parent === null) {
                        this.root = current.left;
                    } else if (parent.left === current) {
                        parent.left = current.left;
                    } else {
                        parent.right = current.left;
                    }
                }

        // two child case
        else {
            let successor = current.right;
            let successorParent = current;

            while (successor.left !== null) {
                    successorParent = successor;
                    successor = successor.left
                };

            current.data = successor.data;

            // delete successor
        
            if (successorParent.left === successor) {
                successorParent.left = successor.right;
                } else {
                    successorParent.right = successor.right;   
            } 
        }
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

    