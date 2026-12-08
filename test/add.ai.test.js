
import { expect } from 'chai';
import add from '../src/add.js';

describe('add.js - Comprehensive test suite', function() {

    // ==========================================
    // 1. NORMAL ADDITION
    // ==========================================

    describe('Normal addition', function() {

        it('should add two positive numbers', function() {
            expect(add(6, 4)).to.equal(10);
        });

        it('should add two negative numbers', function() {
            expect(add(-6, -4)).to.equal(-10);
        });

        it('should add positive and negative numbers', function() {
            expect(add(10, -5)).to.equal(5);
        });

        it('should add two zeroes', function() {
            expect(add(0, 0)).to.equal(0);
        });

        it('should add zero to a positive number', function() {
            expect(add(10, 0)).to.equal(10);
        });

        it('should add zero to a negative number', function() {
            expect(add(-10, 0)).to.equal(-10);
        });

        it('should add decimal numbers', function() {
            expect(add(1.5, 2.5)).to.equal(4);
        });

        it('should add negative decimal numbers', function() {
            expect(add(-1.5, -2.5)).to.equal(-4);
        });

        it('should handle very large numbers', function() {
            expect(add(1000000000, 2000000000))
                .to.equal(3000000000);
        });

        it('should handle very small decimal numbers', function() {
            expect(add(0.0001, 0.0002))
                .to.be.closeTo(0.0003, 0.0000000001);
        });

    });


    // ==========================================
    // 2. UNDEFINED AND NULL
    // ==========================================

    describe('Undefined and null values', function() {

        it('should return zero when both arguments are undefined', function() {
            expect(add(undefined, undefined)).to.equal(0);
        });

        it('should return the second number when first is undefined', function() {
            expect(add(undefined, 5)).to.equal(5);
        });

        it('should return the first number when second is undefined', function() {
            expect(add(5, undefined)).to.equal(5);
        });

        it('should treat null as zero', function() {
            expect(add(null, null)).to.equal(0);
        });

        it('should handle null as first argument', function() {
            expect(add(null, 10)).to.equal(10);
        });

        it('should handle null as second argument', function() {
            expect(add(10, null)).to.equal(10);
        });

        it('should handle null and undefined together', function() {
            expect(add(null, undefined)).to.equal(0);
        });

    });


    // ==========================================
    // 3. STRING INPUTS
    // ==========================================

    describe('String inputs', function() {

        it('should convert numeric strings to numbers', function() {
            expect(add('5', '10')).to.equal(15);
        });

        it('should handle a numeric string and a number', function() {
            expect(add('5', 10)).to.equal(15);
        });

        it('should handle a number and a numeric string', function() {
            expect(add(5, '10')).to.equal(15);
        });

        it('should handle decimal strings', function() {
            expect(add('1.5', '2.5')).to.equal(4);
        });

        it('should handle negative numeric strings', function() {
            expect(add('-5', '-10')).to.equal(-15);
        });

        it('should handle empty strings as zero', function() {
            expect(add('', 5)).to.equal(5);
        });

        it('should handle whitespace strings as zero', function() {
            expect(add('   ', 5)).to.equal(5);
        });

        it('should return NaN for non-numeric strings', function() {
            expect(Number.isNaN(add('hello', 5))).to.equal(true);
        });

        it('should return NaN for two non-numeric strings', function() {
            expect(Number.isNaN(add('hello', 'world'))).to.equal(true);
        });

        it('should return NaN for partially numeric strings', function() {
            expect(Number.isNaN(add('123abc', 5))).to.equal(true);
        });

        it('should handle hexadecimal strings', function() {
            expect(add('0x10', 5)).to.equal(21);
        });

        it('should handle binary strings', function() {
            expect(add('0b101', 5)).to.equal(10);
        });

        it('should handle octal strings', function() {
            expect(add('0o10', 5)).to.equal(13);
        });

    });


    // ==========================================
    // 4. BOOLEAN INPUTS
    // ==========================================

    describe('Boolean inputs', function() {

        it('should convert true to one', function() {
            expect(add(true, 5)).to.equal(6);
        });

        it('should convert false to zero', function() {
            expect(add(false, 5)).to.equal(5);
        });

        it('should add two true values', function() {
            expect(add(true, true)).to.equal(2);
        });

        it('should add two false values', function() {
            expect(add(false, false)).to.equal(0);
        });

    });


    // ==========================================
    // 5. ARRAY INPUTS
    // ==========================================

    describe('Array inputs', function() {

        it('should convert an empty array to zero', function() {
            expect(add([], 5)).to.equal(5);
        });

        it('should convert a single numeric element array', function() {
            expect(add([5], 5)).to.equal(10);
        });

        it('should convert a numeric string inside an array', function() {
            expect(add(['10'], 5)).to.equal(15);
        });

        it('should return NaN for an array with multiple elements', function() {
            expect(Number.isNaN(add([1, 2], 5))).to.equal(true);
        });

        it('should return NaN for an array containing non-numeric text', function() {
            expect(Number.isNaN(add(['hello'], 5))).to.equal(true);
        });

    });


    // ==========================================
    // 6. OBJECT INPUTS
    // ==========================================

    describe('Object inputs', function() {

        it('should convert an empty object to NaN', function() {
            expect(Number.isNaN(add({}, 5))).to.equal(true);
        });

        it('should convert a Number object to a number', function() {
            expect(add(new Number(10), 5)).to.equal(15);
        });

        it('should handle an object with numeric valueOf', function() {
            const obj = {
                valueOf() {
                    return 10;
                }
            };

            expect(add(obj, 5)).to.equal(15);
        });

        it('should return NaN for an object with non-numeric valueOf', function() {
            const obj = {
                valueOf() {
                    return 'hello';
                }
            };

            expect(Number.isNaN(add(obj, 5))).to.equal(true);
        });

    });


    // ==========================================
    // 7. SPECIAL NUMBERS
    // ==========================================

    describe('Special numeric values', function() {

        it('should handle NaN', function() {
            expect(Number.isNaN(add(NaN, 5))).to.equal(true);
        });

        it('should handle positive Infinity', function() {
            expect(add(Infinity, 5)).to.equal(Infinity);
        });

        it('should handle negative Infinity', function() {
            expect(add(-Infinity, 5)).to.equal(-Infinity);
        });

        it('should return NaN when adding positive and negative Infinity', function() {
            expect(Number.isNaN(add(Infinity, -Infinity))).to.equal(true);
        });

        it('should handle the maximum safe integer', function() {
            expect(add(Number.MAX_SAFE_INTEGER, 0))
                .to.equal(Number.MAX_SAFE_INTEGER);
        });

        it('should handle the minimum safe integer', function() {
            expect(add(Number.MIN_SAFE_INTEGER, 0))
                .to.equal(Number.MIN_SAFE_INTEGER);
        });

        it('should handle negative zero', function() {
            expect(add(-0, 0)).to.equal(0);
        });

    });


    // ==========================================
    // 8. SYMBOL AND BIGINT INPUTS
    // ==========================================

    describe('Symbol and BigInt inputs', function() {

        it('should return NaN for a Symbol input', function() {
            expect(Number.isNaN(add(Symbol('test'), 5))).to.equal(true);
        });

        it('should throw TypeError for a BigInt input', function() {
            expect(() => add(10n, 5)).to.throw(TypeError);
        });

        it('should throw TypeError for two BigInt inputs', function() {
            expect(() => add(10n, 20n)).to.throw(TypeError);
        });

    });


    // ==========================================
    // 9. ARGUMENT HANDLING
    // ==========================================

    describe('Argument handling', function() {

        it('should work when called without arguments', function() {
            expect(add()).to.equal(0);
        });

        it('should ignore additional arguments beyond the first two', function() {
            expect(add(2, 3, 100)).to.equal(5);
        });

    });

});
