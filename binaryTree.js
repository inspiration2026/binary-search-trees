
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
        console.log(`Sorted:  ${sortedArray}`);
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
        let node = this.root;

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
        if (callback === null || callback === undefined || typeof callback !== 'function') {
            throw new Error('No callback was provided !');
            return;
        };

        if (this.root === null) {
            throw new Error('The Tree is empty !');
            return;
        };

        let current = null;
        let queue = [this.root];

        while (queue.length !== 0) {

            current = queue[0];

            if (current.left) queue.push(current.left);
            if (current.right) queue.push(current.right);

            callback(current.data);
            queue.shift();
        }
            
            
    }

    inOrderForEach(callback) {

        if (callback === null || callback === undefined || typeof callback !== 'function') {
            throw new Error('No callback was provided !');
            return;
        };

        if (this.root === null) {
            throw new Error('The Tree is empty !');
            return;
        };

            function recursion(node) {
                if (node === null) return;

                recursion(node.left);
                callback(node.data);
                recursion(node.right);
            }
        
        recursion(this.root);
    }

    preOrderForEach(callback) {

        if (callback === null || callback === undefined || typeof callback !== 'function') {
            throw new Error('No callback was provided !');
            return;
        };

        if (this.root === null) {
            throw new Error('The Tree is empty !');
            return;
        };

            function recursion(node) {
                if (node === null) return;

                callback(node.data);
                recursion(node.left);
                recursion(node.right);
            }
        
        recursion(this.root);
    }

    postOrderForEach(callback) {
        if (callback === null || callback === undefined || typeof callback !== 'function') {
            throw new Error('No callback was provided !');
            return;
        };

        if (this.root === null) {
            throw new Error('The Tree is empty !');
            return;
        };

            function recursion(node) {
                if (node === null) return;

                recursion(node.left);
                recursion(node.right);
                callback(node.data);
            }
        
        recursion(this.root);
    }

    height(value) {
        const node = this.root;

        while (node !== null) {
        if (node.data === value) return getHeight(node);

        if (value < node.data) {
            node = node.left;
            } else {
                node = node.right;
                }
        }
        return undefined;

            function getHeight(node) {
                if (node === null) return -1;
                const leftHeight = getHeight(node.left);
                const rightHeight = getHeight(node.right);

                return 1 + Math.max(leftHeight, rightHeight);
            }
    }

    depth(value) {
        const node = this.root;
        let d = 0;

        while (node !== null) {
        if (node.data === value) return d;

        if (value < node.data) {
            node = node.left;
            d++;
            } else {
                node = node.right;
                d++;
                }
        }
        return undefined;
    }

    isBalanced() {
        function checkBalance(node) {
            if (node === null) return { height: -1, balanced: true };

            const left = checkBalance(node.left);
            const right = checkBalance(node.right);

            const height = 1 + Math.max(left.height, right.height);
            const balanced = left.balanced && 
                            right.balanced && 
                            Math.abs(left.height - right.height) <= 1;

        return { height, balanced };
        }

    if (this.root === null) return true;

    return checkBalance(this.root).balanced;

    }

    rebalance()  {

        if (this.root === null) {
            throw new Error('The Tree is empty !');
            return;
        };
        const newArray = [];

            function recursion(node) {
                if (node === null) return;

                recursion(node.left);
                newArray.push(node.data);
                recursion(node.right);
            }
        
        recursion(this.root);

        this.root = this.buildTree(newArray);
    }


}


export class Node {
    constructor (data,left,right) {
        this.data = data;
        this.left = left || null;
        this.right = right || null;
    }
}

    