import { Tree } from "./binaryTree.js";

// const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
// const tree = new Tree (array);
// console.log (tree.root);
// tree.printTree(tree.root);
// console.log (tree);

function createRandomArray(size) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 100));
}

const numbers = createRandomArray(10);
console.log("Original numbers:", numbers);

const tree = new Tree(numbers);

console.log("\n1.Tree created from random numbers");
tree.printTree(tree.root);
console.log("\n2. Is balanced?", tree.isBalanced());

console.log("\n3. Level order:");
tree.levelOrderForEach((value) => console.log(value));

console.log("\nPre order:");
tree.preOrderForEach((value) => console.log(value));

console.log("\nIn order:");
tree.inOrderForEach((value) => console.log(value));

console.log("\nPost order:");
tree.postOrderForEach((value) => console.log(value));

// Unbalance the tree
console.log("\n4. Unbalancing the tree...");
tree.insert(150);
tree.insert(200);
tree.insert(300);
tree.insert(250);
tree.printTree(tree.root);

console.log("5. Is balanced after unbalancing?", tree.isBalanced());

// Rebalance
console.log("\n6. Rebalancing...");
tree.rebalance();
tree.printTree(tree.root);

console.log("7. Is balanced after rebalance?", tree.isBalanced());

console.log("\n8. Traversals after rebalance:");
console.log("Level order:");
tree.levelOrderForEach((value) => console.log(value));

console.log("\nPre order:");
tree.preOrderForEach((value) => console.log(value));

console.log("\nIn order:");
tree.inOrderForEach((value) => console.log(value));

console.log("\nPost order:");
tree.postOrderForEach((value) => console.log(value));