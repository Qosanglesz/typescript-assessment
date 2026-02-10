import { merge } from './merge';

describe('merge function', () => {
  test('should merge three non-empty arrays correctly', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [6, 4, 2];
    const collection_3 = [7, 8, 9];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('should handle arrays with duplicate values', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [5, 3, 1];
    const collection_3 = [2, 4, 6];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([1, 1, 2, 3, 3, 4, 5, 5, 6]);
  });

  test('should handle all empty arrays', () => {
    const result = merge([], [], []);
    expect(result).toEqual([]);
  });

  test('should handle when one array is empty', () => {
    const collection_1: number[] = [];
    const collection_2 = [6, 4, 2];
    const collection_3 = [7, 8, 9];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([2, 4, 6, 7, 8, 9]);
  });

  test('should handle negative numbers', () => {
    const collection_1 = [-5, -3, -1];
    const collection_2 = [2, 0, -2];
    const collection_3 = [-4, 1, 3];
    
    const result = merge(collection_1, collection_2, collection_3);
    
    expect(result).toEqual([-5, -4, -3, -2, -1, 0, 1, 2, 3]);
  });

  test('should not modify input arrays', () => {
    const collection_1 = [1, 3, 5];
    const collection_2 = [6, 4, 2];
    const collection_3 = [7, 8, 9];
    
    const original_1 = [...collection_1];
    const original_2 = [...collection_2];
    const original_3 = [...collection_3];
    
    merge(collection_1, collection_2, collection_3);
    
    expect(collection_1).toEqual(original_1);
    expect(collection_2).toEqual(original_2);
    expect(collection_3).toEqual(original_3);
  });
});
