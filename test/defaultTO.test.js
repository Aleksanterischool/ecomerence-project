import { expect } from 'chai';
import defaultTO from '../src/defaultTO.js';

describe('defaultTO.js tests', function() {

    it('should return 5', function () {
        expect(defaultTO(5, 10)).to.equal(5);
    });

    it('should return 10', function () {
        expect(defaultTO(null, 10)).to.equal(10);
    });

    it('should return "string', function () {
        expect(defaultTO("string", 10)).to.equal("string");
    });

    it('should throw', function () {
        expect(defaultTO(null, null)).to.throw
    });

});
