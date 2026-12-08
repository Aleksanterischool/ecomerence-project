
import { expect } from 'chai';
import add from '../src/add.js';

describe('add.js part 1 planned tests', function() {

    it('should add two positive numbers', function () {
        expect(add(1, 1)).to.equal(2);
    });

    it('should add two negative numbers', function () {
        expect(add(-1, -1)).to.equal(-2);
    });

    it('should add negative and positive numbers', function () {
        expect(add(1, -1)).to.equal(0);
    });

    it('should add decimal numbers', function () {
        expect(add(0.1, 1)).to.equal(1.1);
    });

    it('should add small dedimal numbers', function () {
        expect(add(0.0000001, 0.9999999)).to.equal(1);
    });

    it('should add large numbers', function () {
        expect(add(10000000, 10)).to.equal(10000010);
    });

    it('should not add numbers and strings', function () {
        expect(add("string", 1)).to.throw
    });

    it('should add two decimal numbers', function () {
        expect(add(0.1, 0.1)).to.equal(0.2);
    });

    it('should add two negative decimal numbers', function () {
        expect(add(-1.5, -1.5)).to.equal(-3);
    });

});
