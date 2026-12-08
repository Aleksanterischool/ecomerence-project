
import { expect } from 'chai';
import filter from '../src/filter.js';

describe('filter.js - Comprehensive test suite', function() {

    // ==========================================
    // 1. NORMAL FILTERING
    // ==========================================

    describe('Normal filtering', function() {

        it('should filter even numbers', function() {
            expect(filter([1, 2, 3, 4], n => n % 2 === 0))
                .to.deep.equal([2, 4]);
        });

        it('should filter odd numbers', function() {
            expect(filter([1, 2, 3, 4], n => n % 2 !== 0))
                .to.deep.equal([1, 3]);
        });

        it('should filter positive numbers', function() {
            expect(filter([-2, 0, 3, 5], n => n > 0))
                .to.deep.equal([3, 5]);
        });

        it('should filter negative numbers', function() {
            expect(filter([-5, -2, 0, 3], n => n < 0))
                .to.deep.equal([-5, -2]);
        });

        it('should filter numbers greater than a value', function() {
            expect(filter([1, 5, 10, 15], n => n > 5))
                .to.deep.equal([10, 15]);
        });

        it('should filter numbers less than a value', function() {
            expect(filter([1, 5, 10, 15], n => n < 10))
                .to.deep.equal([1, 5]);
        });

        it('should return all elements if all match', function() {
            expect(filter([2, 4, 6], n => n > 0))
                .to.deep.equal([2, 4, 6]);
        });

        it('should return an empty array if no elements match', function() {
            expect(filter([1, 3, 5], n => n % 2 === 0))
                .to.deep.equal([]);
        });

        it('should preserve the original element order', function() {
            expect(filter([5, 2, 8, 1, 4], n => n > 2))
                .to.deep.equal([5, 8, 4]);
        });

    });


    // ==========================================
    // 2. EMPTY AND NULL ARRAYS
    // ==========================================

    describe('Empty and null arrays', function() {

        it('should return an empty array for an empty array', function() {
            expect(filter([], n => n > 0)).to.deep.equal([]);
        });

        it('should return an empty array for null', function() {
            expect(filter(null, n => n > 0)).to.deep.equal([]);
        });

        it('should return an empty array for undefined', function() {
            expect(filter(undefined, n => n > 0)).to.deep.equal([]);
        });

        it('should return a new empty array for an empty input', function() {
            const array = [];
            const result = filter(array, n => n > 0);

            expect(result).to.deep.equal([]);
            expect(result).to.not.equal(array);
        });

    });


    // ==========================================
    // 3. PREDICATE BEHAVIOR
    // ==========================================

    describe('Predicate behavior', function() {

        it('should accept a predicate returning true', function() {
            expect(filter([1, 2, 3], () => true))
                .to.deep.equal([1, 2, 3]);
        });

        it('should reject all elements when predicate returns false', function() {
            expect(filter([1, 2, 3], () => false))
                .to.deep.equal([]);
        });

        it('should handle truthy predicate values', function() {
            expect(filter([1, 2, 3], () => 'yes'))
                .to.deep.equal([1, 2, 3]);
        });

        it('should handle falsy predicate values', function() {
            expect(filter([1, 2, 3], () => 0))
                .to.deep.equal([]);
        });

        it('should pass the correct value to predicate', function() {
            const values = [];

            filter([10, 20, 30], value => {
                values.push(value);
                return false;
            });

            expect(values).to.deep.equal([10, 20, 30]);
        });

        it('should pass the correct index to predicate', function() {
            const indexes = [];

            filter(['a', 'b', 'c'], (value, index) => {
                indexes.push(index);
                return false;
            });

            expect(indexes).to.deep.equal([0, 1, 2]);
        });

        it('should pass the original array to predicate', function() {
            const array = [1, 2, 3];
            const receivedArrays = [];

            filter(array, (value, index, originalArray) => {
                receivedArrays.push(originalArray);
                return false;
            });

            expect(receivedArrays).to.have.lengthOf(3);
            receivedArrays.forEach(item => {
                expect(item).to.equal(array);
            });
        });

        it('should call predicate once for each element', function() {
            let count = 0;

            filter([1, 2, 3, 4], () => {
                count++;
                return true;
            });

            expect(count).to.equal(4);
        });

    });


    // ==========================================
    // 4. OBJECT FILTERING
    // ==========================================

    describe('Object filtering', function() {

        const users = [
            { user: 'barney', active: true },
            { user: 'fred', active: false },
            { user: 'pebbles', active: true }
        ];

        it('should filter objects based on a boolean property', function() {
            expect(filter(users, user => user.active))
                .to.deep.equal([
                    { user: 'barney', active: true },
                    { user: 'pebbles', active: true }
                ]);
        });

        it('should filter objects by name', function() {
            expect(filter(users, user => user.user === 'fred'))
                .to.deep.equal([
                    { user: 'fred', active: false }
                ]);
        });

        it('should return an empty array when no objects match', function() {
            expect(filter(users, user => user.user === 'unknown'))
                .to.deep.equal([]);
        });

        it('should preserve object references', function() {
            const object = { id: 1 };
            const result = filter([object], () => true);

            expect(result[0]).to.equal(object);
        });

    });


    // ==========================================
    // 5. DIFFERENT DATA TYPES
    // ==========================================

    describe('Different data types', function() {

        it('should filter strings', function() {
            expect(filter(['apple', 'banana', 'orange'],
                word => word.length > 5))
                .to.deep.equal(['banana', 'orange']);
        });

        it('should filter boolean values', function() {
            expect(filter([true, false, true], value => value))
                .to.deep.equal([true, true]);
        });

        it('should filter mixed data types', function() {
            const array = [1, 'hello', true, null, 5];

            expect(filter(array, value => typeof value === 'number'))
                .to.deep.equal([1, 5]);
        });

        it('should filter null values', function() {
            expect(filter([1, null, 2, null], value => value !== null))
                .to.deep.equal([1, 2]);
        });

        it('should filter undefined values', function() {
            expect(filter([1, undefined, 2], value => value !== undefined))
                .to.deep.equal([1, 2]);
        });

        it('should handle NaN values', function() {
            expect(filter([1, NaN, 2], value => Number.isNaN(value)))
                .to.have.lengthOf(1);

            expect(Number.isNaN(filter(
                [1, NaN, 2], value => Number.isNaN(value)
            )[0])).to.equal(true);
        });

    });


    // ==========================================
    // 6. SPECIAL NUMBERS
    // ==========================================

    describe('Special numbers', function() {

        it('should filter Infinity', function() {
            expect(filter([1, Infinity, 2], value => value === Infinity))
                .to.deep.equal([Infinity]);
        });

        it('should filter negative Infinity', function() {
            expect(filter([-Infinity, 1, 2],
                value => value === -Infinity))
                .to.deep.equal([-Infinity]);
        });

        it('should filter zero', function() {
            expect(filter([0, 1, 0, 2], value => value === 0))
                .to.deep.equal([0, 0]);
        });

        it('should filter negative zero', function() {
            const result = filter([-0, 1, 0], Object.is.bind(null, -0));

            expect(result).to.have.lengthOf(1);
            expect(Object.is(result[0], -0)).to.equal(true);
        });

    });


    // ==========================================
    // 7. ORIGINAL ARRAY AND NEW ARRAY
    // ==========================================

    describe('Array immutability', function() {

        it('should not modify the original array', function() {
            const array = [1, 2, 3, 4];

            filter(array, n => n > 2);

            expect(array).to.deep.equal([1, 2, 3, 4]);
        });

        it('should return a new array', function() {
            const array = [1, 2, 3];
            const result = filter(array, n => n > 1);

            expect(result).to.not.equal(array);
        });

        it('should return a separate array containing the same elements', function() {
            const array = [1, 2, 3];
            const result = filter(array, () => true);

            expect(result).to.deep.equal(array);
            expect(result).to.not.equal(array);
        });

    });


    // ==========================================
    // 8. EDGE CASES
    // ==========================================

    describe('Edge cases', function() {

        it('should handle an array with one element', function() {
            expect(filter([5], n => n > 0))
                .to.deep.equal([5]);
        });

        it('should handle an array with duplicate elements', function() {
            expect(filter([1, 2, 2, 3, 2], n => n === 2))
                .to.deep.equal([2, 2, 2]);
        });

        it('should handle sparse arrays', function() {
            const array = [1, , 3];
            const values = [];

            const result = filter(array, value => {
                values.push(value);
                return true;
            });

            expect(result).to.deep.equal([1, undefined, 3]);
            expect(values).to.deep.equal([1, undefined, 3]);
        });

        it('should handle a predicate using index and value', function() {
            expect(filter([10, 20, 30, 40],
                (value, index) => index % 2 === 0))
                .to.deep.equal([10, 30]);
        });

        it('should handle a large array', function() {
            const array = Array.from({ length: 10000 }, (_, i) => i);

            const result = filter(array, n => n % 2 === 0);

            expect(result).to.have.lengthOf(5000);
            expect(result[0]).to.equal(0);
            expect(result[result.length - 1]).to.equal(9998);
        });

    });


    // ==========================================
    // 9. INVALID PREDICATES
    // ==========================================

    describe('Invalid predicates', function() {

        it('should throw TypeError when predicate is missing', function() {
            expect(() => filter([1, 2, 3])).to.throw(TypeError);
        });

        it('should throw TypeError when predicate is null', function() {
            expect(() => filter([1, 2, 3], null)).to.throw(TypeError);
        });

        it('should throw TypeError when predicate is a string', function() {
            expect(() => filter([1, 2, 3], 'test'))
                .to.throw(TypeError);
        });

        it('should throw TypeError when predicate is a number', function() {
            expect(() => filter([1, 2, 3], 123))
                .to.throw(TypeError);
        });

        it('should throw TypeError when predicate is an object', function() {
            expect(() => filter([1, 2, 3], {}))
                .to.throw(TypeError);
        });

        it('should throw TypeError when predicate is a boolean', function() {
            expect(() => filter([1, 2, 3], true))
                .to.throw(TypeError);
        });

    });


    // ==========================================
    // 10. PREDICATE ERRORS
    // ==========================================

    describe('Predicate errors', function() {

        it('should propagate errors thrown by predicate', function() {
            expect(() => filter([1, 2, 3], () => {
                throw new Error('Predicate failed');
            })).to.throw('Predicate failed');
        });

        it('should stop iteration when predicate throws an error', function() {
            let count = 0;

            expect(() => filter([1, 2, 3], () => {
                count++;

                if (count === 2) {
                    throw new Error('Test error');
                }

                return true;
            })).to.throw('Test error');

            expect(count).to.equal(2);
        });

    });

});
