import { merge } from './merge';

const collection_1 = [1, 3, 5, 7];
const collection_2 = [10, 8, 6, 4, 2];
const collection_3 = [9, 11, 13];

const result = merge(collection_1, collection_2, collection_3);

console.log('Collection 1', collection_1);
console.log('Collection 2', collection_2);
console.log('Collection 3', collection_3);
console.log('Merged result:', result);

export { merge };
