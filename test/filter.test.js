import { expect } from 'chai';
import filter from '../src/filter.js';

describe('filter()', function () {

  it('should return elements greater than 2', function () {
    // Arrange
    const array = [1, 2, 3, 4];

    // Act
    const result = filter(array, x => x > 2);

    // Assert
    expect(result).to.deep.equal([3, 4]);
  });

  it('should return all elements when all match', function () {
    const array = [1, 2, 3, 4];

    const result = filter(array, x => x > 0);

    expect(result).to.deep.equal([1, 2, 3, 4]);
  });

  it('should return an empty array when none match', function () {
    const array = [1, 2, 3, 4];

    const result = filter(array, x => x > 5);

    expect(result).to.deep.equal([]);
  });

  it('should handle an empty array', function () {
    const array = [];

    const result = filter(array, x => x < 0);

    expect(result).to.deep.equal([]);
  });

  it('should filter objects using a property', function () {
    const array = [
      { active: true },
      { active: false }
    ];

    const result = filter(array, x => x.active);

    expect(result).to.deep.equal([{ active: true }]);
  });

  it('should handle null elements', function () {
    const array = [null];

    const result = filter(array, x => x > 0);

    expect(result).to.deep.equal([]);
  });

  it('should handle undefined elements', function () {
    const array = [undefined];

    const result = filter(array, x => x > 0);

    expect(result).to.deep.equal([]);
  });

});