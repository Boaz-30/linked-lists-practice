class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this._head = null;
  }

  append(value) {
    const newNode = new Node(value);

    if (!this._head) {
      this._head = newNode;
      return;
    }

    let current = this._head;
    while (current.nextNode) {
      current = current.nextNode;
    }
    current.nextNode = newNode;
  }

  prepend(value) {
    this._head = new Node(value, this._head);
  }

  size() {
    let count = 0;
    let current = this._head;

    while (current) {
      count += 1;
      current = current.nextNode;
    }

    return count;
  }

  head() {
    return this._head ? this._head.value : undefined;
  }

  tail() {
    if (!this._head) {
      return undefined;
    }

    let current = this._head;
    while (current.nextNode) {
      current = current.nextNode;
    }

    return current.value;
  }

  at(index) {
    if (index < 0) {
      return undefined;
    }

    let currentIndex = 0;
    let current = this._head;

    while (current) {
      if (currentIndex === index) {
        return current.value;
      }
      current = current.nextNode;
      currentIndex += 1;
    }

    return undefined;
  }

  pop() {
    if (!this._head) {
      return undefined;
    }

    const removedValue = this._head.value;
    this._head = this._head.nextNode;
    return removedValue;
  }

  contains(value) {
    let current = this._head;

    while (current) {
      if (current.value === value) {
        return true;
      }
      current = current.nextNode;
    }

    return false;
  }

  findIndex(value) {
    let index = 0;
    let current = this._head;

    while (current) {
      if (current.value === value) {
        return index;
      }
      current = current.nextNode;
      index += 1;
    }

    return -1;
  }

  toString() {
    if (!this._head) {
      return "";
    }

    let output = "";
    let current = this._head;

    while (current) {
      output += `( ${current.value} ) -> `;
      current = current.nextNode;
    }

    return `${output}null`;
  }

  insertAt(index, ...values) {
    const listSize = this.size();
    if (index < 0 || index > listSize) {
      throw new RangeError("Index out of bounds");
    }

    if (values.length === 0) {
      return;
    }

    const insertedHead = new Node(values[0]);
    let insertedTail = insertedHead;

    for (let i = 1; i < values.length; i += 1) {
      insertedTail.nextNode = new Node(values[i]);
      insertedTail = insertedTail.nextNode;
    }

    if (index === 0) {
      insertedTail.nextNode = this._head;
      this._head = insertedHead;
      return;
    }

    let previous = this._head;
    for (let i = 0; i < index - 1; i += 1) {
      previous = previous.nextNode;
    }

    insertedTail.nextNode = previous.nextNode;
    previous.nextNode = insertedHead;
  }

  removeAt(index) {
    const listSize = this.size();
    if (index < 0 || index >= listSize) {
      throw new RangeError("Index out of bounds");
    }

    if (index === 0) {
      this._head = this._head.nextNode;
      return;
    }

    let previous = this._head;
    for (let i = 0; i < index - 1; i += 1) {
      previous = previous.nextNode;
    }

    previous.nextNode = previous.nextNode.nextNode;
  }
}

module.exports = {
  Node,
  LinkedList,
};
