import { expect } from 'chai';
import ceil from '../src/ceil.js';

describe('ceil.js tests', function() {

    it('should return 5', function () {
        expect(ceil(4.006)).to.equal(6);
    });

    it('should return 6.01', function () {
        expect(ceil(6.004, 2)).to.equal(6.01);
    });

    it('should return 6100', function () {
        expect(ceil(6040, -2)).to.equal(6100);
    });

    it('should throw with incalid input', function () {
        expect(ceil(6040, "string")).to.throw
    });

});