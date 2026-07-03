# Balanced Binary Search Tree

This project made by Roman Suslov as a part of [The Odin Project](https://www.theodinproject.com) JavaScript curriculum.

## Features

- **Node** class representing each node in the tree
- **Tree** class with the following methods:
  - `buildTree(array)` - Builds a balanced BST from an array (removes duplicates)
  - `insert(value)`
  - `deleteItem(value)`
  - `includes(value)` / search
  - `levelOrderForEach(callback)`
  - `preOrderForEach(callback)`
  - `inOrderForEach(callback)`
  - `postOrderForEach(callback)`
  - `height(value)`
  - `depth(value)`
  - `isBalanced()`
  - `rebalance()`
  - `prettyPrint()`

## Project Requirements

- Build a balanced Binary Search Tree from an array
- Implement all standard BST operations
- Support level order and depth-first traversals using callbacks
- Check and maintain tree balance

## How to Run

```bash
node index.js